"use client";

import { useLocale } from "next-intl";
import { usePathname } from "next/navigation";

export default function LanguageSwitcher() {
  const locale = useLocale();
  const pathname = usePathname() || "/";
  const nextLocale = locale === "he" ? "en" : "he";
  const label = locale === "he" ? "EN" : "עב";

  const basePath =
    pathname === "/en" ? "/" : pathname.startsWith("/en/") ? pathname.slice(3) : pathname;
  const href = nextLocale === "en" ? (basePath === "/" ? "/en" : `/en${basePath}`) : basePath;

  return (
    <a
      href={href}
      hrefLang={nextLocale}
      lang={nextLocale}
      className="px-3 py-1.5 rounded-md border border-gray-300 text-sm font-medium hover:bg-gray-100 dark:border-gray-600 dark:hover:bg-gray-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
      aria-label={nextLocale === "he" ? "עברית" : "English"}
    >
      {label}
    </a>
  );
}
