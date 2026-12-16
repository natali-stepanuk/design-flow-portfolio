"use client";

import { getDictionary, localePath, stripLocale, type Locale } from "@/i18n";
import { useLocale } from "@/i18n/LocaleProvider";

export interface LanguageSwitcherProps {
  /** `compact` — одна кнопка з кодом іншої мови (шапка від 768); `row` — рядок «UA / EN» у мобільному меню. */
  variant?: "compact" | "row";
  /** Адреса поточної сторінки; з неї будується відповідна сторінка іншою мовою. */
  pathname: string;
}

const codes: Record<Locale, string> = { uk: "UA", en: "EN" };

const item =
  "group relative flex h-12 min-w-11 items-center justify-center rounded-control px-3 font-pearl text-menu text-brand-chocolate " +
  "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-focus-ring";

const dot =
  "pointer-events-none absolute inset-x-0 bottom-1 mx-auto size-0 rounded-card border-3 border-brand-clay " +
  "transition-opacity duration-300 motion-reduce:transition-none";

/**
 * Перемикач мови UA / EN (docs/design-system.md, розділ 5). Веде на ту саму сторінку іншою мовою
 * звичайним `<a>`: повне завантаження змінює `lang` сторінки, перехід — наявний crossfade.
 */
export function LanguageSwitcher({ variant = "compact", pathname }: LanguageSwitcherProps) {
  const locale = useLocale();
  const t = getDictionary(locale).language;
  const other: Locale = locale === "uk" ? "en" : "uk";

  const link = (
    <a href={localePath(other, stripLocale(pathname))} hrefLang={other} aria-label={t.switchLabel} className={item}>
      {codes[other]}
      <span aria-hidden="true" className={`${dot} opacity-0 group-hover:opacity-100`} />
    </a>
  );

  if (variant === "compact") return link;

  return (
    <div role="group" aria-label={t.group} className="flex items-center gap-1 px-1">
      {(["uk", "en"] as const).map((code, index) => (
        <span key={code} className="flex items-center gap-1">
          {index > 0 ? <span aria-hidden="true" className="text-menu text-brand-chestnut">/</span> : null}
          {code === locale ? (
            <span aria-current="true" className={item}>
              {codes[code]}
              <span aria-hidden="true" className={`${dot} opacity-100`} />
            </span>
          ) : (
            link
          )}
        </span>
      ))}
    </div>
  );
}
