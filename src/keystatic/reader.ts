import { createReader } from "@keystatic/core/reader";
import { cacheLife } from "next/cache";
import keystaticConfig from "../../keystatic.config";

/*
  Читання колекції Work для сторінок сайту. Чернетки (`draft`) сюди не потрапляють,
  порядок задає поле `order`.
*/
export async function getPublishedWorks() {
  "use cache";
  // Контент змінюється лише з новою збіркою; у dev оновлюється після правок в адмінці.
  if (process.env.NODE_ENV === "development") cacheLife("minutes");
  else cacheLife("max");

  const reader = createReader(process.cwd(), keystaticConfig);
  const entries = await reader.collections.work.all();

  return entries
    .filter(({ entry }) => !entry.draft)
    .sort((a, b) => (a.entry.order ?? 0) - (b.entry.order ?? 0))
    .map(({ slug, entry }) => ({
      slug,
      title: entry.title,
      role: entry.role,
      year: entry.year,
      tags: [...entry.tags],
      summary: entry.summary,
      cover: entry.cover,
      coverAlt: entry.coverAlt,
    }));
}
