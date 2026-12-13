/*
  Правила колекції Work. Одне джерело для адмінки (keystatic.config.ts)
  і перевірки контенту під час збірки (scripts/check-content.mjs).
*/
export const SLUG_PATTERN = /^[a-z0-9]+(-[a-z0-9]+)*$/;

// Одне або два речення, кожне закінчується крапкою, знаком оклику, питання чи трикрапкою.
export const SUMMARY_PATTERN =
  /^\s*(?:(?:[^.!?…]|[.!?…](?![\s.!?…]|$))+[.!?…]+)(?:\s+(?:[^.!?…]|[.!?…](?![\s.!?…]|$))+[.!?…]+)?\s*$/;

export const SUMMARY_MAX = 300;
export const TAGS_MIN = 1;
export const TAGS_MAX = 3;
export const OG_WIDTH = 1200;
export const OG_HEIGHT = 630;
