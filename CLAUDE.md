@AGENTS.md

# Design Flow Portfolio

## Проєкт і стек

Портфоліо UX/UI-дизайнера Design Flow і його дизайн-система.

- Next.js 16 (App Router), React 19, TypeScript
- Tailwind CSS 4: токени в блоці `@theme` у `src/app/globals.css`, значення й джерела в `docs/tokens.md`
- GSAP + `@gsap/react` (підключення `src/lib/gsap.ts`, правила в розділі «GSAP»)
- Storybook 10 (`@storybook/nextjs-vite`, addons `docs` і `a11y`), конфіг у `.storybook/`
- Команди: `npm run dev`, `npm run build`, `npm run lint`, `npm run check:content`, `npm run storybook` (порт 6006), `npm run build-storybook`

## Структура app і адмінка (Keystatic)

- Два root layout, спільного `app/layout.tsx` немає: сайт `src/app/(site)/` (`/`, `/work`, `/about`, `/contact`; розмітка в `src/app/SiteShell.tsx`) і адмінка `src/app/(keystatic)/` (`/keystatic`, без шапки, футера й `globals.css`). Нові сторінки сайту додавати лише в `(site)`.
- 404: `src/app/global-not-found.tsx` (`experimental.globalNotFound`), повторює стандартну 404 Next.js у `SiteShell`; її кольори не є кольорами дизайн-системи.
- Адмінка: `keystatic.config.ts`, режим GitHub (репозиторій `natali-stepanuk/design-flow-portfolio`), колекція `Work`; локально й у production, вхід через GitHub App. Збереження в адмінці — це коміт у GitHub (у `main` публікує сайт). Ключі `KEYSTATIC_*`: локально `.env`, на Vercel змінні середовища. Поля, правила, шляхи, налаштування: `docs/content.md`.
- Сторінка `/work`: `sections/WorkList.tsx`, дані `src/keystatic/reader.ts` (лише опубліковані, за `order`).
- Сторінка кейсу `/work/[slug]` (дизайн погоджено 2026-12-13): `sections/CaseStudy.tsx`, `CaseContent.tsx` (Markdoc), `OtherWorks.tsx`. Чернетки й невідомі адреси віддають 404 завдяки `rewrites` у `next.config.ts`; Preview чернеток (`/preview/start`, `src/keystatic/preview.ts`, плашка `sections/PreviewBanner.tsx`) обходить це правило за cookie Draft Mode й показує чернетку лише тому, хто має право запису в репозиторій (`docs/content.md`).
- SEO: `src/app/seo.ts` (`pageMetadata`, production-адреса для `metadataBase`, загальна OG-картинка `src/assets/og-default.jpg`). Кожна сторінка `(site)` задає метадані через `pageMetadata`; у кейсу — `title`, `summary` і `ogImage` з Keystatic.
- Кейси авторка створює власноруч через адмінку: не імпортувати й не створювати записи за неї.
- Правила контенту: `src/keystatic/rules.mjs`; перевірка `npm run check:content` входить у `npm run build`. Змінюючи поле, оновлювати конфіг, перевірку й `docs/content.md` разом.

## Дві мови: українська (основна) та англійська `/en` (2026-12-16)

- Українські адреси без префікса, англійські під `/en`. Root layout-и `src/app/(site)/` (uk) і `src/app/(en)/` (en); спільні тіла сторінок і метадані в `src/app/views/`, файли `page.tsx` лише передають `locale`. Нову сторінку додавати в обидві групи.
- Тексти інтерфейсу: `src/i18n/uk.ts` і `en.ts` (тип не дає пропустити ключ). Нових текстів у компонентах напряму не писати. Серверні секції приймають `locale`, клієнтські беруть його з `useDictionary()` / `useLocale()` (без провайдера — українська). Внутрішні посилання — через `localePath(locale, href)`.
- Кейси: поля `titleEn`, `summaryEn`, `coverAltEn`, `projectTypeEn`, `contentEn` у тій самій колекції; без повного перекладу кейсу на `/en` немає (`src/keystatic/localize.ts`, `docs/content.md`). Зображення спільні.
- Перемикач мови: `LanguageSwitcher` (`docs/design-system.md`, розділ 5). Адмінка, Storybook, плашка Preview і лист із заявкою лишаються українськими. 404 одна: під `/en` шапка й футер англійські (`src/i18n/PathLocale.tsx`, після гідратації). Із кейсу без перекладу перемикач веде на список робіт, із 404 — на головну іншою мовою.
- Архітектура: `docs/i18n-architecture.md`; затверджені англійські тексти: `docs/portfolio-english-final.md`.

## Робота з Git

- Уся робота ведеться в гілці `main`.
- Нових гілок не створюй, поки я прямо не попрошу.
- Пуш у `main` публікує сайт, тому перед пушем питай мене.

## Дизайн-система Warm Pearl Glass: обов'язкові правила

Актуальне зведення затвердженої системи: `docs/design-system.md` (джерело істини: фактична реалізація, перелік непогодженого в розділі 14). Огляд у Storybook: `Foundations/Design System`, `Foundations/Warm Pearl Glass`, `Foundations/Tokens`.

1. Перед створенням або редагуванням будь-якої секції використовувати актуальну дизайн-систему Warm Pearl Glass: прочитати `docs/design-system.md` і подивитися Storybook.
2. Повторно використовувати наявні токени та компоненти.
3. Не створювати довільних кольорів, градієнтів, тіней, графічних елементів чи стилів.
4. Нові компоненти, яких немає в системі, спочатку погоджувати з авторкою; після затвердження додавати до дизайн-системи (токени, історія Storybook, `docs/design-system.md`, цей файл).
5. Геометричні елементи (`FloatingShapes`, фон першого екрана) використовувати композиційно: навколо змістового центру, у порожніх полях, різного розміру й характеру, а не механічно розставляти по кутах секцій (`docs/design-system.md`, розділ 8).
6. Правило, яке ще не погоджено, не застосовувати: воно позначене в `docs/design-system.md`, розділ 14. Змінюючи систему, оновлювати `globals.css`, `docs/tokens.md`, `docs/design-system.md`, Storybook і цей файл разом.

## Кольори

Стандартна палітра Tailwind скинута (`--color-*: initial`), працюють лише ці токени
(класи `bg-*`, `text-*`, `border-*`, `outline-*`):

- `canvas` — фон сторінки (`bg-canvas`)
- `surface` — поверхня великих блоків, фон вимкнених кнопок; не для портрета
- `line` — лише декоративні розділювачі й межа вимкненого, не рамки елементів
- `accent` — кораловий: заливка кнопок, декор; не для тексту (`bg-accent`)
- `accent-text` — акцентний текст, рамка primary-кнопки
- `ink` — Chocolate #30221E: H1–H3, навігація, кнопки, підписи полів (`text-ink`)
- `ink-muted` — Chestnut #753C30: основний текст, описи, підказки (`text-ink-muted`)
- `on-accent` — текст на заливці `accent`
- `danger` — текст помилки й межа поля в стані помилки
- `border-interactive` — рамки інтерактивних елементів і полів
- `focus-ring` — контур фокуса (`outline-focus-ring`)
- `card-1`, `card-2`, `card-3` — кольори папок проєктів (попередні)
- `card-inner-1`, `card-inner-2`, `card-inner-3` — підкладки всередині карток (попередні)

## Типографіка

- Шрифт (`src/app/fonts.ts`, `next/font`): Golos Text на всьому сайті; `font-body`, `font-heading` і `font-pearl` вказують на нього. Inter і Manrope прибрано.
- Розміри (`--text-*`, разом із висотою рядка, трекінгом і жирністю; стандартні скинуті):
  `text-logo-caption` (13/16, 500; від 768 `md:text-logo-caption-md` 14/20, 500; колір Chestnut `text-brand-chestnut`), `text-h1` (28/34, 375), `text-h1-md` (32/38, 768),
  `text-h1-lg` (36/43, 1024), `text-h1-xl` (40/48, від 1280), `text-greeting` (20/28), `text-lead` (18/28),
  `text-menu` (16/24), `text-button` (16/24), `text-card-title` (18/28), `text-card-caption` (14/20).
- H1 адаптивний: `font-heading text-h1 md:text-h1-md lg:text-h1-lg xl:text-h1-xl`.
- H2 адаптивний: `font-heading text-h2 md:text-h2-md lg:text-h2-lg xl:text-h2-xl` (24/29, 28/34, 30/36, 32/38; 600).
- H3: `font-heading text-h3 lg:text-h3-lg` (20/24, від 1024 24/29; 600).

## Відступи, радіуси й пропорції

- Відступи окремо не оголошені: кроки 8, 12, 16, 24, 32 px — числа 2, 3, 4, 6, 8 (`p-4`, `gap-2`, `px-6`).
- Радіуси (стандартні скинуті): `rounded-control` (8 px, кнопки й поля), `rounded-card` (12 px, картки), `rounded-card-lg` (24 px, лише `ServiceCard`), `rounded-pill` (пілюля навігації).
- Пропорції: `aspect-cover` (2/1, обкладинка), `aspect-portrait` (4/5, лише орієнтир для портрета).
  Стандартні `aspect-*` лишаються.
- Лише на рівні сторінки: `max-w-page` (1280 px, макс. ширина контенту без бічних відступів) і відстані
  між секціями `section` (48), `section-md` (64), `section-lg` (80), `section-xl` (96 px):
  `gap-section md:gap-section-md lg:gap-section-lg xl:gap-section-xl`.
- Лише для секції «Контакти»: `max-w-contact` (560 px, блок нижче `lg`), `max-w-form` (640 px, форма від `xl`),
  відстань між колонками `gap-columns` (40) і `gap-columns-xl` (64 px); вони діють і в Hero.
- Лише для сторінки «Про мене» (`docs/about.md`): `max-w-text` (640 px, лише `ContactIntro` на `/contact` (`docs/contact.md`); фото творчих робіт на всю ширину секції),
  `w-photo-sm` (240), `md:w-photo` (260), `lg:w-photo-lg` (280), `xl:w-photo-xl` (340 px) для фото знайомства (3:4) і `max-w-work` (280 px) для фото творчих робіт. Колонки знайомства беруть `gap-columns` і `gap-columns-xl`, як Hero.
- Лише для Hero: `lg:gap-subtitle-lg` (20 px, між H1 і підзаголовком на 1024).
- Лише для `Portrait`: `max-w-portrait` (480 px; на 1024 `lg:max-w-portrait-lg`, 440 px), `--portrait-fade-from` (65%).
- Портрет на першому екрані без картки (без підкладки, рамки, тіні, заокруглення), прямо на `canvas`; фото не обрізати.

## Сторінка «Контакти» (`/contact`): теплий «паперовий» шар

- Додаткові токени `envelope-*` (`cream`, `champagne`, `powder`, `terracotta`, `shade`, `folder-dark`, `highlight`), `bg-contact-panel`, `bg-contact-form`, `bg-letter-paper`, `shadow-contact-panel`, `shadow-contact-form`, `shadow-letter`, `shadow-envelope`, `shadow-stamp*`, `max-w-envelope`, `aspect-envelope` і змінні `--envelope-*`, `--letter-*`, `--stamp-*` (тривалості) описані в `docs/tokens.md`, розділи 8–9. Використовувати лише на `/contact` і в Storybook, доки авторка не погодить перенесення на інші сторінки.
- Компоненти: `CopyButton`, `Envelope` (+ `EnvelopeTools`, `SoundToggle`, `stampGhost.ts`, `paperSound.ts`), `StampPicker`; секції `ContactHero`, `ContactEnvelope`, `ContactFormSection`. Усі, крім секцій, мають історії.
- Марки: лише чотири `src/assets/stamps/*.webp`; оригінали PNG з `images/` у репозиторій не входять (не додавати, не комітити).
- Універсальні рішення (плашки, перламутр, тіні, анімація, звук, жести, доступність, 3D), які можна повторно застосувати на головній і «Про мене»: `docs/design-decisions.md`. Дизайн цих сторінок поки не змінено.
- Не використовувати `filter: drop-shadow` усередині 3D-сцен; тіні лише `box-shadow`.

## Warm Pearl Glass (погоджено 2026-12-04; застосовано на шапці, головній і шрифті сайту)

- Технічну реалізацію палітри, градієнтів і компонентів погоджено попередньо; остаточне візуальне погодження разом із типографікою. Новий напрям у кінці `src/app/globals.css` і в `docs/tokens.md`, розділ 10. Storybook: `Foundations/Design System`, `Foundations/Warm Pearl Glass`, `Components/GlassButton`, `PearlPanel`, `GlassCard`, `SectionTransition`.
- Палітра (токени `brand-*`, HEX не змінювати): Milk `#FFFAF3`, Cream `#F5F1EC`, Champagne `#E7C9AE`, Powder `#DFA58E`, Terracotta `#E57D58`, Clay `#AD5B42`, Chestnut `#753C30`, Chocolate `#30221E`. Cream = `canvas`, Terracotta = `accent`; `envelope-*` і інші наявні токени не замінювати без погодження.
- Градієнти 135°: `bg-pearl-light`, `bg-rose-champagne`, `bg-terracotta-glass`, `bg-deep-luxury`. Прозорість, відблиски, тіні: `glass-*`, `shadow-glass-*`, `shadow-pearl-panel`.
- Типографіка: Golos Text (`font-pearl`, змінна `--font-golos`), розміри тексту — єдиний набір `text-*` (колишні `text-pearl-*` об'єднано 2026-12-06); підключено в `src/app/SiteShell.tsx`. H1 700, H2/H3 600, текст 400, навігація 500, кнопки 600 (`docs/tokens.md`, 10.6).
- Лише через токени; нових декоративних відтінків не додавати; функціональні `danger`, `success`, `focus-ring` лишаються.
- Текст лише на поверхнях із контрастом ≥4,5:1 (таблиця в розділі 10.4): на Terracotta Glass тільки із `glass-scrim`; на Rose Champagne текст лише на внутрішній плашці.
- `GlassButton` (pearl, pill) використано в `Hero`, у модальній презентації папок і як кнопку відправлення `ContactForm` (для `href` є `target`, `rel`); `PearlPanel`, `GlassCard`, `SectionTransition` на сторінках поки не використовувати. `Button` не замінювати (форми, `/contact`).
- Перший екран головної (`src/components/sections/Hero.tsx`) відповідає `Prototypes/Warm Pearl Hero` у Storybook: фон B (нерухома арка, круг, малий круг, закруглений квадрат з незалежним парінням `glass-float`), скляна кнопка, акцентні слова H1 кольору Clay (`text-brand-clay`; в прототипі був градієнт Deep Luxury, у реалізації Clay; `docs/design-decisions.md`, розділ 10). Плашок з послугами немає.
- Панель «Відкрита до нових проєктів» на `/about` (`AboutCollaboration`, погоджено 2026-12-05): перламутрова панель `bg-pearl-light` із кромкою `glass-edge` (без темного контуру), `shadow-pearl-panel` і повільним переливом `.pearl-sheen-layer` / `.pearl-sheen-a` (24 с) / `.pearl-sheen-b` (32 с) на keyframes навігації; без геометрії; `prefers-reduced-motion` зупиняє рух (`docs/design-system.md`, 8.3; Storybook `Prototypes/About Collaboration Variants`).
- Інтерактивні папки: історія й план відновлення в `docs/design-decisions.md`, розділ 9; поки нічого не відновлено.

## InfoTag, іконки, логотипи, секції /about (погоджено 2026-12-05; `docs/design-system.md`, 7.1 і 8.4)

- `InfoTag` (`src/components/InfoTag/`, історія `Components/InfoTag`): єдиний інформаційний тег-пілюля «іконка + підпис» (`rounded-pill`, h 36, `px-3`, іконка 16 px, 14/20, `glass-fill` + рамка `brand-champagne`). Статичний: без hover/focus/active, не посилання й не кнопка, плоский (без градієнта, тіні, відблиску), щоб відрізнятися від `GlassButton`. Теги лише в `<ul className="flex flex-wrap gap-2">`. Використано в «Новий напрям» і «Навчання».
- Іконки й логотипи: `src/components/InfoTag/infoIcons.tsx`. Лінійні іконки 24 viewBox, штрих 1,75, `currentColor`, Chestnut; логотипи Figma, Photoshop (для Photoshop Elements), Canva, Claude Code монохромні (`currentColor`, Simple Icons CC0, без брендових кольорів). Розміри: тег 16, позначка картки 20 у колі 40, плитка інструмента 32 у 56. Нові іконки додавати лише в цей файл у тому ж стилі.
- Секції `AboutExperience`, `AboutEducation`, `AboutTools` (+ `aboutParts.tsx`) затверджені (8.4); історії `Prototypes/About Text Sections` рендерять самі секції. Візуально не змінювати без погодження: «Навчання» зменшене на 20 % реальними розмірами (не `transform`).

## ContactModal (погоджено 2026-12-05; `docs/design-system.md`, 6.1)

- `src/components/ContactModal/` (історія `Components/ContactModal`): форма заявки в модальному вікні Warm Pearl Glass. Нативний `<dialog>` + `showModal()`, усередині наявний `ContactForm` без змін (не дублювати логіку форми). Закриття хрестиком, Escape, кліком поза вікном; фон не прокручується; фокус повертається на тригер. Тригер: посилання на `/contact` в `children`; без JS воно веде на `/contact`. Затемнення `.glass-dialog::backdrop`. Використано в `AboutCollaboration` і в `Hero`. **Правило: усі кнопки «Обговорити проєкт» відкривають `ContactModal`** (`GlassButton href="/contact"` усередині нього), а не прокручують до `#contacts`; форма внизу головної лишається як є.

## PresentationFolder і «Мої проєкти» (погоджено 2026-12-05; `docs/design-system.md`, 6.2; `docs/homepage.md`, 2а)

- Секція «Мої проєкти» `#projects` на головній одразу після Hero, перед «Послугами»: `src/components/sections/FeaturedProjects.tsx`, дані `projectsData.ts` (порядок: Design Flow, Prestige Time, Real Estate, Alerio; по три слайди зі справжніх макетів з `src/assets/projects/`; папка Design Flow з відтінком `brand-champagne`, сітка 1 / 2×2 / 4 від 1280). Заголовок «Мої проєкти», підзаголовок «Мої роботи — від ідеї до цифрового продукту» та підказка «Відкрийте папку, щоб познайомитися з проєктом ближче» (`docs/homepage.md`, 2а).
- Компонент `src/components/PresentationFolder/` (історії `Components/PresentationFolder`, `Sections/Featured Projects`): інтерактивна папка (оригінал чернетки `14f6310`, перламутровий перелив) і модальна презентація (нативний `<dialog>`, FLIP на Web Animations API, без бібліотек анімації). Behance на папці працює окремо; у вікні `GlassButton` secondary pill pearl.
- У вікні також «Переглянути повний кейс» (погоджено 2026-12-13; `GlassButton` pill pearl → `/work/<slug>`), лише для опублікованих у Keystatic: `FeaturedProjects` читає `getPublishedWorks()`, відповідність задає `caseSlug` у `projectsData.ts`. Вручну кнопку не вмикати.
- Три відтінки папок (#EBC9BB, #D6DED2, #E7D9C3) експериментальні й лежать лише в `PresentationFolder.css`; у `@theme` не додавати без погодження. Вигляд, кольори й анімацію не змінювати без погодження.
- Нові проєкти додавати лише в `projectsData.ts` зі справжніми макетами (нічого не вигадувати).

## ServiceCard і «Послуги» (погоджено 2026-12-05; `docs/design-system.md`, 6.3; `docs/homepage.md`, розділ 3)

- Секція «Послуги» `#services` на головній після «Мої проєкти»: `src/components/sections/Services.tsx`, тексти `servicesData.ts`. Заголовок «Чим можу допомогти вашому бізнесу» і підзаголовок ліворуч, шість карток, під ними заклик «Маєте ідею? Давайте обговоримо її!» і `GlassButton` у `ContactModal` (правило про кнопки «Обговорити проєкт»).
- `src/components/ServiceCard/` (історії `Components/ServiceCard`, `Prototypes/Services Variants`): картка `rounded-card-lg` (**новий токен 24 px, лише для неї**), `bg-glass-fill`, відступи 24, назва 500, опис 400 16/24; об'ємна іконка 96 px на третину над верхньою кромкою (потрібен `gap-y-12` між рядками); сітка 1 / 2×3 / 3×2, `gap-x-6 gap-y-12`.
- Об'ємні іконки послуг лише в `serviceIcons.tsx` (окремо від лінійних `infoIcons.tsx`). Анімацію (паріння, обмін площин іконки при hover, перелив `.pearl-sheen-*`, діагональний відблиск, підсвічування кромок) у `ServiceCard.css`, вигляд і reduced-motion без погодження не змінювати.

## ProcessRoute і «Процес роботи» (погоджено 2026-12-06; плавність літачка 2026-12-08: пружинна інтерполяція ω 4,9, до 1050 px/с (сповільнено на 25 %, погоджено), згладжений кут; `docs/design-system.md`, 6.4; `docs/homepage.md`, розділ 4)

- Секція `#process` на головній після «Послуги»: `src/components/sections/Process.tsx`, тексти `processData.ts`. Заголовок «Як відбувається наша співпраця» і підзаголовок ліворуч, шість етапів на одному маршруті.
- `src/components/ProcessRoute/` (історія `Components/ProcessRoute`): біла пунктирна траєкторія з великими петлями (характер наданого прикладу), літачок летить за прокручуванням в обох напрямках, скляні плашки (`rounded-card-lg`, використано за вказівкою авторки) і маркери, три `FloatingShapes` (збільшені в 1,5 раза, прозорість ≈40 %, трикутник завжди ліворуч) у вільних місцях, що шукаються в браузері для кожної ширини; на десктопі форми з `gloss` (об'єм), висоти плашок вимірюються, висота панелі не збільшується заради розкладки. Вигляд, траєкторію, механіку й reduced-motion без погодження не змінювати.
- SSR: сервер рендерить розмітку з текстами, розкладка з'являється після вимірювання; до того панель прихована (`opacity: 0` при `scripting: enabled`) і має зарезервовану висоту в `ProcessRoute.css`. Не прибирати цей резерв і не читати `window` поза ефектами.
- Маркери не ближче 64 px до краю панелі (обрізання); у flow-режимі перший `li` відступає `first-of-type:mt-16`.

## Секція «Про мене» на головній (погоджено 2026-12-06; `docs/design-system.md`, 8.5; `docs/homepage.md`, розділ 5)

- `#about` після «Процес роботи»: `src/components/sections/About.tsx` (історії `Sections/Home About`). Фото `about-intro.webp` ліворуч (токени `photo-*`), текст і `GlassButton` «Більше про мене» (`/about`, звичайне посилання, не `ContactModal`) праворуч; на 375 фото зверху. Обрамлення: великий скляний трикутник rose за фото (замість арки, 2026-12-06), скляна рамка milk, два кола. Тексти, композицію й анімацію без погодження не змінювати.

## Спільний фон «Про мене» + «Обговорімо ваш проєкт» і панель заявки (погоджено 2026-12-06; `docs/design-system.md`, 8.6)

- `src/components/sections/AboutContacts.tsx` обгортає `About` і `Contacts` на головній (`page.tsx` підключає його замість двох секцій): один шар `FloatingShapes` (великий трикутник rose, коло terracotta, закруглений квадрат powder, менший трикутник milk; `gloss`, різне паріння) позаду обох, лише у вільних полях. Історії `Sections/Home About + Contacts`.
- `Contacts.tsx`: наявний `ContactForm` на перламутровій панелі (`bg-glass-fill`, `rounded-card-lg`, `glass-edge`, `shadow-pearl-panel`, `.pearl-sheen-*`), під нею посилання «Інші способи зв’язку» → `/contact`. Вигляд, положення форм і анімацію без погодження не змінювати; `ContactForm`, `/contact` і модальні вікна не чіпати.

## SiteFooter: спільний футер (погоджено 2026-12-06; `docs/design-system.md`, 6.5; `docs/layout.md`)

- `src/components/SiteFooter/` (історії `Components/Site Footer`): одна світла перламутрова панель (`bg-glass-fill` + `bg-pearl-light` 50 %, `rounded-card-lg`, `glass-edge`, `shadow-pearl-panel`, `.pearl-sheen-*`), три колонки на десктопі, на планшеті ім'я й опис на всю ширину та дві колонки нижче, на мобільному навігація у дві колонки. Круглі скляні іконки `.footer-social` у `SiteFooter.css`. Підключено лише в `src/app/SiteShell.tsx`; `sections/Footer.tsx` прибрано.
- Телефон, email, соцмережі й посилання: єдине джерело `src/components/sections/contactLinks.ts` (його використовують футер і `/contact`); логотипи соцмереж у `infoIcons.tsx`. Іконки соцмереж: компонент `SocialLinks` (`src/components/SiteFooter/SocialLinks.tsx`, `.footer-social`), спільний для футера й контактного блоку `/contact` (погоджено 2026-12-06: телефон `tel:`, пошта з копіюванням, чотири іконки ліворуч від конверта); не дублювати стилі. Вигляд, розкладку, іконки й анімацію без погодження не змінювати; плаваючих форм у футері немає.

## Прототипи й аудит (2026-12-06; `docs/design-system.md`, розділи 14–15)

- `ProjectFolder` (`src/components/ProjectFolder/`, `.project-folder-*` у `globals.css`) — застарілий **локальний архівний прототип**, замінений `PresentationFolder`; не входить до production-репозиторію (не закомічений; рішення авторки 2026-12-06): не використовувати на сайті, не видаляти й не комітити.
- Історії `Prototypes/*` (крім `About Text Sections`, `Contact Channels`, `About Creativity Refined`) — історія пошуку; джерело істини — фактичні компоненти й `docs/design-system.md`.
- Розділів дизайн-системи для SMM і презентацій немає; без погодження не вигадувати.
- Токени розмірів тексту: єдиний набір `text-*` (2026-12-06; `text-pearl-*` прибрано). Нових розмірів не додавати.
- Погоджені винятки (2026-12-06): `filter: drop-shadow` у `.envelope-front-edge` інтерактивного конверта; текстові посилання футера 40 px і ім'я 28 px (WCAG 2.2 AA, 2.5.8) при внутрішньому правилі 44 px (`docs/design-system.md`, 2.3, 12).
- Токени тривалості переливу синхронізовано з фактичними циклами (`--pearl-shimmer-duration*`, `--pearl-sheen-duration-*`).
- Розділи SMM і презентацій — окремий майбутній етап дизайн-системи, поки не створювати.

## Кольори типографіки (погоджено 2026-12-04)

- H1, H2, H3, навігація, кнопки, підписи полів: Chocolate #30221E (`text-ink`, `text-brand-chocolate`; `h1,h2,h3` мають це за замовчуванням).
- Основний текст і описи, підказки: Chestnut #753C30 (`text-brand-chestnut`, `text-ink-muted`; `body` у layout).
- Акцентні слова у великих заголовках: Clay #AD5B42 (`text-brand-clay`) лише коли контраст ≥3:1 (великий текст на canvas/milk); на темніших поверхнях і для не великого тексту Chestnut.
- Чистий чорний (#000, `text-black`) у типографіці не використовувати. `danger`, `success`, `focus-ring` не змінювати. Контраст: `docs/tokens.md`, 10.8.

## FloatingShapes (декоративні форми)

- Затверджені композиції: фон першого екрана головної і «Знайомство» на `/about` (варіант B, багатошарова скляна композиція, `docs/design-system.md`, 8.1; історія `Prototypes/About Intro Variants`) «Творчість» на `/about` (одна перламутрова панель, дві скляні площини −5° і +7°, коло, квадрат і трикутник з парінням `glass-float`, `docs/design-system.md`, 8.2; історія `Prototypes/About Creativity Refined`), «Процес роботи» на головній (три форми в найвільніших місцях панелі, 6.4), «Про мене» на головній (трикутник за фото, 8.5) і спільний фон «Про мене» + «Контакти» (8.6). В інших секціях не використовується, підключати лише за окремим погодженням. Компонент `src/components/FloatingShapes/` (історія `Components/FloatingShapes`): круг, закруглений квадрат, трикутник, арка; `aria-hidden`, `pointer-events: none`, батьківська секція `relative isolate`.
- Не більше 2–3 форм на велику секцію, лише в порожніх полях (не на тексті, полях, кнопках, фото, конверті); на вузькому екрані менше й менші. Після зміни положення перевірити накладання на 375, 768, 1024, 1440. Деталі: `docs/tokens.md`, 10.9.
- Дві панелі `/contact` мають спільне оформлення (`bg-contact-panel`, `bg-contact-form`).

## GSAP (підключено 2026-12-15, ДЗ7; офіційні скіли в `.claude/skills/gsap-*`, копії в `.agents/skills/`; загальні правила руху: скіл `warm-pearl-glass-motion`)

- Пакети `gsap` і `@gsap/react`. Єдина точка підключення: `src/lib/gsap.ts` (реєструє `useGSAP` і `ScrollTrigger` лише в браузері). Імпортувати `gsap`, `ScrollTrigger`, `useGSAP` лише звідси, а не з пакетів напряму; плагіни реєструються один раз і не дублюються.
- GSAP підключати лише в тих клієнтських компонентах (`"use client"`), де анімація справді потрібна. Єдиний виняток — `ScrollFade` (`src/components/ScrollFade/`), підключений у `src/app/(site)/layout.tsx` (публічний сайт; не `SiteShell`, не адмінка Keystatic, не Storybook), бо поява потрібна на всіх сторінках. В інші `layout`, `SiteShell` і спільні модулі GSAP не імпортувати. Серверні компоненти GSAP не викликають.
- У React лише `useGSAP()` (не `useEffect`) з `scope` (ref контейнера); селектори лише в межах scope. Обробники подій, що створюють анімації після монтування, обгортати в `contextSafe`. Очищення робить хук; ручні слухачі прибирати у cleanup.
- Анімувати лише `transform` (`x`, `y`, `scale`, `rotation`) і `opacity`; не анімувати `width`, `height`, `top`, `left`, `box-shadow`, `background-position`, `filter`. Не змішувати читання й запис розмірів у циклі (layout thrashing); `will-change` ставити точково й ненадовго.
- `prefers-reduced-motion`: кожна GSAP-анімація має відповідати правилу, що й CSS (рух вимкнено, кінцевий стан одразу). Використовувати `gsap.matchMedia()` з умовою `(prefers-reduced-motion: no-preference)`; код усередині `matchMedia` очищається автоматично.
- `ScrollTrigger` лише для дозволених ефектів; `ScrollTrigger.refresh()` після зміни розкладки; на сторінках з перемиканням маршрутів не лишати тригерів після розмонтування (це робить `useGSAP`).
- Концепція не змінюється: делікатний рух. Єдиний дозволений ефект появи — `ScrollFade` (розділ нижче, вимога ментора ДЗ7); без зсувів, випливання карток, паралаксу й інших нових ефектів. Не чіпати літачок `ProcessRoute`, папки, конверт, марки й `FloatingShapes` (їхні CSS/rAF-анімації не переписувати на GSAP без окремого погодження авторки). Новий ефект спершу погоджувати, потім додавати в дизайн-систему (`docs/design-system.md`, Storybook).
- Тривалості й easing брати з наявних токенів (`--glass-duration`, `--glass-ease`, `--envelope-*`); нових довільних значень не вигадувати.
- Платні плагіни не потрібні: уся бібліотека з пакета `gsap` безкоштовна; не підключати CDN і окремі копії.

## Поява елементів: ScrollFade (ДЗ7, 2026-12-15; вимога ментора)

- Лише `opacity`, 400 мс (`power1.out`), між елементами 60 мс (`stagger`), без зсуву, масштабу, паралаксу, затримок. Один раз. GSAP + `ScrollTrigger.batch` (`once: true`, `start: "top 92%"`), `useGSAP`, `gsap.matchMedia()` з `(prefers-reduced-motion: no-preference)`. Контролер `src/components/ScrollFade/ScrollFade.tsx` підключено в `(site)/layout.tsx`; початковий стан `intro` у `src/app/fade-in.css` (підключено там само; Keystatic і Storybook ефекту не мають).
- Розмітка: атрибут `data-fade`. `intro` — перший екран: сховано в CSS до гідратації (лише з JS і без reduced motion; запобіжник 3 с), з'являється по черзі. `scroll` — нижче першого екрана: у розмітці видимий, контролер ховає тільки ті, що нижче екрана, і показує при прокручуванні; те, що вже у видимій зоні або вище, не чіпається (немає мерехтіння, LCP не гіршає). Кожен елемент із `data-fade` має `suppressHydrationWarning`: контролер змінює `style` раніше, ніж React гідратує вміст сторінки (інакше помилка гідратації). Пропси `fade` у `WorkCard` і `GlassButton` (з `href`) ставлять атрибут на сам елемент із `backdrop-filter`.
- **Не став `data-fade` на LCP-елемент** (H1, фото, обкладинку першого екрана), на предка скляного елемента та на авторські ефекти (літачок і маршрут, папки, конверт, марки, `FloatingShapes`, `ServiceCard` зі своїм `data-reveal`). Нові місця лише за погодженням.
- Де застосовано: Hero (лід, кнопка); «Мої проєкти», «Послуги», «Процес» (шапки), «Обговорімо» (заголовок); /about: вступний текст, заголовки трьох секцій; /contact: лід і канали зв'язку; /work: лід і картки кейсів; кейс: «Інші роботи». Нові елементи підхоплює MutationObserver, тому навігація й «назад» працюють без додаткового коду.
- Перевірено: після різкого стрибка до низу, навігації next/link, «назад» і «вперед» усі елементи видимі; LCP лишається фото.

## Перехід між сторінками (ДЗ7, 2026-12-15)

- Лише crossfade 200 мс (`opacity`), без зсувів, масштабу й появи елементів. Правила: `src/app/page-transition.css` (підключено в `(site)/layout.tsx`, не в `globals.css`), компонент `src/components/PageTransition/` (React `ViewTransition`, ключ за `pathname`) у `SiteShell` навколо `{children}`. Стабільні можливості (React 19.3, Next 16 без `experimental`).
- Меню, логотип, `Button` і `GlassButton` — звичайні `<a>` (повне завантаження), тому для них працює CSS `@view-transition { navigation: auto }` (Chrome 126+, Safari 18.2+; без підтримки звичайна навігація). Для `next/link` (футер, `WorkCard`) працює `PageTransition`. Шапка й футер однакові на всіх сторінках, тож crossfade їх не рухає.
- `prefers-reduced-motion`: правило `@view-transition` не вмикається, тривалості псевдоелементів 0. Адмінка Keystatic і Storybook переходів не мають (окремий layout, `page-transition.css` там не завантажується). Не називати елементи `view-transition-name` (скляна шапка з `backdrop-filter` у знімку виглядає інакше).

## prefers-reduced-motion (перевірено 2026-12-15, ДЗ7)

- Правило: при `reduce` декоративний рух вимкнено (нескінченні перелив, паріння, спінер статичний), переходи й польоти миттєві, контент видимий одразу (`data-reveal` → `opacity: 1`, без зсуву), уся функціональність лишається (папки, конверт, лист, марки, форми, навігація). Кольорові зміни без руху (hover `color`/`box-shadow` у `footer-social`) дозволені. Звичайний режим не змінювати.
- Нова анімація без охоронця `@media (prefers-reduced-motion: reduce)` (CSS), `motion-reduce:`/`motion-safe:` (Tailwind) або перевірки `matchMedia("(prefers-reduced-motion: reduce)")` (JS: Web Animations, rAF, польоти марок) не приймається. Для `el.animate()` і `requestAnimationFrame` перевіряти `matchMedia` у момент дії.
- Перевірка в браузері без зміни налаштувань ОС: підмінити `window.matchMedia` і переписати `(prefers-reduced-motion: reduce)` на `all` у стилях; тоді `document.getAnimations()` не має нескінченних анімацій (було 53 → 0), а `getComputedStyle(...).transitionDuration` лишається ненульовим лише там, де це свідомо дозволено.

## Швидкодія анімацій (виміряно 2026-12-15, ДЗ7)

- Причина високого TBT: `ProcessRoute` викликав `path.getPointAtLength` ≈ 4490 разів при монтуванні на 412 px (≈0,7 мс кожен, ≈2,8 с, одне довге завдання 3,1 с); у PageSpeed з 4× сповільненням це «Script Evaluation» 15,8 с. Тепер результати кешуються за (шлях, довжина) (`pointAt`), розкладка форм (`pickSpots`) і пошук зупинок мають точне відсіювання; результат ідентичний (перевірено на 412, 800, 1024, 1440), викликів 735, завдання ≈0,6 с. **Не повертати** безкешові виклики `getPointAtLength` у циклах; у польоті (кожен кадр) їх ≈3 на кадр, більше не додавати.
- Некомпозитні анімації (PageSpeed): лише `pearl-flow` на трьох `.pfolder-front` (`background-position`). Перенесення на `transform` змінює конструкцію папки: тільки за погодженням.
- `PauseOffscreenAnimations` (у `SiteShell`) призупиняє нескінченні CSS-анімації, поки їхній нерухомий предок поза екраном (запас 200 px), і відновлює з того ж місця (виграш ≈11–20 % вільного головного потоку). Спостерігати саму анімовану ціль не можна: відблиски й форми виходять за межі обрізання й не повернулися б.
- GSAP для цих анімацій не потрібен: вони на CSS-transform, виграшу немає.

## Ширини курсу

| Ширина | Префікс Tailwind |
|---|---|
| 375 | без префікса |
| 768 | `md:` |
| 1024 | `lg:` |
| 1440 | `xl:` (діє від 1280) |

`sm:` і `2xl:` не використовуються.

## Секції сторінки

- Шапка sticky: обгортка в `src/app/SiteShell.tsx` (`sticky top-0`, без фону з 2026-12-08: контент іде під скляною пілюлею); `Header` виставляє `--header-height`, від нього `scroll-padding-top` у `globals.css`.

- Кожна секція сторінки — окремий компонент у `src/components/sections/` (`<Назва>.tsx`).
- Секції не потребують історій у Storybook.
- Порядок, `id` і вміст секцій — за `docs/homepage.md`.
- Ширину контенту й відстані між секціями задає сторінка (`src/app/(site)/page.tsx`), не самі секції.

## Компоненти

Кожен (крім секцій) у `src/components/<Назва>/`, поруч `<Назва>.stories.tsx` (одна історія з Controls і docs).

- **Lightbox** (погоджено 2026-12-13; зображення кейсу): мініатюра-кнопка, нативний `<dialog>` на весь екран, вміщений вигляд і повний розмір із прокруткою; закриття хрестиком, Escape, натисканням поза зображенням; фокус повертається. Пропси `src`, `alt`, `width`, `height`, `sizes`, `className`, `eager`.
- **Button**: варіанти `primary`, `secondary`; розміри `md`, `lg`; `disabled` + `disabledReason`;
  з `href` стає `<a>` з тим самим виглядом. Стани: default, hover, focus, disabled.
- **FormField**: поле з підписом над ним; `multiline` робить його `<textarea>`. Пропси `label`, `error`, `hint` (підказка під полем; за помилки замість неї текст помилки), `multiline`, `id`, `disabled`, `defaultValue` + пропси `<input>` або `<textarea>` (зокрема `autoComplete`). Перед текстом помилки прихований префікс «Помилка:», тому в `error` це слово не пишеться.
  Стани: default, hover, focus, заповнене, помилка, disabled.
- **WorkCard** (вигляд Warm Pearl Glass на `/work`, погоджено 2026-12-13; композицію, пропорції й підзаголовок без погодження не змінювати): картка роботи, уся є посиланням. Пропси `title`, `description`, `cover` (імпорт або шлях із `public`), `coverAlt`, `href`, `role`, `year`, `tags`, `headingLevel`, `priority`.
  Скло `.glass-card`, обкладинка 3:2 без обрізання, теги `InfoTag` без іконок. Без `cover` порожня підкладка `card-inner-1`. Стани: default, hover, focus.
- **Logo**: фірмовий знак `BrandMark` ліворуч, ім'я «Наталія Рашевська» та підпис «UX/UI Designer» праворуч (`gap-2 md:gap-3`); проп `href` (за замовчуванням `#top`).
- **BrandMark** (затверджений логотип авторки, 2026-12-08; `docs/design-system.md`, 5.1): скляна літера N, `src/assets/brand/logo-mark.webp` (прозорий фон; майстер `logo-mark.png`, оригінал `logo-original.webp` не змінювати). Самостійний фірмовий акцент: кольори, скло й тіні оригіналу не підганяти під палітру, не перемальовувати, без фільтрів і анімації. Пропси `size` (`header` 44 / від 768 52 px, не збільшує шапку; `display` 128 px), `alt` (порожній поруч з ім'ям), `priority`. Лінза `--nav-lens-brand` центрована на 168 px. Розміщення в шапці погоджено 2026-12-08: кольори, розміри, прозорість і композицію не змінювати. Той самий знак (`size="header"`) у `SiteFooter` ліворуч від імені. Favicon: `src/app/favicon.ico` (16/32/48), `icon.png` (192), `apple-icon.png` (180, оригінал із фоном), історія `Foundations/Favicon`; на 16 px N майже не читається, спрощення лише за погодженням.
  Ім'я `ink`, підпис `accent-text`. Стани: default, hover, focus. Відступ 4 px між рядками (`gap-1`) — виняток із кроків відступів.
- **Portrait**: пропси `src`, `alt`, `mirrored`, `priority`; нижній край розчиняється (`.portrait` у `globals.css`).
- **Navigation**: пропси `brand`, `items` (`{ id, label, href }`), `activeId`, `label`, `openLabel`, `closeLabel`.
  Стани пункту: default, hover, focus, активний (`aria-current`: `location` для якорів, інакше `page`). Підкреслення немає: під пунктом
  при hover і в активного теракотова крапка (`accent-text`). `focus-visible` — контур `focus-ring`. Уся навігація — одна горизонтальна перламутрова «пілюля»: ліворуч `brand` (`Logo`), праворуч меню
  (від `lg` (1024) пункти в рядок). Пілюля: `rounded-pill`, `.pearl-glass-nav` (погоджено 2026-12-08, варіант B: статичне товсте прозоре скло, заливка milk 40 %, кромка 2 px, фаска, нерухомі відблиски, розмиття 20 px, тінь `shadow-pearl-nav-glass`, лінзи читабельності під текстом `--nav-lens-brand` 60 % і `--nav-lens-menu` 30 %, текст ≥4,5:1 над темними фото; без анімації; `.pearl-shimmer` у шапці не використовується). Нижче згортається в кнопку з іконкою бургера;
  кнопка бургера без рамки й заливки (контур лише при фокусі з клавіатури);
  відкрите меню закривається Escape, кліком поза меню або вибором пункту.
  Поточну секцію визначає `Header` і передає в `activeId`.

## Правила

- Кольори, розміри тексту, радіуси й пропорції беруться лише з токенів.
- Класів, яких немає в `@theme` (`text-white`, `bg-black`, `text-sm`, `rounded-lg` тощо), не використовувати.
- Відступи в компонентах лише з кроків 8, 12, 16, 24, 32 px (числа 2, 3, 4, 6, 8 у класах).
  Токени розкладки (`max-w-page`, `*-section*`) лише на рівні сторінки, не в компонентах.
- Довільні значення в квадратних дужках заборонені: `p-[13px]`, `h-[150px]`, `text-[#...]`.
- Нові кольори не додавати.
- Використовуй готові компоненти замість нових.
- Кожен інтерактивний елемент має стани default, hover, focus, disabled; поле форми ще й помилку.
- Вимкнена кнопка через `aria-disabled` (проп `disabled`) із поясненням (`disabledReason`).
- Картинки лежать у `src/assets` і імпортуються. Виняток: зображення кейсів, які завантажує Keystatic, лежать у `public/images/work/<slug>/`.
- Після змін у компоненті (крім секцій) оновлюй його історію й документацію в Storybook.
- Шапка і футер (`SiteFooter`) — лише в `src/app/SiteShell.tsx`, сторінки їх не повторюють.

## Посилання

- Скіл руху й анімацій (філософія, фактичні тривалості й easing, CSS/WAAPI/rAF/GSAP, переходи, reduced motion, швидкодія, видимість контенту): `.claude/skills/warm-pearl-glass-motion/SKILL.md` (`warm-pearl-glass-motion`); використовувати перед будь-якою зміною руху, оновлювати разом із кодом
- Дизайн-система Warm Pearl Glass (єдине зведення, непогоджене): `docs/design-system.md`
- План сайту: `docs/plan.html`
- Опис головної по секціях: `docs/homepage.md`
- Опис сторінки «Про мене» (`/about`) по секціях: `docs/about.md`
- Опис сторінки «Контакти» (`/contact`) по секціях: `docs/contact.md`
- Марки «Україна крізь час» на `/contact` (`StampPicker`, `src/assets/stamps/`, оригінали в `images/`): `docs/contact.md`, розділ «Марки»
- Оригінал анімованих папок проєктів (перша чернетка, для повернення на головну): окремий репозиторій `../portfolio` (тека `portfolio` поруч із проєктом), коміт `14f6310`, `src/style.css` (розділ «Папка-проєкт») та `index.html`; докладно в `docs/contact.md`
- Навігація і футер (спільне для всіх сторінок): `docs/layout.md`
- Токени: `docs/tokens.md`
- Storybook: локально `npm run storybook` → http://localhost:6006; опублікованої адреси в проєкті не записано

## Форма заявки

- Серверна функція (Server Action) `submitContact` лежить у `src/app/contact-action.ts`; її викликає `src/components/sections/ContactForm.tsx`.
- Після перевірки полів і пастки для ботів лист надсилається через Resend (`resend.emails.send()`); клієнт Resend створюється всередині функції.
- Ключ лежить у змінній `RESEND_API_KEY`: локально в `.env.local`, на Vercel у змінних середовища проєкту. У код ключ не записується.
- Файли `.env*` не читаємо й не відкриваємо; наявність змінної перевіряємо лише без показу значення.
- Будь-який збій (немає ключа, виняток, `error` у відповіді Resend) → форма зберігає введене, над нею повідомлення про збій; помилка йде в `console.error` на сервері (термінал dev-сервера, логи Vercel).
