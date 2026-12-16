import { BrandMark } from "../BrandMark/BrandMark";

/**
 * Логотип сайту: фірмовий знак (`BrandMark`) ліворуч, ім'я та прізвище з підписом
 * «UX/UI Designer» праворуч (docs/homepage.md, розділ «Навігація»). Усе разом —
 * одне посилання. Знак не вищий за два рядки тексту, тож висота шапки не змінюється.
 */
export function Logo({ href = "#top", name = "Наталія Рашевська" }: { href?: string; name?: string }) {
  return (
    <a
      href={href}
      className="group flex w-fit items-center gap-2 rounded-control md:gap-3 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
    >
      <BrandMark priority />
      <span className="flex flex-col gap-1">
        <span className="font-pearl text-card-title text-brand-chocolate group-hover:underline md:text-greeting">
          {name}
        </span>
        <span className="font-pearl text-logo-caption text-brand-chestnut md:text-logo-caption-md">
          UX/UI Designer
        </span>
      </span>
    </a>
  );
}
