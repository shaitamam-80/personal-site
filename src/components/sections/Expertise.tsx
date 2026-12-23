import { useTranslations } from "next-intl";
import { Search, ListChecks, Presentation, Sparkles } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Card from "@/components/ui/Card";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { EXPERTISE, type ExpertiseKey } from "@/lib/constants";

const EXPERTISE_ICONS: Record<ExpertiseKey, typeof Search> = {
  searchStrategy: Search,
  reviewMethods: ListChecks,
  teaching: Presentation,
  aiResearch: Sparkles,
};

export default function Expertise() {
  const t = useTranslations("expertise");

  return (
    <section id="expertise" className="py-20">
      <Container>
        <ScrollReveal>
          <SectionHeading title={t("heading")} subtitle={t("subtitle")} fleuron />
        </ScrollReveal>

        <div className="grid gap-6 sm:grid-cols-2 max-w-4xl mx-auto">
          {EXPERTISE.map((key, i) => {
            const Icon = EXPERTISE_ICONS[key];
            return (
              <ScrollReveal key={key} delay={i * 0.08}>
                <Card
                  icon={<Icon className="h-6 w-6" aria-hidden="true" />}
                  title={t(`${key}.title`)}
                  description={t(`${key}.description`)}
                />
              </ScrollReveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
