import Image from "next/image";
import type { StaticImageData } from "next/image";
import Link from "next/link";
import { InfoTag } from "../InfoTag/InfoTag";

export interface WorkCardProps {
  /** Назва роботи. */
  title: string;
  /** Короткий опис роботи, один-два речення. */
  description: string;
  /** Обкладинка: імпортована картинка або шлях із `public` (кейси Keystatic). Без неї порожня підкладка. */
  cover?: StaticImageData | string;
  /** Опис обкладинки для скрінрідера. Порожній рядок, якщо картинка суто декоративна. */
  coverAlt?: string;
  /** Адреса сторінки роботи. Уся картка є посиланням. */
  href: string;
  /** Роль у проєкті. */
  role?: string;
  /** Рік проєкту. */
  year?: number;
  /** Від одного до трьох тегів. */
  tags?: string[];
  /** Рівень заголовка назви: `h2`, якщо картки стоять одразу під H1 сторінки. */
  headingLevel?: "h2" | "h3";
  /** Завантажити обкладинку одразу (картки на першому екрані). */
  priority?: boolean;
  /** Поява (GSAP, `ScrollFade`): `scroll` — при прокручуванні, один раз; без значення картка видима завжди. */
  fade?: "intro" | "scroll";
}

/**
 * Картка роботи: обкладинка без обрізання, назва, роль і рік, теги й короткий опис.
 * Уся картка — одне посилання. Скло `.glass-card`: hover (підйом і прохід світла), focus (контур).
 */
export function WorkCard({
  title,
  description,
  cover,
  coverAlt = "",
  href,
  role,
  year,
  tags = [],
  headingLevel: Heading = "h3",
  priority = false,
  fade,
}: WorkCardProps) {
  const meta = [role, year].filter(Boolean).join(" · ");

  return (
    <Link
      href={href}
      data-fade={fade}
      // ScrollFade змінює style до гідратації цього елемента: розбіжність очікувана.
      suppressHydrationWarning={fade !== undefined}
      className={
        "group glass-card flex w-full flex-col overflow-hidden rounded-card border border-brand-champagne font-pearl text-brand-chocolate " +
        "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
      }
    >
      <div className="relative aspect-3/2 w-full bg-card-inner-1">
        {cover ? (
          <Image
            src={cover}
            alt={coverAlt}
            fill
            loading={priority ? "eager" : "lazy"}
            sizes="(min-width: 1280px) 630px, (min-width: 768px) 50vw, 100vw"
            className="object-contain"
          />
        ) : null}
      </div>
      <div className="flex flex-col gap-3 p-4 md:p-6">
        <div className="flex flex-col gap-2">
          <Heading className="text-card-title group-hover:underline">{title}</Heading>
          {meta ? <p className="text-card-caption text-brand-chestnut">{meta}</p> : null}
        </div>
        {tags.length > 0 ? (
          <ul className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <InfoTag key={tag}>{tag}</InfoTag>
            ))}
          </ul>
        ) : null}
        <p className="text-card-caption text-brand-chestnut">{description}</p>
      </div>
    </Link>
  );
}
