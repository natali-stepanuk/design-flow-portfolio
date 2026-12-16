/*
  Перевірка кейсів Work (src/content/work/<slug>/index.mdoc) перед збіркою.
  Дублює правила адмінки й додає ті, яких вона не бачить: унікальний order,
  формат і alt зображень у тексті, наявність файлів. Кейсів немає — перевірка проходить.
  Запуск: npm run check:content
*/
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import Markdoc from "@markdoc/markdoc";
import yaml from "js-yaml";
import { imageSize } from "../src/keystatic/imageSize.mjs";
import {
  OG_HEIGHT,
  OG_WIDTH,
  SLUG_PATTERN,
  SUMMARY_MAX,
  SUMMARY_PATTERN,
  TAGS_MAX,
  TAGS_MIN,
} from "../src/keystatic/rules.mjs";

const root = process.cwd();
const contentDir = path.join(root, "src/content/work");
const errors = [];
const orders = new Map();

const slugs = existsSync(contentDir)
  ? readdirSync(contentDir, { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((entry) => entry.name)
  : [];

for (const slug of slugs) {
  const fail = (message) => errors.push(`${slug}: ${message}`);
  const file = path.join(contentDir, slug, "index.mdoc");
  if (!existsSync(file)) {
    fail("немає index.mdoc");
    continue;
  }
  if (!SLUG_PATTERN.test(slug)) fail("slug: лише малі латинські літери, цифри й дефіси");

  const source = readFileSync(file, "utf8");
  const document = Markdoc.parse(source);
  const data = yaml.load(document.attributes.frontmatter ?? "") ?? {};

  for (const key of ["title", "role", "coverAlt"]) {
    if (!data[key]) fail(`порожнє поле ${key}`);
  }
  if (!Number.isInteger(data.year)) fail("year: ціле число");
  if (!Number.isInteger(data.order)) {
    fail("order: обов'язкове ціле число");
  } else if (orders.has(data.order)) {
    fail(`order ${data.order} уже має кейс ${orders.get(data.order)}`);
  } else {
    orders.set(data.order, slug);
  }

  const tags = Array.isArray(data.tags) ? data.tags : [];
  if (tags.length < TAGS_MIN || tags.length > TAGS_MAX) fail("tags: від 1 до 3");

  const summary = String(data.summary ?? "").trim();
  if (summary.length > SUMMARY_MAX || !SUMMARY_PATTERN.test(summary)) {
    fail("summary: 1–2 речення, до 300 знаків");
  }

  checkImage(data.cover, ["webp"], "cover");
  const og = checkImage(data.ogImage, ["jpg", "jpeg", "png"], "ogImage");
  if (og) {
    const size = imageSize(readFileSync(og));
    if (size?.width !== OG_WIDTH || size?.height !== OG_HEIGHT) fail("ogImage: потрібно 1200×630");
  }

  for (const node of document.walk()) {
    if (node.type !== "image") continue;
    checkImage(node.attributes.src, ["webp"], "зображення в тексті");
    if (!node.attributes.alt?.trim()) fail(`зображення ${node.attributes.src}: немає Alt text`);
  }

  // Англійський переклад необов'язковий: неповний лише не показується на /en, збірку не зупиняє.
  const enFile = path.join(contentDir, slug, "contentEn.mdoc");
  const enText = existsSync(enFile) ? readFileSync(enFile, "utf8") : "";
  const en = {
    titleEn: data.titleEn,
    summaryEn: data.summaryEn,
    coverAltEn: data.coverAltEn,
    ...(data.projectType ? { projectTypeEn: data.projectTypeEn } : {}),
    contentEn: enText.trim(),
  };
  const missing = Object.keys(en).filter((key) => !en[key]);
  if (missing.length > 0 && missing.length < Object.keys(en).length) {
    console.warn(`${slug}: англійський переклад неповний, немає ${missing.join(", ")}`);
  }
  for (const node of Markdoc.parse(enText).walk()) {
    if (node.type !== "image") continue;
    checkImage(node.attributes.src, ["webp"], "зображення в англійському тексті");
    if (!node.attributes.alt?.trim()) fail(`зображення ${node.attributes.src}: немає англійського Alt text`);
  }

  function checkImage(url, extensions, field) {
    if (!url) {
      fail(`${field}: немає файлу`);
      return null;
    }
    const extension = path.extname(url).slice(1);
    if (!extensions.includes(extension)) fail(`${field}: потрібен формат ${extensions.join("/")}`);
    const target = path.join(root, "public", decodeURIComponent(url));
    if (!url.startsWith(`/images/work/${slug}/`) || !existsSync(target)) {
      fail(`${field}: файл ${url} не знайдено в public/images/work/${slug}/`);
      return null;
    }
    return target;
  }
}

if (errors.length > 0) {
  console.error(`Помилки в кейсах:\n- ${errors.join("\n- ")}`);
  process.exit(1);
}
console.log(`Кейси перевірено: ${slugs.length}.`);
