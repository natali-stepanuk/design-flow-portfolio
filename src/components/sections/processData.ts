import { getDictionary } from "@/i18n";
/* Тексти секції «Процес роботи» (docs/homepage.md, розділ 4): затверджені, не змінювати без погодження. */

export interface ProcessStep {
  title: string;
  text: string;
}

const process = getDictionary("uk").home.process;

/* Українські значення для Storybook; сторінки беруть тексти зі словників `src/i18n`. */
export const PROCESS_TITLE = process.title;
export const PROCESS_LEAD = process.lead;
export const processSteps: ProcessStep[] = process.steps;
