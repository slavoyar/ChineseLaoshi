'use client';

import { useEffect } from 'react';

type MarketingMotionProps = {
  /** CSS selector for the shell that owns `[data-reveal]` nodes */
  rootSelector?: string;
};

/**
 * CSS-driven reveals via IntersectionObserver.
 * Marks already-in-view nodes visible *before* enabling `.motionReady`
 * so first paint does not flash to opacity 0.
 */
export function MarketingMotion({ rootSelector = '[data-marketing-root]' }: MarketingMotionProps) {
  useEffect(() => {
    const root = document.querySelector(rootSelector);
    if (!root) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const targets = Array.from(root.querySelectorAll<HTMLElement>('[data-reveal]'));

    if (reduce) {
      targets.forEach((el) => el.classList.add('isVisible'));
      root.classList.add('motionReady', 'reduceMotion');
      return;
    }

    const vh = window.innerHeight;
    const pending: HTMLElement[] = [];

    for (const el of targets) {
      const rect = el.getBoundingClientRect();
      const inView = rect.top < vh * 0.94 && rect.bottom > 0;
      if (inView) {
        // Skip delay on first paint to avoid a blank flash
        el.classList.add('isVisible');
      } else {
        pending.push(el);
      }
    }

    root.classList.add('motionReady');

    if (pending.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          const delay = Number(el.dataset.revealDelay || 0);
          if (delay > 0) {
            window.setTimeout(() => el.classList.add('isVisible'), delay);
          } else {
            el.classList.add('isVisible');
          }
          observer.unobserve(el);
        }
      },
      { root: null, rootMargin: '0px 0px -6% 0px', threshold: 0.14 },
    );

    pending.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [rootSelector]);

  return null;
}
