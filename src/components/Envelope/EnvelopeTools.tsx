"use client";

import type { ReactNode } from "react";

export interface EnvelopeToolsProps {
  /** Є що скасовувати (на конверті є марки). */
  canUndo: boolean;
  /** Є що очищати (на конверті є марки). */
  canClear: boolean;
  /** Конверт повернуто від початкового положення. */
  canReset: boolean;
  onUndo: () => void;
  onClear: () => void;
  onFlip: () => void;
  onReset: () => void;
  /** Вимикає всі кнопки (поки лист відкрито або конверт закривається). */
  disabled?: boolean;
  /** Додаткові елементи в тому ж ряду (перемикач звуку). */
  children?: ReactNode;
  className?: string;
}

const buttonClass =
  "inline-flex size-11 cursor-pointer items-center justify-center rounded-pill border border-border-interactive text-ink-muted transition-colors hover:bg-surface hover:text-ink focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-focus-ring aria-disabled:cursor-default aria-disabled:border-line aria-disabled:text-ink-muted aria-disabled:opacity-60 aria-disabled:hover:bg-transparent motion-reduce:transition-none";

function ToolButton({
  label,
  reason,
  inactive,
  onClick,
  children,
}: {
  label: string;
  /** Чому кнопка зараз неактивна: показується підказкою. */
  reason?: string;
  inactive: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-disabled={inactive || undefined}
      title={inactive && reason ? `${label}: ${reason}` : label}
      onClick={() => {
        if (!inactive) onClick();
      }}
      className={buttonClass}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="size-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {children}
      </svg>
    </button>
  );
}

/**
 * Компактні керування прикрашеним конвертом: скасувати останню марку, очистити конверт, перевернути
 * на інший бік, повернути в початкове положення. Вимкнені кнопки мають `aria-disabled` і пояснення
 * в `title`. Перемикач звуку (`SoundToggle`) передається дочірнім елементом.
 */
export function EnvelopeTools({
  canUndo,
  canClear,
  canReset,
  onUndo,
  onClear,
  onFlip,
  onReset,
  disabled = false,
  children,
  className = "",
}: EnvelopeToolsProps) {
  return (
    <div
      role="group"
      aria-label="Керування декором конверта"
      className={`flex flex-wrap items-center justify-center gap-2 ${className}`.trim()}
    >
      <ToolButton
        label="Скасувати останню марку"
        reason="на конверті немає марок"
        inactive={disabled || !canUndo}
        onClick={onUndo}
      >
        <path d="M9 14L4 9l5-5" />
        <path d="M4 9h10a6 6 0 010 12h-3" />
      </ToolButton>
      <ToolButton
        label="Очистити конверт від усіх марок"
        reason="на конверті немає марок"
        inactive={disabled || !canClear}
        onClick={onClear}
      >
        <path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 002 2h6a2 2 0 002-2l1-12M9 7V4h6v3" />
      </ToolButton>
      <ToolButton label="Перевернути конверт" inactive={disabled} onClick={onFlip}>
        <path d="M4 12a8 8 0 0113.7-5.6L20 8.5M20 4v4.5h-4.5" />
        <path d="M20 12a8 8 0 01-13.7 5.6L4 15.5M4 20v-4.5h4.5" />
      </ToolButton>
      <ToolButton
        label="Повернути конверт у початкове положення"
        reason="конверт уже в початковому положенні"
        inactive={disabled || !canReset}
        onClick={onReset}
      >
        <path d="M3 12a9 9 0 109-9 9 9 0 00-6.4 2.6L3 8" />
        <path d="M3 3v5h5" />
      </ToolButton>
      {children}
    </div>
  );
}
