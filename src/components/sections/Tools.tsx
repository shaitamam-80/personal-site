import { useTranslations } from "next-intl";
import { ExternalLink } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/ui/ScrollReveal";
import PicoDemo from "@/components/ui/PicoDemo";
import { REFDESK } from "@/lib/constants";

export default function Tools() {
  const t = useTranslations("tools");
  const tA11y = useTranslations("a11y");

  return (
    <section id="tools" className="py-24 lg:py-28 bg-gray-50 dark:bg-gray-900/50">
      <Container>
        <ScrollReveal>
          <SectionHeading
            title={t("heading")}
            subtitle={t("subtitle")}
          />
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="mx-auto max-w-4xl">

            <div>
              <p className="text-base text-text-muted mb-3">
                <span className="font-semibold text-text-primary">{t("productName")}</span>
                {" · "}
                {t("betaBadge")}
              </p>

              <h3 className="font-heading text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4">
                {t("tagline")}
              </h3>
              <p className="text-base sm:text-lg text-gray-600 dark:text-gray-300 leading-relaxed max-w-3xl">
                {t("description")}
              </p>

              <div className="my-10 h-px bg-gray-200 dark:bg-gray-700" />

              {/* Interactive PICO demo — proof, not pitch */}
              <div className="mb-10">
                <PicoDemo />
              </div>

              <div className="flex justify-center">
                <a
                  href={REFDESK.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${t("cta")} (${tA11y("openInNewTab")})`}
                  className="inline-flex items-center gap-2 rounded-xl bg-primary-600 px-6 py-3 text-base font-semibold text-white shadow-sm transition-colors duration-200 ease-out hover:bg-primary-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-50 dark:focus-visible:ring-offset-gray-900"
                >
                  {t("cta")}
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}
