"use client";

import { useTranslations } from "next-intl";
import { motion, type Variants } from "motion/react";
import Container from "@/components/ui/Container";
import { REFDESK } from "@/lib/constants";
import BidiText from "@/components/ui/BidiText";

const containerVariants: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Hero() {
  const t = useTranslations("hero");
  const tA11y = useTranslations("a11y");

  return (
    <section className="relative overflow-hidden bg-surface">
      {/* Subtle background gradient */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-bone-50 via-bone-100 to-bone-200/40 dark:from-ink-700 dark:via-ink-700 dark:to-ink-900" />
      </div>

      <Container className="py-20 lg:py-28">
        <motion.div
          initial={false}
          animate="show"
          variants={containerVariants}
          className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center"
        >
          {/* Left column: name and tagline */}
          <div className="lg:col-span-7">
            <motion.h1
              variants={itemVariants}
              className="font-heading text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight text-ink-700 dark:text-bone-50 leading-[0.95] mb-8"
            >
              {t("name")}
            </motion.h1>

            <motion.div variants={itemVariants} className="max-w-xl">
              <p className="font-heading text-xl sm:text-2xl font-medium text-primary-600 dark:text-primary-400 mb-6 leading-snug">
                <BidiText text={t("title")} />
              </p>
              <div aria-hidden="true" className="editorial-rule mb-6" />
              <p className="text-base sm:text-lg text-text-muted leading-relaxed mb-10">
                <BidiText text={t("tagline")} />
              </p>
              <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
                <a
                  href={REFDESK.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${t("ctaRefdesk")} (${tA11y("openInNewTab")})`}
                  className="inline-flex items-center gap-2 rounded-btn bg-primary-600 px-6 py-3 text-base font-semibold text-white shadow-sm transition-colors duration-200 ease-out hover:bg-primary-700 dark:bg-primary-500 dark:hover:bg-primary-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
                >
                  {t("ctaRefdesk")}
                  <span aria-hidden="true" className="rtl:rotate-180">→</span>
                </a>
                <a
                  href="#contact"
                  className="text-base font-medium text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 border-b border-primary-600/40 hover:border-primary-600 pb-0.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-4 rounded-sm"
                >
                  {t("cta")}
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right column: credentials */}
          <motion.aside
            variants={itemVariants}
            className="lg:col-span-5 lg:ps-8 lg:border-s lg:border-border-rule"
          >
            <ul className="space-y-3 text-base text-text-primary">
              <li><BidiText text={t("credential1")} /></li>
              <li><BidiText text={t("credential2")} /></li>
              <li><BidiText text={t("credential3")} /></li>
            </ul>
          </motion.aside>
        </motion.div>

      </Container>
    </section>
  );
}
