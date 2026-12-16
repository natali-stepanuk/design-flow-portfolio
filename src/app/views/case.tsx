import type { Metadata } from "next";
import { draftMode } from "next/headers";
import { notFound } from "next/navigation";
import { CaseStudy } from "@/components/sections/CaseStudy";
import { OtherWorks } from "@/components/sections/OtherWorks";
import { getDictionary, type Locale } from "@/i18n";
import { getPreviewWork } from "@/keystatic/preview";
import { getPublishedWork, getPublishedWorks } from "@/keystatic/reader";
import { pageMetadata } from "../seo";

const sectionGap =
  "flex flex-col gap-section md:gap-section-md lg:gap-section-lg xl:gap-section-xl";

// У Preview — версія з GitHub (і чернетки, лише для автора), інакше тільки опубліковані.
async function getWork(slug: string, locale: Locale) {
  return (await draftMode()).isEnabled ? getPreviewWork(slug, locale) : getPublishedWork(slug, locale);
}

export async function caseStaticParams(locale: Locale) {
  const works = await getPublishedWorks(locale);
  // Cache Components вимагає хоча б одне значення; заглушка відкриється як 404.
  if (works.length === 0) return [{ slug: "__none__" }];
  return works.map(({ slug }) => ({ slug }));
}

export async function caseMetadata(slug: string, locale: Locale): Promise<Metadata> {
  const work = await getWork(slug, locale);
  if (!work) return {};
  // Посилання на іншу мову — лише коли кейс там існує.
  const translated = (await getPublishedWorks("en")).some((item) => item.slug === work.slug);
  return pageMetadata({
    locale,
    translated,
    title: `${work.title} — ${getDictionary(locale).person}`,
    description: work.summary,
    path: `/work/${work.slug}`,
    image: work.ogImage ? { url: work.ogImage, alt: work.coverAlt } : undefined,
  });
}

export async function CaseView({ slug, locale }: { slug: string; locale: Locale }) {
  const work = await getWork(slug, locale);
  if (!work) notFound();

  return (
    <main className={sectionGap}>
      <CaseStudy work={work} locale={locale} />
      <OtherWorks currentSlug={slug} locale={locale} />
    </main>
  );
}
