import { createGitHubReader } from "@keystatic/core/reader/github";
import { cookies, draftMode } from "next/headers";
import type { Locale } from "@/i18n";
import keystaticConfig from "../../keystatic.config";
import { publicImageSize, renderableContent } from "./caseContent";
import { localizedEntry } from "./localize";
import { SLUG_PATTERN } from "./rules.mjs";

/*
  Preview чернеток (docs/content.md). Доступ — лише в того, хто увійшов в адмінку через GitHub
  і має право запису в репозиторій. Право перевіряється і під час входу в Preview, і на кожному
  показі чернетки: самої cookie Draft Mode замало.
*/
const REPO = "natali-stepanuk/design-flow-portfolio";

/** GitHub-токен автора з cookie Keystatic або null, якщо прав на репозиторій немає. */
export async function getEditorToken() {
  const token = (await cookies()).get("keystatic-gh-access-token")?.value;
  if (!token) return null;
  const response = await fetch(`https://api.github.com/repos/${REPO}`, {
    headers: { Accept: "application/vnd.github+json", Authorization: `Bearer ${token}` },
    cache: "no-store",
  });
  if (!response.ok) return null;
  const repo: { permissions?: { push?: boolean } } = await response.json();
  return repo.permissions?.push ? token : null;
}

/*
  Кейс для Preview (зокрема чернетка): остання збережена в main версія з GitHub, без кешу.
  Поза Preview чи без прав → null.
*/
export async function getPreviewWork(slug: string, locale: Locale = "uk") {
  if (!(await draftMode()).isEnabled) return null;
  if (!SLUG_PATTERN.test(slug)) return null;
  const token = await getEditorToken();
  if (!token) return null;

  const reader = createGitHubReader(keystaticConfig, { repo: REPO, ref: "main", token });
  const entry = await reader.collections.work.read(slug);
  if (!entry) return null;
  // У Preview англійська показується навіть неповною: порожні поля беруться з української.
  const text = localizedEntry(entry, locale, { partial: true })!;
  const { node } = await (locale === "en" ? entry.contentEn() : entry.content());

  return {
    slug,
    ...text,
    year: entry.year,
    cover: entry.cover,
    coverSize: await publicImageSize(entry.cover ?? ""),
    ogImage: entry.ogImage,
    behanceUrl: entry.behanceUrl,
    liveUrl: entry.liveUrl,
    content: await renderableContent(node as unknown as Parameters<typeof renderableContent>[0]),
  };
}
