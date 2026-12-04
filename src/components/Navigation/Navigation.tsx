"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { ReactNode } from "react";
import { Button } from "../Button/Button";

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
}

const itemBase =
  "group relative block w-fit rounded-control px-4 py-4 font-body text-menu lg:px-3 lg:py-3 " +
  "transition-colors duration-200 hover:text-accent-text " +
  "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-focus-ring";

const itemDefault = "text-ink-muted";
const itemActive = "text-accent-text";

/**
 * Крапка під пунктом (hover і активний): порожній елемент із товстою теракотовою межею.
 * Межа border-3 з обох боків дає коло близько 6 px, rounded-card (більший за
 * половину розміру) робить його круглим без довільних значень.
 */
const dot =
  "pointer-events-none absolute inset-x-0 bottom-2 mx-auto size-0 rounded-card border-3 border-accent-text " +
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
}: NavigationProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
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

  return (
    <nav
      aria-label={label}
      className="nav-pill flex w-full items-center justify-between gap-4 rounded-pill border border-border-interactive py-2 pr-2 pl-6"
    >
      {brand}
      <div
        ref={rootRef}
        className="relative ml-auto"
        onBlur={(event) => {
          /* Фокус пішов за межі меню (Tab / Shift+Tab): закриваємо, щоб панель не висіла відкритою. */
          if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
        }}
      >
        <div ref={toggleRef} className="lg:hidden">
          <Button
            variant="secondary"
            className="border-transparent"
            aria-label={open ? closeLabel : openLabel}
            aria-expanded={open}
            aria-controls={listId}
            onClick={() => setOpen((value) => !value)}
          >
            <MenuIcon open={open} />
          </Button>
        </div>

        <ul
          id={listId}
          className={`${open ? "flex" : "hidden"} absolute right-0 top-full z-10 mt-2 w-max flex-col gap-2 rounded-card border border-border-interactive bg-canvas p-2 lg:static lg:mt-0 lg:flex lg:flex-row lg:gap-2 lg:border-0 lg:bg-transparent lg:p-0`}
        >
          {items.map((item) => {
            const isActive = item.id === activeId;
            return (
              <li key={item.id}>
                <a
                  href={item.href}
                  aria-current={
                    isActive
                      ? item.href.includes("#")
                        ? "location"
                        : "page"
                      : undefined
                  }
                  onClick={() => setOpen(false)}
                  className={`${itemBase} ${isActive ? itemActive : itemDefault}`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`${dot} ${isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`}
                  />
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
