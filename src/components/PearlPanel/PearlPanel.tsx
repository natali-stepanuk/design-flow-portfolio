import type { ElementType, ReactNode } from "react";

export type PearlPanelVariant = "pearl" | "rose" | "terracotta" | "deep";

export interface PearlPanelProps {
  /**
   * `pearl` — світла (Pearl Light), текст chocolate; `rose` — Rose Champagne як рамка,
   * текст на внутрішній скляній плашці; `terracotta` — Terracotta Glass із затемненням, текст milk;
   * `deep` — Deep Luxury, текст milk.
   */
  variant?: PearlPanelVariant;
  /** HTML-елемент обгортки. */
  as?: ElementType;
  className?: string;
  children?: ReactNode;
}

const base = "rounded-card shadow-pearl-panel";

const variants: Record<PearlPanelVariant, string> = {
  pearl: "bg-pearl-light text-brand-chocolate p-6 md:p-8",
  rose: "bg-rose-champagne p-2",
  terracotta: "bg-terracotta-glass text-brand-milk overflow-hidden p-6 md:p-8",
  deep: "bg-deep-luxury text-brand-milk p-6 md:p-8",
};

/**
 * Перламутрова панель Warm Pearl Glass для великих блоків. Не застосовано до готових сторінок.
 * Контраст тексту по всій поверхні: pearl ≥7,26, terracotta ≥6,15 (із затемненням), deep ≥4,65,
 * rose — текст лише на внутрішній плашці (≥10).
 */
export function PearlPanel({
  variant = "pearl",
  as: Tag = "div",
  className = "",
  children,
}: PearlPanelProps) {
  if (variant === "rose") {
    return (
      <Tag className={`${base} ${variants.rose} ${className}`.trim()}>
        <div className="pearl-panel-rose-plate rounded-card p-4 text-brand-chocolate md:p-6">
          {children}
        </div>
      </Tag>
    );
  }
  if (variant === "terracotta") {
    return (
      <Tag className={`${base} ${variants.terracotta} ${className}`.trim()}>
        {/* затемнення під текстом: --color-glass-scrim, інакше milk на початку градієнта 2,73:1 */}
        <div className="rounded-card bg-glass-scrim -m-6 p-6 md:-m-8 md:p-8">{children}</div>
      </Tag>
    );
  }
  return <Tag className={`${base} ${variants[variant]} ${className}`.trim()}>{children}</Tag>;
}
