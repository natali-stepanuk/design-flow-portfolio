# Контент кейсів: Keystatic

Кейси портфоліо редагуються в адмінці Keystatic. Зараз вона працює лише локально (`storage: local`): зберігає файли прямо в проєкт, далі їх треба закомітити. Конфігурація: `keystatic.config.ts` у корені.

**Стан (2026-12-13):** є адмінка й колекція `Work`. Кейсів, сторінки `/work`, шаблону кейсу, GitHub-режиму й Preview ще немає. Кейси авторка створює сама через адмінку.

## Як відкрити

`npm run dev` → http://localhost:3000/keystatic. У production-збірці `/keystatic` і `/api/keystatic` віддають 404, бо локальний режим не має входу.

## Колекція Work

Текст кейсу: `src/content/work/<slug>/index.mdoc`. Зображення: `public/images/work/<slug>/`.

| Поле | Підпис в адмінці | Правило |
|---|---|---|
| `title` | Title, Slug | обов'язкові; slug: малі латинські літери, цифри, дефіси |
| `order` | Order | обов'язкове ціле число від 1, без повторів між кейсами |
| `draft` | Draft | за замовчуванням вимкнено |
| `role` | Role | обов'язкове |
| `year` | Year | обов'язкове, 2000–2100 |
| `tags` | Tags | від 1 до 3 |
| `summary` | Summary | 1–2 речення, до 300 знаків |
| `cover`, `coverAlt` | Cover image, Cover alt text | WebP і опис, обов'язкові |
| `content` | Case text | `fields.markdoc`; зображення лише WebP з Alt text |
| `ogImage` | OG image | JPG або PNG, рівно 1200×630 |
| `projectType`, `behanceUrl`, `liveUrl` | Project type, Behance URL, Live site URL | необов'язкові |

Поле `draft` поки ніщо не читає: сторінок кейсів ще немає. Репозиторій публічний, тому закомічену чернетку видно на GitHub.

Файли в `public/images/work/` називаються за полем (`cover.webp`, `ogImage.jpg`) або, для зображень у тексті, як завантажений файл. Не додавайте в текст інше зображення з назвою `cover.webp`: воно замінить обкладинку.

## Перевірка

`npm run check:content` (`scripts/check-content.mjs`), також перший крок `npm run build`. Повторює правила адмінки й ловить те, чого вона не бачить: однаковий `order` у двох кейсів, не-WebP чи відсутній Alt text у тексті, відсутні файли. Числа й шаблони правил: `src/keystatic/rules.mjs`.
