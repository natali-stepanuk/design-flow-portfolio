"use client";

import { usePathname } from "next/navigation";
import { ViewTransition } from "react";
import type { ReactNode } from "react";

/**
 * Плавний перехід між сторінками сайту: делікатний crossfade 200 мс (React `ViewTransition` +
 * View Transitions API, у Next.js 16 без налаштувань; стабільно в React 19.3).
 * Обгортає лише вміст сторінки: шапка й футер лишаються на місці. Ключ — адреса сторінки,
 * тому React показує старий вміст як `exit`, новий як `enter` (клас `page-fade`).
 * Правила анімації: `globals.css`, блок «Перехід між сторінками». Без підтримки браузером
 * (або при prefers-reduced-motion) перехід просто миттєвий, як звичайна навігація.
 * Підключено лише в `SiteShell`: адмінка Keystatic має власний layout і переходів не має.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  return (
    <ViewTransition key={pathname} enter="page-fade" exit="page-fade" default="none">
      {children}
    </ViewTransition>
  );
}
