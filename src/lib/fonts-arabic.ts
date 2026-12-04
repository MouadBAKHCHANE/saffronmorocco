import { Amiri, IBM_Plex_Sans_Arabic } from "next/font/google";

/*
 * Arabic faces: Cormorant and DM Sans have no Arabic glyphs. Amiri is a
 * classical Naskh that sits well beside Cormorant's editorial serif; IBM Plex
 * Sans Arabic matches DM Sans' clean body text.
 *
 * Arabic subset only, so the @font-face carries an Arabic unicode-range: the
 * browser downloads these files only when Arabic text is on screen. That makes
 * it safe to attach the variables in every layout. Not preloaded, for the
 * same reason. globals.css swaps them in under html[lang="ar"].
 */
export const amiri = Amiri({
  variable: "--font-amiri",
  subsets: ["arabic"],
  weight: ["400", "700"],
  display: "swap",
  preload: false,
});

export const plexArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-plex-arabic",
  subsets: ["arabic"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
  preload: false,
});

export const arabicFontVars = `${amiri.variable} ${plexArabic.variable}`;
