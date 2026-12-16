import { getDictionary, localePath, type Locale } from "@/i18n";
import Link from "next/link";
import { EMAIL, PHONE_DISPLAY, PHONE_HREF } from "@/components/sections/contactLinks";
import { BrandMark } from "../BrandMark/BrandMark";
import { SocialLinks } from "./SocialLinks";
import "./SiteFooter.css";

export interface SiteFooterNavItem {
  label: string;
  href: string;
}

/** Навігація футера (docs/design-system.md): головна та розділи сайту. */
const buildNav = (locale: Locale): SiteFooterNavItem[] => {
  const { nav, footer } = getDictionary(locale);
  return [
    { label: footer.home, href: "/" },
    { label: nav.work, href: "/work" },
    { label: nav.services, href: "/#services" },
    { label: nav.process, href: "/#process" },
    { label: nav.about, href: "/about" },
    { label: nav.contacts, href: "/contact" },
  ].map((item) => ({ ...item, href: localePath(locale, item.href) }));
};

export const footerNav = buildNav("uk");

const focus =
  "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-focus-ring";

const textLink = `inline-flex w-fit items-center rounded-control py-2 font-pearl text-menu text-brand-chestnut hover:text-brand-chocolate hover:underline hover:underline-offset-4 ${focus}`;

const columnTitle = "font-pearl text-card-title text-brand-chocolate";

/**
 * Спільний футер сайту в стилі Warm Pearl Glass: одна світла перламутрова панель з тонкою
 * кромкою `glass-edge`, теплою тінню й повільним переливом `.pearl-sheen-*` (як у шапці, але лише
 * світлі смуги, щоб не темнити поверхню під текстом). Без плаваючих геометричних форм.
 * Ліворуч від імені фірмовий знак `BrandMark` (той самий розмір, що в шапці, декоративний).
 * Десктоп: три колонки; планшет: дві (контакти на всю ширину); мобільний: одна.
 * Контакти беруться з `contactLinks.ts` (єдине джерело, далі його використає /contact).
 */
export function SiteFooter({ year = 2026, locale = "uk" }: { year?: number; locale?: Locale }) {
  const dictionary = getDictionary(locale);
  const t = dictionary.footer;
  return (
    <footer>
      <div className="relative isolate overflow-hidden rounded-card-lg border border-glass-edge bg-glass-fill p-6 shadow-pearl-panel md:p-8">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-pearl-light opacity-50" />
          <div className="absolute inset-x-0 top-0 h-1/3 bg-glass-gloss opacity-40" />
          <div className="absolute -left-10 -top-10 size-48 rounded-full bg-brand-milk opacity-80 blur-3xl md:size-72" />
          <div className="absolute -bottom-12 -right-8 size-40 rounded-full bg-brand-champagne opacity-40 blur-3xl md:size-64" />
          <div className="pearl-sheen-layer pearl-sheen-a" />
          <div className="pearl-sheen-layer pearl-sheen-b" />
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-x-8 md:gap-y-6 lg:grid-cols-3">
          <div className="flex flex-col gap-2 md:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 md:gap-3">
              <BrandMark />
              <div className="flex flex-col gap-1">
                <Link
                  href={localePath(locale, "/")}
                  className={`w-fit rounded-control font-pearl text-greeting text-brand-chocolate hover:underline hover:underline-offset-4 ${focus}`}
                >
                  {dictionary.person}
                </Link>
                <p className="font-pearl text-card-caption text-brand-chocolate">UX/UI Designer</p>
              </div>
            </div>
            <p className="max-w-contact font-pearl text-menu font-normal md:max-w-none text-brand-chestnut">
              {t.tagline}
            </p>
          </div>

          <nav aria-labelledby="footer-nav-title" className="flex flex-col gap-2">
            <h2 id="footer-nav-title" className={columnTitle}>
              {t.navTitle}
            </h2>
            <ul className="grid grid-cols-2 gap-x-4 md:grid-cols-1">
              {buildNav(locale).map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={textLink}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <section aria-labelledby="footer-contacts-title" className="flex flex-col gap-2">
            <h2 id="footer-contacts-title" className={columnTitle}>
              {t.contactsTitle}
            </h2>
            <ul className="flex flex-col">
              <li className="flex flex-col">
                <span className="font-pearl text-card-caption text-brand-chestnut">{t.phone}</span>
                <a href={PHONE_HREF} className={textLink}>
                  {PHONE_DISPLAY}
                </a>
              </li>
              <li className="flex flex-col">
                <span className="font-pearl text-card-caption text-brand-chestnut">Email</span>
                <a href={`mailto:${EMAIL}`} className={`${textLink} break-all`}>
                  {EMAIL}
                </a>
              </li>
            </ul>
            <SocialLinks locale={locale} />
          </section>
        </div>

        <div className="mt-4 border-t border-brand-champagne pt-3 md:mt-6">
          <p className="font-pearl text-card-caption text-brand-chestnut">
            © {year} {dictionary.person}. {t.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}
