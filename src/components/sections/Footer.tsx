import Link from "next/link";
import { BEHANCE_URL, EMAIL, linkClass } from "./contactLinks";

/* Футер (docs/layout.md): ім'я, посилання «Контакти», пошта, Behance. */
export function Footer() {
  return (
    <footer className="flex flex-col gap-4 md:gap-6 lg:flex-row lg:flex-wrap lg:items-center lg:justify-between">
      <p className="text-greeting text-ink">Наталія Рашевська</p>
      <ul className="flex flex-col md:flex-row md:flex-wrap md:gap-x-6">
        <li>
          <Link href="/contact" className={linkClass}>
            Контакти
          </Link>
        </li>
        <li>
          <a href={`mailto:${EMAIL}`} className={linkClass}>
            {EMAIL}
          </a>
        </li>
        <li>
          <a href={BEHANCE_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
            Behance
          </a>
        </li>
      </ul>
    </footer>
  );
}
