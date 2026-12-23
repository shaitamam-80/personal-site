import { useLocale, useTranslations } from "next-intl";
import { Linkedin, Mail } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import { localePath, type Locale } from "@/i18n/config";
import Container from "@/components/ui/Container";

export default function Footer() {
  const t = useTranslations("footer");
  const locale = useLocale() as Locale;

  return (
    <footer className="border-t border-gray-200 bg-gray-50 py-8 dark:border-gray-800 dark:bg-gray-900">
      <Container>
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            &copy; {new Date().getFullYear()} {t("name")}. {t("rights")}.
          </p>
          <nav aria-label={t("legalNav")} className="flex items-center gap-4 text-sm">
            <a
              href={localePath(locale, "/accessibility")}
              className="text-gray-600 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400 transition-colors"
            >
              {t("accessibility")}
            </a>
            <a
              href={localePath(locale, "/privacy")}
              className="text-gray-600 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400 transition-colors"
            >
              {t("privacy")}
            </a>
          </nav>
          <div className="flex items-center gap-4">
            <a
              href={SITE_CONFIG.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400 transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-5 w-5" aria-hidden="true" />
            </a>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="text-gray-500 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400 transition-colors"
              aria-label="Email"
            >
              <Mail className="h-5 w-5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
