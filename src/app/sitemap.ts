import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";
import { localePath } from "@/i18n/config";

const PAGES = ["/", "/accessibility", "/privacy"];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.flatMap((path) =>
    (["he", "en"] as const).map((locale) => ({
      url: `${SITE_URL}${localePath(locale, path)}`,
      changeFrequency: "monthly" as const,
      priority: path === "/" ? 1 : 0.3,
      alternates: {
        languages: {
          he: `${SITE_URL}${localePath("he", path)}`,
          en: `${SITE_URL}${localePath("en", path)}`,
        },
      },
    }))
  );
}
