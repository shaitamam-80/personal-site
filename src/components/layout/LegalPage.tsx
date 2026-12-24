import { getLocale, getTranslations } from "next-intl/server";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Container from "@/components/ui/Container";
import { SITE_CONFIG } from "@/lib/constants";
import { localePath, type Locale } from "@/i18n/config";
import BidiText from "@/components/ui/BidiText";

export default async function LegalPage({ kind }: { kind: "accessibility" | "privacy" }) {
  const t = await getTranslations("legal");
  const locale = (await getLocale()) as Locale;
  const body = t.raw(`${kind}.body`) as string[];

  return (
    <>
      <Header />
      <main id="main" tabIndex={-1} className="focus:outline-none py-20">
        <Container>
          <article className="max-w-2xl mx-auto">
            <h1 className="font-heading text-4xl font-bold text-ink-700 dark:text-bone-50 mb-8">
              {t(`${kind}.title`)}
            </h1>
            <div className="space-y-4 text-lg leading-relaxed text-text-primary">
              {body.map((para) => (
                <p key={para}><BidiText text={para} /></p>
              ))}
              <p>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="text-primary-600 underline dark:text-primary-400"
                  dir="ltr"
                >
                  {SITE_CONFIG.email}
                </a>
              </p>
            </div>
            <p className="mt-10 text-sm text-text-subtle">{t("updated")}</p>
            <p className="mt-6">
              <a
                href={localePath(locale, "/")}
                className="text-primary-600 hover:text-primary-700 dark:text-primary-400"
              >
                {t("backHome")}
              </a>
            </p>
          </article>
        </Container>
      </main>
      <Footer />
    </>
  );
}
