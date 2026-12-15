import { getPublishedWorks } from "@/keystatic/reader";
import { WorkCard } from "../WorkCard/WorkCard";

/** Інші опубліковані кейси під поточним. Якщо інших немає, блок не показується. */
export async function OtherWorks({ currentSlug }: { currentSlug: string }) {
  const works = (await getPublishedWorks()).filter((work) => work.slug !== currentSlug);
  if (works.length === 0) return null;

  return (
    <section aria-labelledby="other-works-title" className="flex flex-col gap-6 md:gap-8">
      <h2
        id="other-works-title"
        className="font-heading text-h2 text-ink md:text-h2-md lg:text-h2-lg xl:text-h2-xl"
      >
        Інші роботи
      </h2>
      <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
        {works.map((work) => (
          <li key={work.slug} className="flex">
            <WorkCard
              title={work.title}
              description={work.summary}
              role={work.role}
              year={work.year ?? undefined}
              tags={work.tags}
              cover={work.cover ?? undefined}
              coverAlt={work.coverAlt}
              href={`/work/${work.slug}`}
              fade="scroll"
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
