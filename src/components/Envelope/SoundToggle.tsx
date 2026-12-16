"use client";

import { useDictionary } from "@/i18n/LocaleProvider";
import { useSyncExternalStore } from "react";
import {
  getServerSoundEnabled,
  getSoundEnabled,
  setSoundEnabled,
  subscribeSoundEnabled,
} from "./paperSound";

/**
 * Кнопка-перемикач звуку конверта (44 × 44, кругла). `aria-pressed` — звук увімкнено.
 * Вибір зберігається в localStorage.
 */
export function SoundToggle({ label }: { label?: string }) {
  const t = useDictionary().sound;
  const enabled = useSyncExternalStore(
    subscribeSoundEnabled,
    getSoundEnabled,
    getServerSoundEnabled,
  );

  return (
    <button
      type="button"
      aria-pressed={enabled}
      aria-label={label ?? t.label}
      title={enabled ? t.off : t.on}
      onClick={() => setSoundEnabled(!enabled)}
      className="inline-flex size-11 items-center justify-center rounded-pill border border-border-interactive text-ink-muted transition-colors motion-reduce:transition-none hover:bg-surface hover:text-ink focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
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
        <path d="M4 9.5v5h3.5L12 18V6L7.5 9.5H4z" />
        {enabled ? (
          <path d="M15.5 9a4 4 0 010 6M18 6.5a7.5 7.5 0 010 11" />
        ) : (
          <path d="M16 9.5l5 5M21 9.5l-5 5" />
        )}
      </svg>
    </button>
  );
}
