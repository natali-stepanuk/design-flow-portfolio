"use client";

import { usePathname } from "next/navigation";
import { useEffect, ViewTransition } from "react";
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
/*
  Після звичайної навігації (<a>) браузер ще веде міждокументний перехід (@view-transition), а React на новій сторінці
  одразу запускає свій `startViewTransition` і не обробляє відхилення `ready`. Браузер скасовує один із двох переходів
  і відхиляє проміс: у консолі «InvalidStateError: Transition was aborted … Page already revealed» або
  «AbortError: Transition was skipped». Навігація не страждає (сторінка відкривається, лише без crossfade), тому
  ці конкретні відхилення гасимо, щоб вони не потрапляли в консоль як необроблені помилки.
*/
function ignoreSkippedTransition(event: PromiseRejectionEvent) {
  const reason = event.reason as { name?: string; message?: string } | undefined;
  if (
    (reason?.name === "InvalidStateError" || reason?.name === "AbortError") &&
    /^Transition was (aborted|skipped)/.test(reason.message ?? "")
  ) {
    event.preventDefault();
  }
}

export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  useEffect(() => {
    window.addEventListener("unhandledrejection", ignoreSkippedTransition);
    return () => window.removeEventListener("unhandledrejection", ignoreSkippedTransition);
  }, []);
  return (
    <ViewTransition key={pathname} enter="page-fade" exit="page-fade" default="none">
      {children}
    </ViewTransition>
  );
}
