import { en } from "./en";
import { uk, type Dictionary } from "./uk";

export type { Dictionary };
export type Locale = "uk" | "en";

const dictionaries: Record<Locale, Dictionary> = { uk, en };

export const getDictionary = (locale: Locale) => dictionaries[locale];

export const isLocale = (value: unknown): value is Locale => value === "uk" || value === "en";

/**
 * Адреса сторінки потрібною мовою: українська без префікса, англійська під `/en`.
 * Приймає внутрішні адреси від кореня (`/`, `/work`, `/#services`); інші повертає як є.
 */
export function localePath(locale: Locale, href: string) {
  if (locale === "uk" || !href.startsWith("/")) return href;
  if (href === "/") return "/en";
  if (href.startsWith("/#")) return `/en${href.slice(1)}`;
  return `/en${href}`;
}

/** Українська адреса сторінки за будь-якою мовною (`/en/about` → `/about`). */
export function stripLocale(pathname: string) {
  return pathname.replace(/^\/en(?=\/|$)/, "") || "/";
}

/** Підставляє значення замість `{ключ}`. */
export function fill(template: string, values: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (match, key) => String(values[key] ?? match));
}
