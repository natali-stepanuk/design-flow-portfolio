# Контент кейсів: Keystatic

Кейси портфоліо редагуються в адмінці Keystatic у режимі GitHub (`storage: github`): вхід через GitHub App, а **Save** створює коміт у репозиторії `natali-stepanuk/design-flow-portfolio`. Конфігурація: `keystatic.config.ts` у корені.

**Стан (2026-12-13):** є адмінка, колекція `Work` і три кейси. Сторінка `/work` показує опубліковані кейси; кожен із них має сторінку `/work/<slug>`. Preview ще немає. Кейси авторка створює сама через адмінку.

| Slug | Кейс | Order | Draft |
|---|---|---|---|
| `alerio` | Alerio — редизайн мобільного застосунку | 1 | вимкнено |
| `real-estate` | MY HOME — Real Estate Platform | 2 | вимкнено |
| `prestige-time` | Prestige Time | 3 | увімкнено (чернетка) |

Статус `draft` також керує кнопкою «Переглянути повний кейс» у презентаціях папок на головній: для чернетки її немає, після публікації вона з’являється з наступним деплоєм (`docs/homepage.md`, 2а).

## Як відкрити

- Production: https://design-flow-portfolio-two.vercel.app/keystatic
- Локально: `npm run dev` → http://127.0.0.1:3000/keystatic (не `localhost`: вхід через GitHub повертає на `127.0.0.1`).

Коміт у `main` публікує сайт, тому збереження в гілці `main` одразу йде в production. Після редагування в адмінці локально виконайте `git pull`.

## GitHub App і змінні середовища

GitHub App створюється один раз із локальної адмінки (майстер на `/keystatic/setup`; у полі **Deployed App URL** — production-адреса, щоб додався її Redirect URI). Доступ застосунку: лише репозиторій портфоліо. Майстер записує ключі в `.env` (у git не потрапляє).

| Змінна | Vercel |
|---|---|
| `KEYSTATIC_GITHUB_CLIENT_ID` | Secret |
| `KEYSTATIC_GITHUB_CLIENT_SECRET` | Secret |
| `KEYSTATIC_SECRET` | Secret |
| `NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG` | звичайна: значення й так потрапляє в код сторінки |

Після зміни змінних на Vercel потрібен новий деплой. Без ключів `/api/keystatic` віддає 404.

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

Кейси з увімкненим `draft` на `/work` не показуються, а їхні адреси віддають 404 (`src/keystatic/reader.ts`, `next.config.ts`; у `npm run dev` те саме робить сама сторінка). Репозиторій публічний, тому закомічену чернетку видно на GitHub, а її зображення з `public/` після деплою відкриваються за прямим посиланням.

Файли в `public/images/work/` називаються за полем (`cover.webp`, `ogImage.jpg`) або, для зображень у тексті, як завантажений файл. Не додавайте в текст інше зображення з назвою `cover.webp`: воно замінить обкладинку.

## Alt-описи зображень у тексті кейсу

Кнопка **Image**, вставка й перетягування додають зображення з порожнім Alt і не відкривають вікно опису. Поле Alt text обов’язкове лише в цьому вікні: **Save** самого кейсу порожній Alt не перевіряє, тож запис збережеться без нього.

Для кожного зображення:

1. Вставте зображення в Case text.
2. Клікніть на нього й натисніть значок олівця.
3. Заповніть **Alt text** і натисніть **Save** у вікні **Image details**.
4. Натисніть **Save** угорі кейсу.
5. Перевірте: `npm run check:content`.

У файлі опис стоїть у квадратних дужках: `![Опис](/images/work/<slug>/name.webp)`. Порожні дужки `![]` означають, що опису немає: збірка зупиниться й назве файл.

Якщо файли кейсів змінювалися поза адмінкою, перезавантажте вкладку перед редагуванням, щоб стара версія не перезаписала зміни. Автопереклад браузера для `localhost` краще вимкнути: він уже спричиняв Hydration Error в адмінці.

## SEO і Open Graph

Метадані сторінок сайту будує `pageMetadata` (`src/app/seo.ts`): title, description, canonical, Open Graph і Twitter card. Там же production-адреса для `metadataBase`; після зміни домену оновіть її.

| Сторінка | title і description | OG-картинка |
|---|---|---|
| `/`, `/about`, `/contact`, `/work` | задані у файлі `page.tsx` сторінки (тексти погоджено 2026-12-13) | `src/assets/og-default.jpg`, 1200×630 |
| `/work/<slug>` | `Title — Наталія Рашевська` і `Summary` кейсу | `OG image` кейсу |

`og-default.jpg` — знімок першого екрана головної: після зміни Hero чи меню його варто перезняти.

## Перевірка

`npm run check:content` (`scripts/check-content.mjs`), також перший крок `npm run build`. Повторює правила адмінки й ловить те, чого вона не бачить: однаковий `order` у двох кейсів, не-WebP чи відсутній Alt text у тексті, відсутні файли. Числа й шаблони правил: `src/keystatic/rules.mjs`.
