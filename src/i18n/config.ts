export const locales = ["he", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "he";

const rtlLocales: Locale[] = ["he"];
export const isRTL = (locale: Locale) => rtlLocales.includes(locale);

/** Path for a page in a given locale: Hebrew has no prefix, English lives under /en. */
export function localePath(locale: Locale, path: string = "/"): string {
  if (locale === "he") return path;
  return path === "/" ? "/en" : `/en${path}`;
}
