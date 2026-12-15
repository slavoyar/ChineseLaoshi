import { Fraunces, Noto_Serif_SC, Source_Sans_3 } from 'next/font/google';

/** Shared marketing font stack (landing + about/feature pages), not the study app. */
export const fontDisplay = Fraunces({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-display',
  display: 'swap',
});

export const fontBrand = Noto_Serif_SC({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-brand',
  display: 'swap',
  preload: false,
});

export const fontBody = Source_Sans_3({
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '600', '700'],
  variable: '--font-body',
  display: 'swap',
});

/** Includes `.marketing-fonts` so stack tokens resolve where Next font vars are set. */
export const marketingFontVariables = `marketing-fonts ${fontDisplay.variable} ${fontBrand.variable} ${fontBody.variable}`;

/** @deprecated Use marketingFontVariables */
export const homeFontVariables = marketingFontVariables;
