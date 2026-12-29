import { getDictionary, localePath, type Locale } from "@/i18n";
import { getPublishedWorks } from "@/keystatic/reader";
import { PresentationFolder } from "../PresentationFolder/PresentationFolder";
import { getFeaturedProjects } from "./projectsData";

/**
 * «Мої проєкти» (`#projects`): чотири інтерактивні папки з мініпрезентацією (затверджено 2026-12-05,
 * `docs/design-system.md`, 6.2). Дані: `projectsData.ts`. Сітка: 375 одна колонка, від 768 дві,
 * від 1280 чотири. Ширину контенту й відстані між секціями задає сторінка.
 *
 * Кнопка «Переглянути повний кейс» залежить від статусу в Keystatic: чернетки кнопки не мають.
 */
export async function FeaturedProjects({ locale = "uk" }: { locale?: Locale }) {
  const t = getDictionary(locale).home.projects;
  const featuredProjects = getFeaturedProjects(locale);
  const published = new Set((await getPublishedWorks(locale)).map((work) => work.slug));
  const folder = ({ caseSlug, ...props }: (typeof featuredProjects)[keyof typeof featuredProjects]) => (
    <PresentationFolder {...props} caseHref={published.has(caseSlug) ? localePath(locale, `/work/${caseSlug}`) : undefined} />
  );

  return (
    <section id="projects" aria-labelledby="projects-title" className="flex flex-col gap-6 md:gap-8 lg:gap-10">
      <div data-fade="scroll" suppressHydrationWarning className="flex flex-col gap-4 lg:gap-5 xl:gap-6">
        <h2 id="projects-title" className="font-heading text-h2 text-ink md:text-h2-md lg:text-h2-lg xl:text-h2-xl">
          {t.title}
        </h2>
        <p className="max-w-text text-lead text-brand-chestnut">
          {t.lead}
        </p>
        <p className="max-w-text text-card-caption text-ink-muted">{t.hint}</p>
      </div>
      <ul className="grid grid-cols-1 gap-8 pt-8 md:grid-cols-2 md:gap-6 xl:grid-cols-4 xl:gap-8">
        <li>
          {folder(featuredProjects.designFlow)}
        </li>
        <li>
          {folder(featuredProjects.prestige)}
        </li>
        <li>
          {folder(featuredProjects.realEstate)}
        </li>
        <li>
          {folder(featuredProjects.alerio)}
        </li>
      </ul>
    </section>
  );
}
