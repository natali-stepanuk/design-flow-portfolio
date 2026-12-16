"use client";

import { createContext, useContext, type ReactNode } from "react";
import { getDictionary, type Locale } from "./index";

/* Мова для клієнтських компонентів. Без провайдера (Storybook) — українська. */
const LocaleContext = createContext<Locale>("uk");

export function LocaleProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>;
}

export const useLocale = () => useContext(LocaleContext);

export const useDictionary = () => getDictionary(useContext(LocaleContext));
