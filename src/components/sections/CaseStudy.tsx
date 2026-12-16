import { getDictionary, localePath, type Locale } from "@/i18n";
import Link from "next/link";
import type { getPublishedWork } from "@/keystatic/reader";
import { GlassButton } from "../GlassButton/GlassButton";
import { InfoTag } from "../InfoTag/InfoTag";
import { Lightbox } from "../Lightbox/Lightbox";
import { CaseContent } from "./CaseContent";

type Work = NonNullable<Awaited<ReturnType<typeof getPublishedWork>>>;

/*
  Один кейс на /work/[slug]: вступ, обкладинка без обрізання й текст із Keystatic.
*/
export function CaseStudy({ work, locale = "uk" }: { work: Work; locale?: Locale }) {
  const t = getDictionary(locale).caseStudy;
  const facts = [
    [t.role, work.role],
    [t.year, work.year],
    [t.projectType, work.projectType],
  ].filter(([, value]) => value);
  const links = [
    [work.liveUrl, t.liveSite],
    [work.behanceUrl, t.behance],
  ].filter((link): link is [string, string] => Boolean(link[0]));

  return (
    <article aria-labelledby="case-title" className="flex flex-col gap-6 md:gap-8">
      <div className="flex flex-col items-start gap-4 lg:gap-subtitle-lg xl:gap-6">
        <Link
          href={localePath(locale, "/work")}
          className="rounded-control py-3 text-menu text-brand-chestnut hover:text-brand-chocolate hover:underline hover:underline-offset-4 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
        >
          {t.back}
        </Link>
        <h1
          id="case-title"
          className="font-heading text-h1 text-ink md:text-h1-md lg:text-h1-lg xl:text-h1-xl"
        >
          {work.title}
        </h1>
        <p className="max-w-text text-lead text-brand-chestnut">{work.summary}</p>
        <dl className="flex flex-wrap gap-x-8 gap-y-3">
          {facts.map(([label, value]) => (
            <div key={label} className="flex flex-col">
              <dt className="text-card-caption text-brand-chestnut">{label}</dt>
              <dd className="text-menu text-brand-chocolate">{value}</dd>
            </div>
          ))}
        </dl>
        <ul className="flex flex-wrap gap-2">
          {work.tags.map((tag) => (
            <InfoTag key={tag}>{tag}</InfoTag>
          ))}
        </ul>
        {links.length > 0 ? (
          <div className="flex flex-wrap gap-3">
            {links.map(([href, label]) => (
              <GlassButton
                key={href}
                href={href}
                variant="secondary"
                shape="pill"
                pearl
                target="_blank"
                rel="noopener noreferrer"
              >
                {label}
              </GlassButton>
            ))}
          </div>
        ) : null}
      </div>

      {work.cover ? <CaseCover src={work.cover} alt={work.coverAlt} size={work.coverSize} /> : null}

      <CaseContent content={work.content} />
    </article>
  );
}

function CaseCover({ src, alt, size }: { src: string; alt: string; size: { width: number; height: number } }) {
  return (
    <Lightbox
      src={src}
      alt={alt}
      width={size.width}
      height={size.height}
      sizes="(min-width: 1280px) 1280px, 100vw"
      eager
      className="h-auto w-full rounded-card shadow-glass-card"
    />
  );
}
