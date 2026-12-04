export type SectionTransitionShape = "curve" | "fade";
export type SectionTransitionTone = "pearl" | "rose" | "deep";

export interface SectionTransitionProps {
  /** `curve` — вигнутий край, `fade` — розчинення в сусідню секцію. */
  shape?: SectionTransitionShape;
  /** Колір градієнта смуги: Pearl Light, Rose Champagne або Deep Luxury. */
  tone?: SectionTransitionTone;
  /** Куди дивиться смуга: `down` — під секцією, `up` — над секцією. */
  direction?: "down" | "up";
  className?: string;
}

const tones: Record<SectionTransitionTone, string> = {
  pearl: "bg-pearl-light",
  rose: "bg-rose-champagne",
  deep: "bg-deep-luxury",
};

/**
 * Декоративна смуга-перехід між секціями. Без вмісту й `aria-hidden`: тексту на ній бути не може.
 * Висота `h-8`, `h-12` — із кроків відступів (32, 48 px залежно від ширини).
 */
export function SectionTransition({
  shape = "curve",
  tone = "pearl",
  direction = "down",
  className = "",
}: SectionTransitionProps) {
  return (
    <div
      aria-hidden="true"
      className={`section-transition section-transition-${shape}-${direction} ${tones[tone]} h-8 md:h-12 ${className}`.trim()}
    />
  );
}
