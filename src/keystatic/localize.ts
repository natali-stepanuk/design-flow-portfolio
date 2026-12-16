import type { Locale } from "@/i18n";

type Entry = {
  title: string;
  role: string;
  tags: readonly string[];
  summary: string;
  coverAlt: string;
  projectType: string;
  titleEn: string;
  summaryEn: string;
  coverAltEn: string;
  projectTypeEn: string;
};

/**
 * Тексти кейсу потрібною мовою. Англійська є лише коли заповнені назва, опис і опис обкладинки
 * (а тип проєкту — якщо він є українською); інакше `null`. Роль і теги спільні (уже англійською).
 */
export function localizedEntry(entry: Entry, locale: Locale, { partial = false } = {}) {
  const uk = {
    title: entry.title,
    role: entry.role,
    tags: [...entry.tags],
    summary: entry.summary,
    coverAlt: entry.coverAlt,
    projectType: entry.projectType,
  };
  if (locale === "uk") return uk;

  const complete =
    entry.titleEn && entry.summaryEn && entry.coverAltEn && (!entry.projectType || entry.projectTypeEn);
  if (!complete && !partial) return null;

  return {
    title: entry.titleEn || uk.title,
    role: uk.role,
    tags: uk.tags,
    summary: entry.summaryEn || uk.summary,
    coverAlt: entry.coverAltEn || uk.coverAlt,
    projectType: entry.projectTypeEn || uk.projectType,
  };
}
