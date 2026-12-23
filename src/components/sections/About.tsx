import { useTranslations } from "next-intl";
import Container from "@/components/ui/Container";
import ScrollReveal from "@/components/ui/ScrollReveal";

type Entry = { title: string; place: string; years: string };

function EntryList({ heading, entries }: { heading: string; entries: Entry[] }) {
  return (
    <div>
      <h3 className="eyebrow mb-4">{heading}</h3>
      <ul className="space-y-4">
        {entries.map((e) => (
          <li key={`${e.title}-${e.years}`} className="text-sm leading-snug">
            <div className="font-medium text-text-primary">{e.title}</div>
            <div className="text-text-muted">{e.place}</div>
            {e.years && (
              <div className="text-text-subtle tabular-nums" dir="ltr">
                {e.years}
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function About() {
  const t = useTranslations("about");
  const experience = t.raw("experience") as Entry[];
  const education = t.raw("education") as Entry[];
  const activity = t.raw("activity") as string[];

  return (
    <section
      id="about"
      className="py-24 lg:py-32 bg-surface-elevated dark:bg-surface-raised"
    >
      <Container>
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="font-heading text-4xl sm:text-5xl font-bold tracking-tight text-ink-700 dark:text-bone-50">
              {t("heading")}
            </h2>
            <div aria-hidden="true" className="editorial-fleuron mt-6">
              ❖
            </div>
          </div>
        </ScrollReveal>

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16 max-w-6xl mx-auto">
          <ScrollReveal delay={0.1} className="lg:col-span-7">
            <p className="dropcap text-lg sm:text-xl text-text-primary leading-relaxed mb-6">
              {t("paragraph1")}
            </p>
            <p className="text-lg text-text-muted leading-relaxed mb-10">
              {t("paragraph2")}
            </p>

            <div aria-hidden="true" className="editorial-rule mb-8" />

            <h3 className="eyebrow mb-4">{t("activityHeading")}</h3>
            <ul className="space-y-3 list-disc ps-5 text-base text-text-muted leading-relaxed marker:text-primary-500">
              {activity.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </ScrollReveal>

          <ScrollReveal delay={0.2} className="lg:col-span-5">
            <aside className="space-y-8 lg:border-s lg:border-border-rule lg:ps-8">
              <EntryList heading={t("experienceHeading")} entries={experience} />
              <div aria-hidden="true" className="editorial-rule" />
              <EntryList heading={t("educationHeading")} entries={education} />
            </aside>
          </ScrollReveal>
        </div>
      </Container>
    </section>
  );
}
