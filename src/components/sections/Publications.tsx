import { useTranslations } from "next-intl";
import { ExternalLink } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { PUBLICATIONS } from "@/lib/constants";

export default function Publications() {
  const t = useTranslations("publications");
  const tA11y = useTranslations("a11y");

  return (
    <section
      id="publications"
      className="py-24 lg:py-32 bg-surface dark:bg-surface"
    >
      <Container>
        <ScrollReveal>
          <SectionHeading title={t("heading")} subtitle={t("subtitle")} />
        </ScrollReveal>

        <div className="max-w-3xl mx-auto">
          <ol className="space-y-10">
            {PUBLICATIONS.map((pub, i) => (
              <ScrollReveal key={pub.doi} delay={i * 0.08}>
                <li className="flex gap-5 sm:gap-7">
                  {/* Citation body */}
                  <article
                    dir="ltr"
                    className="flex-1 border-s border-border-rule ps-5 sm:ps-7 text-left"
                  >
                    {/* English citation: left-aligned on both pages, like a bibliography */}
                    <div lang="en">
                      <p className="text-sm text-text-muted leading-relaxed mb-2">
                        {pub.authors.map((author, j) => (
                          <span key={`${author.name}-${j}`}>
                            {author.highlight ? (
                              <strong className="text-primary-700 dark:text-primary-400 font-semibold">
                                {author.name}
                              </strong>
                            ) : (
                              author.name
                            )}
                            {j < pub.authors.length - 1
                              ? ", "
                              : author.name.endsWith(".")
                                ? ""
                                : "."}
                          </span>
                        ))}
                      </p>

                      {/* Article title */}
                      <h3 className="font-heading text-lg sm:text-xl font-semibold text-ink-700 dark:text-bone-50 leading-snug mb-3">
                        {t(pub.titleKey)}
                      </h3>

                      {/* Journal, year, volume and pages */}
                      <p className="text-sm text-text-muted leading-relaxed">
                        <em className="font-heading not-italic font-medium text-ink-700 dark:text-bone-100">
                          {pub.journal}
                        </em>
                        <span className="text-text-subtle">
                          {" · "}
                          {pub.year}
                          {" · "}Vol.&nbsp;{pub.volume}
                          {" · pp. "}
                          {pub.pages}
                        </span>
                      </p>
                    </div>

                    {/* Action row */}
                    <div className="mt-3 flex items-center gap-5 text-sm">
                      <a
                        href={`https://pubmed.ncbi.nlm.nih.gov/${pub.pmid}/`}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${t("viewOnPubMed")} (${tA11y("openInNewTab")})`}
                        dir="auto"
                        className="-mx-2 inline-flex items-center gap-1.5 rounded px-2 py-2 font-medium text-primary-600 hover:text-primary-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 dark:text-primary-400 dark:hover:text-primary-300 transition-colors"
                      >
                        {t("viewOnPubMed")}
                        <ExternalLink
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                      </a>
                      <a
                        href={`https://doi.org/${pub.doi}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`DOI ${pub.doi} (${tA11y("openInNewTab")})`}
                        dir="ltr"
                        className="rounded text-xs font-mono text-text-subtle hover:text-primary-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 dark:hover:text-primary-400 transition-colors"
                      >
                        DOI: {pub.doi}
                      </a>
                    </div>
                  </article>
                </li>
              </ScrollReveal>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
