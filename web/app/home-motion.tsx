'use client';

import { MarketingMotion } from './marketing-motion';

/** Landing wrapper — observes `[data-landing-root]`. */
export function HomeMotion() {
  return <MarketingMotion rootSelector="[data-landing-root]" />;
}
