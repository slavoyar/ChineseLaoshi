/**
 * Shared marketing font class (landing + about/feature + study chrome).
 *
 * Do not use next/font/google here: Turbopack (next dev / Playwright webServer)
 * fails on multi-file Google faces with
 * "next/font/google queries have exactly one entry" /
 * Can't resolve '@vercel/turbopack-next/internal/font/google/font'.
 * Stylesheet links are Turbopack-safe and work in CI e2e.
 */
export const marketingFontVariables = 'marketing-fonts';

/** @deprecated Use marketingFontVariables */
export const homeFontVariables = marketingFontVariables;

/** Load Fraunces, Source Sans 3, and Noto Serif SC without next/font. */
export function MarketingFontLinks() {
  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,700&family=Noto+Serif+SC:wght@600;700&family=Source+Sans+3:wght@400;600;700&display=swap"
      />
    </>
  );
}
