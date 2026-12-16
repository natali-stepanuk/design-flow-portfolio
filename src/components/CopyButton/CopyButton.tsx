"use client";

import { useDictionary } from "@/i18n/LocaleProvider";
import { useEffect, useRef, useState } from "react";

export interface CopyButtonProps {
  /** Що копіюється в буфер обміну. */
  value: string;
  /** Підпис кнопки для скрінрідера, коли ще не скопійовано. */
  label?: string;
  /** Підтвердження після успішного копіювання (видиме й для скрінрідера). */
  copiedText?: string;
  /** Повідомлення, якщо копіювання не спрацювало. */
  errorText?: string;
}

type Result = "idle" | "copied" | "failed";

/**
 * Кругла кнопка-іконка копіювання (44×44) з підтвердженням. Після успіху іконка стає галочкою
 * на 3 секунди; помилка лишається, доки людина не спробує ще раз. Повідомлення в `role="status"`.
 */
export function CopyButton({
  value,
  label: labelProp,
  copiedText: copiedProp,
  errorText: errorProp,
}: CopyButtonProps) {
  const t = useDictionary().copy;
  const label = labelProp ?? t.button;
  const copiedText = copiedProp ?? t.done;
  const errorText = errorProp ?? t.failed;
  const [result, setResult] = useState<Result>("idle");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(value);
      setResult("copied");
      timer.current = setTimeout(() => setResult("idle"), 3000);
    } catch {
      setResult("failed");
    }
  };

  const copied = result === "copied";

  return (
    <span className="inline-flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={copy}
        aria-label={label}
        className="inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-pill bg-accent/20 text-accent-text transition duration-300 hover:scale-105 hover:bg-accent/35 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-focus-ring motion-reduce:transition-none motion-reduce:hover:scale-100"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          {copied ? (
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          ) : (
            <>
              <rect x="9" y="9" width="11" height="11" rx="2" />
              <path d="M5 15V6a2 2 0 0 1 2-2h9" />
            </>
          )}
        </svg>
      </button>
      {/* Область є на сторінці завжди, щоб скрінрідер оголосив появу тексту. */}
      <span
        role="status"
        className={`text-card-caption empty:hidden ${result === "failed" ? "text-danger" : "text-accent-text"}`}
      >
        {copied ? copiedText : null}
        {result === "failed" ? errorText : null}
      </span>
    </span>
  );
}
