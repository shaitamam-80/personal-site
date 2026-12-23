import { useTranslations } from "next-intl";
import { Mail, Phone, MessageCircle, Linkedin } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { SITE_CONFIG } from "@/lib/constants";

const LINK_CLASSES =
  "flex items-center gap-4 rounded-xl border border-gray-200 bg-white p-4 text-sm text-text-muted hover:border-primary-300 hover:text-primary-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 transition-colors dark:border-gray-700 dark:bg-gray-900 dark:hover:text-primary-400";

export default function Contact() {
  const t = useTranslations("contact");
  const tA11y = useTranslations("a11y");

  const links = [
    {
      href: `mailto:${SITE_CONFIG.email}`,
      icon: Mail,
      label: t("emailLabel"),
      value: SITE_CONFIG.email,
      external: false,
    },
    {
      href: `tel:${SITE_CONFIG.phone}`,
      icon: Phone,
      label: t("phoneLabel"),
      value: SITE_CONFIG.phone,
      external: false,
    },
    {
      href: SITE_CONFIG.whatsapp,
      icon: MessageCircle,
      label: "WhatsApp",
      value: SITE_CONFIG.phone,
      external: true,
    },
    {
      href: SITE_CONFIG.linkedin,
      icon: Linkedin,
      label: "LinkedIn",
      value: "Shai Tamam",
      external: true,
    },
  ];

  return (
    <section id="contact" className="py-20 bg-gray-50 dark:bg-gray-900/50">
      <Container>
        <ScrollReveal>
          <SectionHeading title={t("heading")} subtitle={t("subtitle")} fleuron />
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <ul className="max-w-3xl mx-auto grid gap-4 sm:grid-cols-2">
            {links.map(({ href, icon: Icon, label, value, external }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(external
                    ? {
                        target: "_blank",
                        rel: "noopener noreferrer",
                        "aria-label": `${label}: ${value} (${tA11y("openInNewTab")})`,
                      }
                    : {})}
                  className={LINK_CLASSES}
                >
                  <Icon
                    className="h-5 w-5 shrink-0 text-primary-600 dark:text-primary-400"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="font-medium text-text-primary">{label}</div>
                    <span dir="ltr">{value}</span>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </ScrollReveal>
      </Container>
    </section>
  );
}
