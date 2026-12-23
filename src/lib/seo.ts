import type { Metadata } from "next";
import { localePath, type Locale } from "@/i18n/config";

/** Canonical + hreflang alternates for a page that exists in both languages. */
export function alternatesFor(locale: Locale, path: string = "/"): Metadata["alternates"] {
  return {
    canonical: localePath(locale, path),
    languages: {
      he: localePath("he", path),
      en: localePath("en", path),
      "x-default": localePath("he", path),
    },
  };
}
