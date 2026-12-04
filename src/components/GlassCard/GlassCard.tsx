import type { ReactNode } from "react";

export interface GlassCardProps {
  /** Заголовок картки. */
  title: string;
  /** Короткий опис. */
  description?: string;
  /** Якщо задано, уся картка стає посиланням: hover, focus, прохід відблиску. */
  href?: string;
  /** Додатковий вміст під описом. */
  children?: ReactNode;
  className?: string;
}

const base =
  "glass-card flex flex-col gap-2 font-pearl rounded-card border border-brand-champagne p-6 text-brand-chocolate " +
  "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-focus-ring";

/**
 * Скляна картка Warm Pearl Glass. Заливка `glass-fill` (milk 70 %) + blur: текст chocolate
 * читається ≥7,9:1 на будь-якому фоні палітри. Кладіть її на градієнт (pearl, rose, deep).
 */
export function GlassCard({ title, description, href, children, className = "" }: GlassCardProps) {
  const inner = (
    <>
      <h3 className="font-pearl text-pearl-card-title">{title}</h3>
      {description ? <p className="text-pearl-card-caption">{description}</p> : null}
      {children}
    </>
  );
  const classes = `${base} ${className}`.trim();
  if (href) {
    return (
      <a href={href} className={classes}>
        {inner}
      </a>
    );
  }
  return <div className={classes}>{inner}</div>;
}
