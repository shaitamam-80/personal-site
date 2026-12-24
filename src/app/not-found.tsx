import { getLocale, getTranslations } from "next-intl/server";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Container from "@/components/ui/Container";
import { localePath, type Locale } from "@/i18n/config";

export default async function NotFound() {
  const t = await getTranslations("legal");
  const locale = (await getLocale()) as Locale;

  return (
    <>
      <Header />
      <main id="main" tabIndex={-1} className="focus:outline-none py-24">
        <Container>
          <div className="max-w-xl mx-auto text-center">
            <p className="eyebrow mb-3">404</p>
            <h1 className="font-heading text-4xl font-bold text-ink-700 dark:text-bone-50 mb-4">
              {t("notFound.title")}
            </h1>
            <p className="text-lg text-text-muted mb-8">{t("notFound.body")}</p>
            <a
              href={localePath(locale, "/")}
              className="inline-flex items-center rounded-btn bg-primary-600 px-5 py-2.5 font-medium text-white hover:bg-primary-700 dark:bg-primary-500 dark:hover:bg-primary-600"
            >
              {t("backHome")}
            </a>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
