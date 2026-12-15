import { Fraunces, Source_Sans_3 } from 'next/font/google';

/**
 * Shared marketing font stack (landing + about/feature + study chrome).
 *
 * Noto Serif SC is intentionally NOT loaded via next/font/google: under Turbopack
 * (next dev / Playwright webServer) CJK faces expand to many unicode-range files and
 * fail with "next/font/google queries have exactly one entry". Brand CJK is loaded
 * with a stylesheet link instead — see MarketingFontLinks.
 */
export const fontDisplay = Fraunces({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-display',
  display: 'swap',
});

export const fontBody = Source_Sans_3({
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '600', '700'],
  variable: '--font-body',
  display: 'swap',
});

/** Includes `.marketing-fonts` so stack tokens resolve where Next font vars are set. */
export const marketingFontVariables = `marketing-fonts ${fontDisplay.variable} ${fontBody.variable}`;

/** @deprecated Use marketingFontVariables */
export const homeFontVariables = marketingFontVariables;

/** Load Noto Serif SC for brand/CJK without next/font (Turbopack-safe). */
export function MarketingFontLinks() {
  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@600;700&display=swap"
      />
    </>
  );
}
