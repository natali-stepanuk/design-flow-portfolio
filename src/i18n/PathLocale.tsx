"use client";

import { useEffect, useSyncExternalStore, type ReactNode } from "react";
import type { Locale } from "./index";
import { LocaleProvider } from "./LocaleProvider";

/*
  Мова глобальної 404. Вона одна на весь сайт і статична, тому мову видно лише з адреси в браузері:
  під `/en` шапка й футер стають англійськими одразу після гідратації (серверна розмітка — українська).
*/
const subscribe = () => () => {};
const usePathLocale = () =>
  useSyncExternalStore<Locale>(
    subscribe,
    () => (/^\/en(\/|$)/.test(window.location.pathname) ? "en" : "uk"),
    () => "uk",
  );

export function PathLocaleProvider({ children }: { locale?: Locale; children: ReactNode }) {
  const locale = usePathLocale();
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);
  return <LocaleProvider locale={locale}>{children}</LocaleProvider>;
}

export function PathLocaleSwitch({ uk, en }: { uk: ReactNode; en: ReactNode }) {
  return usePathLocale() === "en" ? en : uk;
}
