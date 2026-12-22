import { useTranslations } from "next-intl";
import { ExternalLink, Sparkles } from "lucide-react";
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
            eyebrow={t("eyebrow")}
            title={t("heading")}
            subtitle={t("subtitle")}
            fleuron
          />
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-lg dark:border-gray-700 dark:bg-gray-800">
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary-500 via-primary-600 to-primary-400"
            />

            <div className="p-8 sm:p-10 lg:p-12">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-50 text-primary-600 dark:bg-primary-900/30 dark:text-primary-400">
                    <Sparkles className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="font-heading text-2xl font-bold text-gray-900 dark:text-white">
                      {t("productName")}
                    </div>
                  </div>
                </div>
                <span className="inline-flex items-center rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-xs font-medium text-amber-800 dark:border-amber-700/60 dark:bg-amber-900/20 dark:text-amber-300">
                  {t("betaBadge")}
                </span>
              </div>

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
                  className="inline-flex items-center gap-2 rounded-xl bg-primary-600 px-6 py-3 text-base font-semibold text-white shadow-sm transition-all hover:bg-primary-700 hover:shadow-md hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-50 dark:focus-visible:ring-offset-gray-900"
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
