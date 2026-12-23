import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import LegalPage from "@/components/layout/LegalPage";
import { alternatesFor } from "@/lib/seo";
import type { Locale } from "@/i18n/config";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("legal");
  const tm = await getTranslations("metadata");
  const locale = (await getLocale()) as Locale;
  return {
    title: `${t("accessibility.title")} | ${tm("title").split(" | ")[0]}`,
    alternates: alternatesFor(locale, "/accessibility"),
  };
}

export default function Page() {
  return <LegalPage kind="accessibility" />;
}
