import type { MetadataRoute } from "next";
import { localePath } from "@/i18n";
import { getPublishedWorks } from "@/keystatic/reader";
import { SITE_URL } from "./seo";

/* Карта сайту з парами мов. Чернетки й неперекладені кейси англійською не входять. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [uk, en] = await Promise.all([getPublishedWorks("uk"), getPublishedWorks("en")]);
  const translated = new Set(en.map(({ slug }) => `/work/${slug}`));
  const paths = ["/", "/work", "/about", "/contact", ...uk.map(({ slug }) => `/work/${slug}`)];

  return paths.flatMap((path) => {
    const hasEnglish = !path.startsWith("/work/") || translated.has(path);
    if (!hasEnglish) return [{ url: `${SITE_URL}${path}` }];
    const languages = { uk: `${SITE_URL}${path}`, en: `${SITE_URL}${localePath("en", path)}` };
    return Object.values(languages).map((url) => ({ url, alternates: { languages } }));
  });
}
