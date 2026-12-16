"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { getDictionary, localePath, stripLocale } from "@/i18n";
import { useLocale } from "@/i18n/LocaleProvider";
import { LanguageSwitcher } from "../LanguageSwitcher/LanguageSwitcher";
import { Logo } from "../Logo/Logo";
import { Navigation } from "../Navigation/Navigation";

const menu = [
  { id: "work", href: "/work" },
  { id: "services", href: "/#services" },
  { id: "process", href: "/#process" },
  { id: "about", href: "/about" },
  { id: "contacts", href: "/contact" },
] as const;

/*
  Поточна секція (docs/homepage.md): та, чий початок останнім досяг лінії на 24
  нижче навігації. У Hero нічого не позначено, наприкінці сторінки — останній пункт.
*/
function useCurrentSection(
  header: React.RefObject<HTMLElement | null>,
  enabled: boolean,
) {
  const [currentId, setCurrentId] = useState<string>();

  useEffect(() => {
    if (!enabled) return;
    const update = () => {
      /* Шапка має 16 px відступу під пілюлею, тож +8 дає 24 px від її краю. */
      const line = (header.current?.offsetHeight ?? 0) + 8;
      const atEnd =
        window.scrollY > 0 &&
        window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 1;
      const reached = menu.filter((item) => {
        const section = document.getElementById(item.id);
        return section !== null && section.getBoundingClientRect().top <= line + 1;
      });
      setCurrentId((atEnd ? menu : reached).at(-1)?.id);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [header, enabled]);

  return enabled ? currentId : undefined;
}

export function Header({
  translatedCases,
  notFound = false,
}: {
  /* Slug кейсів з англійською версією; без списку (Preview) перемикач нічого не підміняє. */
  translatedCases?: string[];
  notFound?: boolean;
}) {
  const headerRef = useRef<HTMLElement>(null);
  const locale = useLocale();
  const { nav, person } = getDictionary(locale);
  const fullPath = usePathname();
  /* Адреса без мовного префікса: `/en/about` і `/about` — одна сторінка. */
  const pathname = stripLocale(fullPath);
  /* На окремих сторінках поточний пункт визначає адреса, на головній — секції. */
  const isHome = pathname === "/";
  const sectionId = useCurrentSection(headerRef, isHome);
  const currentId = isHome
    ? sectionId
    : menu.find((item) => pathname === item.href || pathname.startsWith(`${item.href}/`))?.id;

  /*
    Куди веде перемикач мов. Із 404 — на головну іншою мовою, з кейсу без перекладу — на список
    робіт, щоб не потрапити на неіснуючу сторінку.
  */
  const caseSlug = pathname.match(/^\/work\/([^/]+)/)?.[1];
  const switchPath = notFound
    ? "/"
    : caseSlug && translatedCases && !translatedCases.includes(caseSlug)
      ? "/work"
      : fullPath;

  /* Висота sticky-шапки для scroll-padding-top у globals.css. */
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    const root = document.documentElement;
    const sync = () =>
      root.style.setProperty("--header-height", `${header.offsetHeight}px`);
    sync();
    const observer = new ResizeObserver(sync);
    observer.observe(header);
    return () => {
      observer.disconnect();
      root.style.removeProperty("--header-height");
    };
  }, []);

  return (
    <header ref={headerRef} className="py-4">
      <Navigation
        brand={<Logo href={localePath(locale, "/#top")} name={person} />}
        items={menu.map(({ id, href }) => ({ id, label: nav[id], href: localePath(locale, href) }))}
        activeId={currentId}
        label={nav.label}
        openLabel={nav.open}
        closeLabel={nav.close}
        aside={<LanguageSwitcher pathname={switchPath} />}
        menuFooter={<LanguageSwitcher variant="row" pathname={switchPath} />}
      />
    </header>
  );
}
