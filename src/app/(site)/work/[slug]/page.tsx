import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudy } from "@/components/sections/CaseStudy";
import { OtherWorks } from "@/components/sections/OtherWorks";
import { getPublishedWork, getPublishedWorks } from "@/keystatic/reader";
import { pageMetadata } from "../../../seo";

// Шаблон чекає на дані кейсу перед показом (без заглушки).
export const instant = false;

const sectionGap =
  "flex flex-col gap-section md:gap-section-md lg:gap-section-lg xl:gap-section-xl";

export async function generateStaticParams() {
  const works = await getPublishedWorks();
  // Cache Components вимагає хоча б одне значення; заглушка відкриється як 404.
  if (works.length === 0) return [{ slug: "__none__" }];
  return works.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const work = await getPublishedWork((await params).slug);
  if (!work) return {};
  return pageMetadata({
    title: `${work.title} — Наталія Рашевська`,
    description: work.summary,
    path: `/work/${work.slug}`,
    image: work.ogImage ? { url: work.ogImage, alt: work.coverAlt } : undefined,
  });
}

export default async function CasePage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const work = await getPublishedWork(slug);
  if (!work) notFound();

  return (
    <main className={sectionGap}>
      <CaseStudy work={work} />
      <OtherWorks currentSlug={slug} />
    </main>
  );
}
