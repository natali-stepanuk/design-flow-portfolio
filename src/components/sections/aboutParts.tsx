import { Icon, type IconName } from "@/components/InfoTag/infoIcons";

/*
  Спільні частини трьох текстових секцій /about (AboutExperience, AboutEducation, AboutTools):
  кругла позначка під іконку, скляна форма й класи заголовка/тексту (docs/design-system.md, 8.4).
*/
/** Кругла позначка під іконку: Pearl Light, кромка glass-edge, іконка Chestnut. */
export function IconBadge({ name, className = "size-10" }: { name: IconName; className?: string }) {
  return (
    <span
      className={`flex shrink-0 items-center justify-center rounded-full border border-glass-edge bg-pearl-light text-brand-chestnut shadow-glass-card ${className}`}
    >
      <Icon name={name} />
    </span>
  );
}

/** Скляна форма (glass-shape-*) з верхнім блиском; розмір і радіус задає className. */
export type Tone = "rose" | "terracotta" | "milk" | "powder";
export function GlassPiece({ tone, className = "" }: { tone: Tone; className?: string }) {
  return (
    <div aria-hidden="true" className={`glass-shape glass-shape-${tone} relative overflow-hidden ${className}`}>
      <div className="absolute inset-0 bg-glass-sheen-card" />
      <div className="absolute inset-x-0 top-0 h-1/2 bg-glass-gloss" />
    </div>
  );
}

export const h2 = "font-heading text-h2 text-ink md:text-h2-md lg:text-h2-lg xl:text-h2-xl";
export const lead = "text-lead text-brand-chestnut";
export const sectionBase = "flex flex-col gap-6 md:gap-8";
