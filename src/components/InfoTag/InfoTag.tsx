import type { ReactNode } from "react";
import { Icon, type IconName } from "./infoIcons";

export interface InfoTagProps {
  /** Підпис тегу. */
  children: ReactNode;
  /** Іконка з набору `infoIcons` (16 px, лінійна, Chestnut). */
  icon?: IconName;
  /** Власна іконка замість наборної (16 px). */
  iconNode?: ReactNode;
  className?: string;
}

/**
 * Інформаційний тег: статична пілюля «іконка + підпис». Не інтерактивний: без hover, focus і натискання,
 * `li` без ролі кнопки. Від `GlassButton` відрізняється плоским виглядом: світла напівпрозора заливка
 * `glass-fill`, тонка рамка `brand-champagne`, без градієнта, тіні й відблиску, жирність 400, розмір 14/20.
 */
export function InfoTag({ children, icon, iconNode, className = "" }: InfoTagProps) {
  return (
    <li
      className={`inline-flex h-9 cursor-default items-center gap-2 rounded-pill border border-brand-champagne bg-glass-fill px-3 text-card-caption text-brand-chocolate ${className}`}
    >
      {iconNode || icon ? (
        <span aria-hidden="true" className="flex size-4 shrink-0 items-center justify-center text-brand-chestnut">
          {iconNode ?? (icon ? <Icon name={icon} className="size-4" /> : null)}
        </span>
      ) : null}
      <span>{children}</span>
    </li>
  );
}
