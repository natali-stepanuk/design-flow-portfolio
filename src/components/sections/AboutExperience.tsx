import { getDictionary, type Locale } from "@/i18n";
import { InfoTag } from "@/components/InfoTag/InfoTag";
import { GlassPiece, h2, lead, sectionBase } from "./aboutParts";

/*
  «Новий напрям, цінний досвід» (docs/about.md, #about-experience; оформлення: docs/design-system.md, 8.4).
  Перехід «управління → UX/UI»: дві картки й три скляні форми (квадрат → коло) між ними.
*/
export function AboutExperience({ locale = "uk" }: { locale?: Locale }) {
  const t = getDictionary(locale).about.experience;
  return (
    <section id="about-experience" aria-labelledby="about-experience-title" className={sectionBase}>
      <h2 id="about-experience-title" data-fade="scroll" suppressHydrationWarning className={h2}>
        {t.title}
      </h2>

      {/* перехід: прямі кути (структура) → коло (творчість) */}
      <div className="relative isolate flex flex-col items-stretch gap-4 lg:flex-row lg:items-center lg:gap-6">
        <div className="flex flex-col gap-3 rounded-card border border-brand-champagne bg-glass-fill p-4 shadow-glass-card md:p-6 lg:flex-1 lg:self-stretch">
          <h3 className="font-heading text-card-title text-ink">{t.managementTitle}</h3>
          <ul className="flex flex-wrap gap-2">
            <InfoTag icon="people">{t.people}</InfoTag>
            <InfoTag icon="process">{t.processes}</InfoTag>
            <InfoTag icon="shield">{t.responsibility}</InfoTag>
            <InfoTag icon="fork">{t.decisions}</InfoTag>
          </ul>
        </div>

        <div aria-hidden="true" className="relative flex shrink-0 items-center justify-center gap-3 py-1 lg:px-2">
          <div className="absolute inset-x-8 top-1/2 -z-10 h-px bg-brand-champagne lg:inset-x-0" />
          <GlassPiece tone="milk" className="size-8 rounded-control md:size-10" />
          <GlassPiece tone="powder" className="size-10 rotate-12 rounded-card md:size-12" />
          <GlassPiece tone="terracotta" className="glass-float glass-float-3 size-12 rounded-full md:size-14" />
        </div>

        <div className="relative flex flex-col gap-3 overflow-hidden rounded-card border border-glass-edge bg-pearl-light p-4 shadow-contact-form md:p-6 lg:flex-1 lg:self-stretch">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div className="absolute inset-0 bg-brand-milk opacity-15" />
            <div className="absolute -left-10 -top-10 size-40 rounded-full bg-brand-milk opacity-80 blur-3xl" />
          </div>
          <h3 className="relative font-heading text-card-title text-ink">{t.designTitle}</h3>
          <ul className="relative flex flex-wrap gap-2">
            <InfoTag icon="analytics">{t.analytics}</InfoTag>
            <InfoTag icon="pen">{t.creativity}</InfoTag>
            <InfoTag icon="palette">{t.aesthetics}</InfoTag>
            <InfoTag icon="magnifier">{t.detail}</InfoTag>
          </ul>
        </div>
      </div>

      <div className="flex flex-col gap-4 lg:grid lg:grid-cols-2 lg:items-start lg:gap-columns xl:gap-columns-xl">
        <div className="flex flex-col gap-4">
          <p className={lead}>
            {t.p1}
          </p>
          <p className={lead}>
            {t.p2}
          </p>
        </div>
        <div className="flex flex-col gap-4">
          <p className={lead}>
            {t.p3}
          </p>
          <p className={lead}>
            {t.p4}
          </p>
        </div>
      </div>
    </section>
  );
}
