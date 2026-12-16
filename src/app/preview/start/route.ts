import { draftMode } from "next/headers";
import { redirect } from "next/navigation";
import { getEditorToken } from "@/keystatic/preview";
import { SLUG_PATTERN } from "@/keystatic/rules.mjs";

/*
  Вхід у Preview з кнопки в адмінці: /preview/start?slug=<slug>. Вмикає Draft Mode лише тому,
  хто увійшов в адмінку й має право запису в репозиторій.
*/
export async function GET(request: Request) {
  const slug = new URL(request.url).searchParams.get("slug") ?? "";
  if (!SLUG_PATTERN.test(slug)) {
    return new Response("Not Found", { status: 404 });
  }
  if (!(await getEditorToken())) {
    return new Response(
      '<!doctype html><meta charset="utf-8"><title>Preview</title><p>Preview доступний лише автору сайту. <a href="/keystatic">Увійдіть в адмінку</a> й відкрийте Preview ще раз.</p>',
      { status: 401, headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" } },
    );
  }
  (await draftMode()).enable();
  // `&locale=en` відкриває англійську версію чернетки.
  redirect(new URL(request.url).searchParams.get("locale") === "en" ? `/en/work/${slug}` : `/work/${slug}`);
}
