import BidiText from "@/components/ui/BidiText";
export default function SectionHeading({
  title,
  subtitle,
  eyebrow,
}: {
  title: string;
  subtitle?: string;
  eyebrow?: string;
}) {
  return (
    <div className={`text-center ${subtitle ? "mb-14" : "mb-12"}`}>
      {eyebrow && <div className="eyebrow mb-3">{eyebrow}</div>}
      <h2 className="font-heading text-4xl sm:text-5xl font-bold tracking-tight text-ink-700 dark:text-bone-50">
        <BidiText text={title} />
      </h2>
      {subtitle && (
        <p className="mt-4 text-lg text-text-muted max-w-2xl mx-auto leading-relaxed">
          <BidiText text={subtitle} />
        </p>
      )}
    </div>
  );
}
