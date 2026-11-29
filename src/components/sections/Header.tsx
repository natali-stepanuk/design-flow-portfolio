"use client";

import { useEffect, useRef, useState } from "react";
import { Logo } from "../Logo/Logo";
import { Navigation } from "../Navigation/Navigation";

const menu = [
  { id: "services", label: "Послуги", href: "#services" },
  { id: "process", label: "Процес роботи", href: "#process" },
  { id: "about", label: "Про мене", href: "#about" },
  { id: "contacts", label: "Контакти", href: "#contacts" },
];

/*
  Поточна секція (docs/homepage.md): та, чий початок останнім досяг лінії на 24
  нижче навігації. У Hero нічого не позначено, наприкінці сторінки — останній пункт.
*/
function useCurrentSection(header: React.RefObject<HTMLElement | null>) {
  const [currentId, setCurrentId] = useState<string>();

  useEffect(() => {
    const update = () => {
      const line = (header.current?.offsetHeight ?? 0) + 24;
      const atEnd =
        window.scrollY > 0 &&
        window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 1;
      const reached = menu.filter((item) => {
        const section = document.getElementById(item.id);
        return section !== null && section.getBoundingClientRect().top <= line;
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
  }, [header]);

  return currentId;
}

export function Header() {
  const headerRef = useRef<HTMLElement>(null);
  const currentId = useCurrentSection(headerRef);

  return (
    <header ref={headerRef} className="py-4">
      <Navigation brand={<Logo />} items={menu} activeId={currentId} />
    </header>
  );
}
