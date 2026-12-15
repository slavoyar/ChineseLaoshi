package handler

import (
	"net"
	"net/http"
	"net/url"
	"strings"

	"github.com/slavo/ChineseLaoshi/backend/internal/apperrors"
)

func requestOriginAllowed(r *http.Request, allowed []string) bool {
	return requestOriginAllowedOpts(r, allowed, false)
}

func requestOriginAllowedOpts(r *http.Request, allowed []string, allowPrivateDevWeb bool) bool {
	// Empty allowlist rejects every request (production default when unset).
	if len(allowed) == 0 {
		return false
	}

	origin := strings.TrimSpace(r.Header.Get("Origin"))
	if origin == "" {
		if ref := strings.TrimSpace(r.Header.Get("Referer")); ref != "" {
			if u, err := url.Parse(ref); err == nil {
				origin = u.Scheme + "://" + u.Host
			}
		}
	}
	if origin == "" {
		return false
	}

	normalized := strings.TrimRight(origin, "/")
	for _, candidate := range allowed {
		if strings.EqualFold(strings.TrimRight(candidate, "/"), normalized) {
			return true
		}
	}

	// Local/cloud-agent previews often open the Next app via a private NIC IP
	// (e.g. http://172.30.0.2:3001) instead of localhost.
	if allowPrivateDevWeb && isPrivateDevWebOrigin(normalized) {
		return true
	}
	return false
}

func isPrivateDevWebOrigin(origin string) bool {
	u, err := url.Parse(origin)
	if err != nil || !strings.EqualFold(u.Scheme, "http") {
		return false
	}
	host := u.Hostname()
	port := u.Port()
	if port == "" {
		port = "80"
	}
	if port != "3001" {
		return false
	}
	if host == "localhost" || host == "127.0.0.1" || host == "::1" {
		return true
	}
	ip := net.ParseIP(host)
	if ip == nil {
		return false
	}
	return ip.IsLoopback() || ip.IsPrivate()
}

func rejectIfOriginNotAllowed(w http.ResponseWriter, r *http.Request, allowed []string, allowPrivateDevWeb bool) bool {
	if requestOriginAllowedOpts(r, allowed, allowPrivateDevWeb) {
		return false
	}
	mapHandlerError(w, apperrors.New(apperrors.ForbiddenError))
	return true
}

// RequireAllowedOrigin rejects requests whose Origin/Referer is not in allowed.
// When allowPrivateDevWeb is true (non-production), also allow http://<private-ip>:3001.
func RequireAllowedOrigin(allowed []string, allowPrivateDevWeb bool) func(http.Handler) http.Handler {
	return func(next http.Handler) http.Handler {
		return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			if rejectIfOriginNotAllowed(w, r, allowed, allowPrivateDevWeb) {
				return
			}
			next.ServeHTTP(w, r)
		})
	}
}
