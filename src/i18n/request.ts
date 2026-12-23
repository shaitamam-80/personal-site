import { getRequestConfig } from "next-intl/server";
import { headers } from "next/headers";
import { defaultLocale, type Locale } from "./config";

export { locales, defaultLocale, isRTL, localePath, type Locale } from "./config";

export default getRequestConfig(async () => {
  const h = await headers();
  const locale: Locale = h.get("x-locale") === "en" ? "en" : defaultLocale;

  return {
    locale,
    messages: (await import(`../../messages/${locale}.json`)).default,
  };
});
