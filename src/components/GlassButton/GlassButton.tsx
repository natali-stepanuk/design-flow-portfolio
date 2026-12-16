import { useId } from "react";
import type { ButtonHTMLAttributes, MouseEvent } from "react";

export type GlassButtonVariant = "primary" | "secondary";
export type GlassButtonSize = "md" | "lg";
export type GlassButtonShape = "control" | "pill";

export interface GlassButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "disabled"> {
  /** `primary` — насичена (Terracotta Glass), `secondary` — світла (Pearl Light). */
  variant?: GlassButtonVariant;
  /** Розмір: `md` — звичайний, `lg` — великий. */
  size?: GlassButtonSize;
  /** Форма: `control` — `rounded-control` (8 px), `pill` — повністю закруглена (9999 px). */
  shape?: GlassButtonShape;
  /** Виразний перламутровий відблиск і плавний перелив світла при hover. */
  pearl?: boolean;
  /** Вимкнена кнопка (aria-disabled): пласка, лишається у фокусі, на клік не спрацьовує. */
  disabled?: boolean;
  /** Пояснення під вимкненою кнопкою; зв'язане через aria-describedby. */
  disabledReason?: string;
  /** Завантаження: спінер, aria-busy, клік заблоковано. */
  loading?: boolean;
  /** Якщо задано, кнопка стає посиланням (`<a>`) з тим самим виглядом. */
  href?: string;
  /** Лише з `href`: куди відкривати посилання (наприклад, `_blank`). */
  target?: string;
  /** Лише з `href`: `rel` посилання (для `_blank` додайте `noopener noreferrer`). */
  rel?: string;
  /** Поява (GSAP, `ScrollFade`): `intro` — з першим екраном. Лише для `href`-кнопки; без значення кнопка видима завжди. */
  fade?: "intro" | "scroll";
}

const base =
  "glass-btn inline-flex items-center justify-center border font-pearl text-button " +
  "cursor-pointer " +
  "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-focus-ring";

const variants: Record<GlassButtonVariant, string> = {
  primary: "glass-btn-primary",
  secondary: "glass-btn-secondary",
};

const sizes: Record<GlassButtonSize, string> = {
  md: "px-6 py-3",
  lg: "px-8 py-4",
};

/**
 * Скляна кнопка Warm Pearl Glass. Окремий компонент: готові сторінки й `Button` не змінено.
 * Багатошарова: градієнт, верхній відблиск, внутрішні й зовнішні тіні, прохід світла при hover.
 */
export function GlassButton({
  variant = "primary",
  size = "md",
  shape = "control",
  pearl = false,
  disabled = false,
  disabledReason,
  loading = false,
  href,
  target,
  rel,
  fade,
  type = "button",
  className = "",
  onClick,
  children,
  ...rest
}: GlassButtonProps) {
  const reasonId = useId();
  const showReason = disabled && Boolean(disabledReason);
  const classes =
    `${base} ${shape === "pill" ? "rounded-pill" : "rounded-control"} ${pearl ? "glass-btn-pearl" : ""} ${variants[variant]} ${sizes[size]} ${className}`.trim();

  const content = (
    <span className="glass-btn-label">
      {loading ? <span className="glass-btn-spinner" aria-hidden="true" /> : null}
      {children}
    </span>
  );

  if (href) {
    return (
      <a href={href} target={target} rel={rel} data-fade={fade} suppressHydrationWarning={fade !== undefined} className={classes}>
        {content}
      </a>
    );
  }

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (disabled || loading) {
      event.preventDefault();
      return;
    }
    onClick?.(event);
  };

  return (
    <div className="inline-flex flex-col items-start gap-2">
      <button
        {...rest}
        type={type}
        aria-disabled={disabled || undefined}
        aria-busy={loading || undefined}
        aria-describedby={showReason ? reasonId : rest["aria-describedby"]}
        onClick={handleClick}
        className={classes}
      >
        {content}
      </button>
      {showReason ? (
        <p id={reasonId} className="font-pearl text-card-caption text-ink-muted">
          {disabledReason}
        </p>
      ) : null}
    </div>
  );
}
