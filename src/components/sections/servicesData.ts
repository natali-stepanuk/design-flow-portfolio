import { getDictionary, type Locale } from "@/i18n";
import type { ServiceIconName } from "../ServiceCard/serviceIcons";

/* Тексти секції «Послуги» (docs/homepage.md, розділ 3). */

export type Service = { title: string; text: string; icon: ServiceIconName };

const icons: ServiceIconName[] = ["landing", "site", "mobile", "redesign", "social", "slides"];
const keys = ["landing", "site", "mobile", "redesign", "social", "slides"] as const;

/** Картки послуг потрібною мовою; тексти — у словниках `src/i18n`. */
export const getServices = (locale: Locale): Service[] =>
  keys.map((key, index) => ({ icon: icons[index], ...getDictionary(locale).home.services.items[key] }));

export const SERVICES_TITLE = getDictionary("uk").home.services.title;
export const SERVICES_LEAD = getDictionary("uk").home.services.lead;
export const SERVICES_CTA_TEXT = getDictionary("uk").home.services.cta;
export const services = getServices("uk");
