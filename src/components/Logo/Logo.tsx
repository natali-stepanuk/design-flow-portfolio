/**
 * Логотип сайту: ім'я та прізвище з підписом «UX/UI Designer» (docs/homepage.md,
 * розділ «Навігація»). Усе разом — одне посилання.
 */
export function Logo({ href = "#top" }: { href?: string }) {
  return (
    <a
      href={href}
      className="group flex w-fit flex-col gap-1 rounded-control focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
    >
      <span className="font-heading text-card-title text-ink group-hover:underline md:text-greeting">
        Наталія Рашевська
      </span>
      <span className="font-body text-logo-caption text-accent-text">
        UX/UI Designer
      </span>
    </a>
  );
}
