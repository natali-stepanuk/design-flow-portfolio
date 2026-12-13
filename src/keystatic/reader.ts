import { createReader } from "@keystatic/core/reader";
import { cacheLife } from "next/cache";
import keystaticConfig from "../../keystatic.config";
import { publicImageSize, renderableContent } from "./caseContent";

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

/*
  Один опублікований кейс із текстом. Чернетка чи невідомий slug → null.
  Майбутній preview чернеток має читати окремо: ця функція їх ніколи не віддає.
*/
export async function getPublishedWork(slug: string) {
  "use cache";
  if (process.env.NODE_ENV === "development") cacheLife("minutes");
  else cacheLife("max");

  // Спершу список: так slug з адреси не потрапляє в шлях до файлу без перевірки.
  const work = (await getPublishedWorks()).find((item) => item.slug === slug);
  if (!work) return null;

  const reader = createReader(process.cwd(), keystaticConfig);
  const entry = await reader.collections.work.read(slug);
  if (!entry) return null;
  const { node } = await entry.content();

  return {
    ...work,
    coverSize: await publicImageSize(work.cover ?? ""),
    ogImage: entry.ogImage,
    projectType: entry.projectType,
    behanceUrl: entry.behanceUrl,
    liveUrl: entry.liveUrl,
    // Keystatic має власну копію Markdoc: дерево те саме, різняться лише типи.
    content: await renderableContent(node as unknown as Parameters<typeof renderableContent>[0]),
  };
}
