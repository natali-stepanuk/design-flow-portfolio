"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { ReactNode } from "react";

export interface NavigationItem {
  /** Унікальний ідентифікатор пункту, за ним визначається активний пункт. */
  id: string;
  /** Напис пункту. */
  label: string;
  /** Адреса, куди веде пункт. */
  href: string;
}

export interface NavigationProps {
  /** Вміст ліворуч у пілюлі (ім'я з підписом, компонент `Logo`). */
  brand?: ReactNode;
  /** Пункти меню в порядку показу. */
  items: NavigationItem[];
  /** `id` активного пункту (поточної секції чи сторінки). Якщо не задано, активного пункту немає. */
  activeId?: string;
  /** Назва меню для скрінрідера. */
  label?: string;
  /** Назва кнопки-бургера для скрінрідера. */
  openLabel?: string;
  /** Назва кнопки для скрінрідера, коли меню відкрите. */
  closeLabel?: string;
  /** Праворуч від меню, перед бургером (перемикач мови); ховається нижче `md`. */
  aside?: ReactNode;
  /** Останній рядок відкритого меню нижче `md`. */
  menuFooter?: ReactNode;
}

const itemBase =
  "group relative block w-fit rounded-control px-4 py-4 font-pearl text-menu text-brand-chocolate lg:px-3 lg:py-3 " +
  "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-focus-ring";

/**
 * Крапка під пунктом (hover і активний): порожній елемент із товстою теракотовою межею.
 * Межа border-3 з обох боків дає коло близько 6 px, rounded-card (більший за
 * половину розміру) робить його круглим без довільних значень.
 */
const dot =
  "pointer-events-none absolute inset-x-0 bottom-2 mx-auto size-0 rounded-card border-3 border-brand-clay " +
  "transition-opacity duration-300 motion-reduce:transition-none";

/** Іконка кнопки меню: три риски, у відкритому стані хрестик. */
function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-6 fill-none stroke-current stroke-2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d={open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} />
    </svg>
  );
}

/**
 * Навігація сайту: одна горизонтальна «пілюля», ліворуч `brand`, праворуч меню.
 * На широкому екрані пункти стоять у рядок, на вузькому меню згортається в кнопку-бургер;
 * відкрите меню лежить поверх контенту (не зсуває сторінку)
 * і закривається клавішею Escape, кліком поза меню або вибором пункту.
 */
export function Navigation({
  brand,
  items,
  activeId,
  label = "Головне меню",
  openLabel = "Меню",
  closeLabel = "Закрити",
  aside,
  menuFooter,
}: NavigationProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLDivElement>(null);
  const listId = useId();

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.querySelector("button")?.focus();
      }
    };
    const onPointerDown = (event: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, [open]);

  const renderItems = (extra = "") =>
    items.map((item) => {
      const isActive = item.id === activeId;
      return (
        <li key={item.id}>
          <a
            href={item.href}
            aria-current={isActive ? (item.href.includes("#") ? "location" : "page") : undefined}
            onClick={() => setOpen(false)}
            className={`${itemBase} ${extra}`.trim()}
          >
            {item.label}
            <span
              aria-hidden="true"
              className={`${dot} ${isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`}
            />
          </a>
        </li>
      );
    });

  /*
    Пілюля (.pearl-glass-nav) обрізає свій вміст, тому мобільна панель лежить поруч із нею,
    у спільній обгортці nav, а не всередині.
  */
  return (
    <nav
      ref={rootRef}
      aria-label={label}
      className="relative w-full"
      onBlur={(event) => {
        /* Фокус пішов за межі меню (Tab / Shift+Tab): закриваємо, щоб панель не висіла відкритою. */
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <div className="pearl-glass-nav flex w-full items-center justify-between gap-4 rounded-pill px-6 py-3">
        {brand}
        <div className="flex items-center gap-2">
          <ul className="hidden items-center gap-2 lg:flex">{renderItems()}</ul>
          {aside ? <div className="hidden md:block lg:border-l lg:border-brand-champagne lg:pl-2">{aside}</div> : null}
          <div ref={toggleRef} className="lg:hidden">
            <button
              type="button"
              aria-label={open ? closeLabel : openLabel}
              aria-expanded={open}
              aria-controls={open ? listId : undefined}
              onClick={() => setOpen((value) => !value)}
              className="cursor-pointer rounded-control p-3 text-brand-chocolate focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
            >
              <MenuIcon open={open} />
            </button>
          </div>
        </div>
      </div>
      {open ? (
        <ul
          id={listId}
          className="absolute inset-x-0 top-full z-10 mt-2 flex flex-col rounded-card border border-brand-champagne bg-pearl-light p-2 shadow-pearl-panel lg:hidden"
        >
          {renderItems("w-full")}
          {menuFooter ? <li className="border-t border-brand-champagne pt-1 md:hidden">{menuFooter}</li> : null}
        </ul>
      ) : null}
    </nav>
  );
}
