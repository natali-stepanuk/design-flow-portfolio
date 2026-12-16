import { getDictionary, localePath, type Locale } from "@/i18n";
import { getPublishedWorks } from "@/keystatic/reader";
import { WorkCard } from "../WorkCard/WorkCard";

/*
  Список кейсів на /work. Дані — колекція Work у Keystatic (docs/content.md).
*/
export async function WorkList({ locale = "uk" }: { locale?: Locale }) {
  const t = getDictionary(locale).work;
  const works = await getPublishedWorks(locale);

  return (
    <section aria-labelledby="work-title" className="flex flex-col gap-6 md:gap-8">
      <div className="flex flex-col gap-4 lg:gap-subtitle-lg xl:gap-6">
        <h1
          id="work-title"
          className="font-heading text-h1 text-ink md:text-h1-md lg:text-h1-lg xl:text-h1-xl"
        >
          {t.title}
        </h1>
        <p data-fade="intro" suppressHydrationWarning className="text-lead text-brand-chestnut">
          {t.lead}
        </p>
      </div>
      <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
        {works.map((work, index) => (
          <li key={work.slug} className="flex">
            <WorkCard
              title={work.title}
              description={work.summary}
              role={work.role}
              year={work.year ?? undefined}
              tags={work.tags}
              cover={work.cover ?? undefined}
              coverAlt={work.coverAlt}
              href={localePath(locale, `/work/${work.slug}`)}
              headingLevel="h2"
              fade="scroll"
              priority={index < 2}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
