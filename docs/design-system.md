# Дизайн-система Warm Pearl Glass

Єдине зведення затвердженого вигляду сайту. Джерело істини: фактична реалізація (стан на коміт `6f510e2`: `src/app/globals.css`, `src/components/`, `src/app/layout.tsx`). Якщо документ і код розходяться, права реалізація: виправте документ. Нових дизайнерських рішень тут немає; усе, що ще не погоджено авторкою, винесено в розділ 14.

Деталі й розрахунки: `docs/tokens.md` (значення, контраст), `docs/design-decisions.md` (історія рішень), Storybook (`npm run storybook`, http://localhost:6006): `Foundations/Design System`, `Foundations/Warm Pearl Glass`, `Foundations/Tokens`.

## Обов'язкові правила роботи

1. Перед створенням або редагуванням будь-якої секції читати цей документ і дивитися Storybook.
2. Повторно використовувати наявні токени й компоненти.
3. Не створювати довільних кольорів, градієнтів, тіней, графічних елементів і стилів (також значень у квадратних дужках).
4. Компонент, якого немає в системі, спершу погодити з авторкою, після затвердження додати до системи (токени, історія Storybook, цей документ, `CLAUDE.md`).
5. Геометричні елементи використовувати композиційно (розділ 8), а не розставляти механічно по кутах секцій.

## 1. Кольори й семантичні токени

### 1.1 Бренд-палітра (HEX не змінювати)

| Токен | HEX | Роль |
|---|---|---|
| `brand-milk` | `#FFFAF3` | найсвітліший: світлі панелі, кромки скла, текст на темних поверхнях |
| `brand-cream` | `#F5F1EC` | фон сторінки (= `canvas`) |
| `brand-champagne` | `#E7C9AE` | рамка навігації й карток, середина світлих градієнтів |
| `brand-powder` | `#DFA58E` | рожева середина градієнтів, відблиски, теплі плями |
| `brand-terracotta` | `#E57D58` | акцент: заливки (= `accent`) |
| `brand-clay` | `#AD5B42` | акцентні слова у великих заголовках, крапка навігації, рамка вторинної кнопки |
| `brand-chestnut` | `#753C30` | основний текст (= `ink-muted`) |
| `brand-chocolate` | `#30221E` | заголовки, навігація, кнопки (= `ink`) |

### 1.2 Семантичні токени (працюють лише вони й `brand-*`)

| Токен | HEX | Призначення |
|---|---|---|
| `canvas` | `#F5F1EC` | фон сторінки |
| `surface` | `#E5D8CB` | фон великих блоків і вимкнених кнопок; не для портрета |
| `line` | `#C5B7AB` | лише декоративні розділювачі й межа вимкненого |
| `accent` | `#E57D58` | заливка кнопок, декор; не для тексту |
| `accent-text` | `#A6381C` | акцентний текст, рамка primary-кнопки (`Button`) |
| `ink` | `#30221E` | H1–H3, навігація, кнопки, підписи полів |
| `ink-muted` | `#753C30` | основний текст, описи, підказки |
| `on-accent` | `#24211F` | текст на заливці `accent` (`Button`) |
| `danger` | `#B3123F` | помилка: текст і межа поля |
| `success` | `#1F6B45` | успіх (5,75:1 на `canvas`) |
| `border-interactive` | `#55504C` | рамки інтерактивних елементів |
| `focus-ring` | `#A6381C` | контур фокуса (`outline-focus-ring`) |
| `card-1/2/3`, `card-inner-1/2/3` | `#E4C7B5`, `#D6D5DD`, `#E5DDD1` / `#F1E2D8`, `#E9E9ED`, `#F1EDE6` | папки проєктів і підкладки (`WorkCard`) |

Стандартна палітра Tailwind скинута. `envelope-*` (розділи 8–9 `docs/tokens.md`) діють лише на `/contact` і в Storybook; на інші сторінки не переносяться без погодження.

### 1.3 Кольори тексту

| Роль | Токен | Колір |
|---|---|---|
| H1, H2, H3, навігація, кнопки, підписи полів, логотип | `text-ink`, `text-brand-chocolate` | Chocolate |
| Основний текст, описи, підказки | `text-ink-muted`, `text-brand-chestnut` (`body` у `layout.tsx`) | Chestnut |
| Акцентні слова у великих заголовках (Hero) | `text-brand-clay` | Clay, лише великий текст на `canvas`/`milk` (≥3:1; фактично 4,29 і 4,65) |
| Текст на темних градієнтах | `text-brand-milk` | Milk, лише на Terracotta Glass із `glass-scrim` і на Deep Luxury |
| Помилка, успіх | `text-danger`, `text-success` | без змін |

Чистий чорний (`#000`, `text-black`) у типографіці не використовується. Якщо поверхня темніша за champagne або текст не великий, замість Clay брати Chestnut.

## 2. Перламутрові градієнти, прозорість, контури, тіні, скло

### 2.1 Градієнти (кут 135°)

| Клас | Склад | Призначення | Текст |
|---|---|---|---|
| `bg-pearl-light` | milk → champagne → powder | світлі панелі, вторинна кнопка, мобільне меню | chocolate (мін. 7,26:1) |
| `bg-rose-champagne` | champagne → powder → clay | рамка й фон під скляні плашки | лише на внутрішній плашці `glass-fill-strong` |
| `bg-terracotta-glass` | terracotta → clay → chestnut | основна кнопка, акцентна панель | milk лише разом із `glass-scrim` (≥6,15:1) |
| `bg-deep-luxury` | clay → chestnut → chocolate | глибокі панелі | milk (мін. 4,65:1) |

Правило: один насичений акцент (`terracotta-glass` або `deep-luxury`) на екран.

### 2.2 Прозорість і скло

| Токен | Значення | Роль |
|---|---|---|
| `glass-fill` | milk 70 % | скляна картка (не прозоріша) |
| `glass-fill-strong` | milk 85 % | внутрішня плашка під текстом на rose |
| `glass-scrim` | chocolate 50 % | затемнення під світлим текстом на Terracotta Glass |
| `glass-edge`, `glass-edge-soft` | milk 80 % / 45 % | світла кромка скла |
| `glass-edge-dark` | chocolate 35 % | кромка насиченої кнопки |
| `--glass-blur` | 16 px + `saturate(170%)` | розмиття скла (`backdrop-filter`) |
| `bg-glass-gloss`, `glass-sheen`, `glass-sheen-card`, `glass-sheen-pearl` | смуги milk 12–55 % | верхній відблиск і прохід світла при hover |

### 2.3 Тіні (лише `box-shadow`, теплі, зі складом із палітри)

`shadow-glass-primary` (`-hover`, `-pressed`), `shadow-glass-secondary` (`-hover`, `-pressed`), `shadow-glass-primary-pearl-hover`, `shadow-pearl-panel`, `shadow-pearl-nav`, `shadow-glass-card`; для `/contact`: `shadow-contact-panel`, `shadow-contact-form`, `shadow-letter`, `shadow-envelope`, `shadow-stamp*`. Нової тіні вигадувати не можна.

`filter: drop-shadow` не використовувати. Єдиний наявний виняток: SVG-трикутник у `FloatingShapes` (`.glass-shape-triangle`), бо `box-shadow` не повторює контур SVG; він лежить поза 3D-сценами. У 3D-сценах (`Envelope`) тіні лише `box-shadow`.

## 3. Типографіка (Golos Text)

Один шрифт на всьому сайті: Golos Text (`src/app/fonts.ts`, `next/font/google`, `latin` + `cyrillic`, змінна `--font-golos`); `font-body`, `font-heading`, `font-pearl` вказують на нього. Класи `text-*` і `text-pearl-*` мають однакові розміри й жирність. Токени розмірів скидають стандартні (`--text-*: initial`), тож `text-sm` тощо не працюють.

| Роль | Розмір / висота рядка | Жирність | Клас | Колір |
|---|---|---|---|---|
| H1 | 28/34 (375), 32/38 (768), 36/43 (1024), 40/48 (від 1280) | 700 | `font-pearl text-pearl-h1 md:text-pearl-h1-md lg:text-pearl-h1-lg xl:text-pearl-h1-xl` | chocolate |
| H2 | 24/29, 28/34, 30/36, 32/38 | 600 | `text-pearl-h2 md:… lg:… xl:…` | chocolate |
| H3 | 20/24, від 1024 24/29 | 600 | `text-pearl-h3 lg:text-pearl-h3-lg` | chocolate |
| Основний текст (`lead`) | 18/28 | 400 | `text-pearl-lead` | chestnut |
| Підпис, опис картки | 14/20 | 400 | `text-pearl-card-caption` | chestnut |
| Підпис логотипу | 12/16 | 400 | `text-pearl-logo-caption` | chocolate |
| Навігація | 16/24 | 500 | `text-pearl-menu` | chocolate |
| Кнопки | 16/24 | 600 | `text-pearl-button` | chocolate або milk |
| Назва картки | 18/28 | 600 | `text-pearl-card-title` | chocolate |
| Вітання (ім'я в логотипі від 768) | 20/28 | 600 | `text-pearl-greeting` | chocolate |

Трекінг скрізь 0. Шкала для планшета й мобільного задана лише для H1, H2, H3 (інші розміри однакові на всіх ширинах).

## 4. Кнопки

Дві реалізації, обидві затверджені; їх не змішувати в одному контексті:

- **`GlassButton`** (`primary` / `secondary`, `md` / `lg`, `shape="control"` 8 px або `"pill"`, `pearl`, `loading`, `disabled` + `disabledReason`, `href` → `<a>`). Використано в `Hero` і `AboutCollaboration` («Обговорити проєкт») і як кнопка відправлення форми заявки (`ContactForm`, `loading` під час надсилання), в обох випадках `shape="pill" pearl`.
- **`Button`** (`primary` на `accent` з рамкою `accent-text`, `secondary` з рамкою `border-interactive`; `md`, `lg`; `disabled` + `disabledReason`; `href`). Лишається для форм і `/contact`; `GlassButton` його не замінює.

| Стан | `GlassButton` primary | `GlassButton` secondary | `GlassButton` pearl | `Button` |
|---|---|---|---|---|
| default | Terracotta Glass + `glass-scrim`, текст milk, кромка `glass-edge-dark`, `shadow-glass-primary` | Pearl Light, рамка Clay, текст chocolate, `shadow-glass-secondary` | градієнт milk → champagne → terracotta (170 %), кромка milk, внутрішнє сяйво, текст chocolate | `accent`, текст `on-accent` / прозора, текст `ink` |
| hover | підйом −1 px, `-hover`, прохід світла 900 мс | те саме | градієнт перетікає, сяйво powder, прохід 1100 мс | `accent/80`, підкреслення / `surface`, підкреслення |
| focus-visible | контур `focus-ring` 3 px, зсув 2 px | так само | так само | так само |
| active | `scale(0.98)`, `-pressed` | `-secondary-pressed` | вдавлена внутрішня тінь | — |
| disabled (`aria-disabled`) | пласка: `surface`, межа `line`, текст `ink-muted`, без відблиску; лишається у фокусі, на клік не діє; пояснення під кнопкою | так само | так само | так само |
| loading | спінер, `aria-busy`, клік заблоковано | так само | — | — |

Підйом, прохід світла й спінер вимикаються з `prefers-reduced-motion` (спінер статичний). Відступи: `md` — `px-6 py-3`, `lg` — `px-8 py-4`.

## 5. Навігація з перламутровим переливом

Компонент `Navigation` (+ `Logo`), `Header` виставляє `--header-height` і передає `activeId`.

- Одна горизонтальна пілюля: `.pearl-shimmer`, `rounded-pill`, рамка `brand-champagne`, `shadow-pearl-nav`, відступи `px-6 py-3`. Ліворуч `Logo`, праворуч меню (від 1024 у рядок, нижче кнопка-бургер без рамки й заливки).
- Перелив без наведення, три шари: основа milk → champagne → powder з повільним зсувом (16 с, alternate), широка тепла смуга powder 40 % + terracotta 30 % (9 с), вужча світла milk (13 с); текст chocolate ≥6,6:1 під смугами. Токени тривалості `--pearl-shimmer-duration` (12 с), `--pearl-shimmer-duration-b` (14 с) описані в `docs/tokens.md` 10.7, фактичні тривалості циклів у `.pearl-shimmer*` у `globals.css`.
- Стани пункту: default (chocolate), hover (крапка Clay під пунктом), активний (`aria-current`: `location` для якорів, інакше `page`, крапка лишається), focus-visible (контур `focus-ring`), без підкреслення. Ціль не менше 44 px.
- Мобільне меню: панель під пілюлею на `bg-pearl-light`, рамка champagne, `shadow-pearl-panel`; закривається Escape, кліком поза меню, вибором пункту, виходом фокуса.
- `prefers-reduced-motion`: усі шари зупинені, світлові смуги стоять у фіксованому положенні.

## 6. Панелі, картки, поля форм

| Елемент | Реалізація | Вигляд |
|---|---|---|
| `PearlPanel` | `pearl`, `rose`, `terracotta`, `deep` | `rounded-card`, `shadow-pearl-panel`, відступи 24 (від 768 32); `rose`: текст на внутрішній плашці `glass-fill-strong`; `terracotta`: із `glass-scrim` |
| `GlassCard` | заголовок, опис, `href` | `glass-fill` + blur, рамка champagne, `shadow-glass-card`, при hover підйом −2 px і прохід світла, текст chocolate (≥7,9:1); класти на градієнт |
| `SectionTransition` | `curve`, `fade`; `pearl`, `rose`, `deep` | декоративна смуга `aria-hidden` висотою 32 (від 768 48) px, без тексту |
| Плашки `/contact` | `bg-contact-panel` (верхня, насиченіша), `bg-contact-form` (нижня, спокійніша) | `rounded-card`, рамка `glass-edge`, спільне оформлення; відступи 24 (від 768 32) |
| `WorkCard` | уся картка посилання | `rounded-card`, `bg-surface`, hover `card-1`; без `cover` підкладка `card-inner-1`; обкладинка `aspect-cover` |
| `FormField` | `label`, `error`, `hint`, `multiline`, `disabled` | поле `rounded-control`, фон `canvas`, рамка `ink-muted` (hover `ink`), `px-4 py-3`, підпис chocolate над полем; помилка: межа `danger`, іконка, текст `danger` із прихованим префіксом «Помилка:»; disabled: `surface`, межа `line` |

Стани поля: default, hover, focus (`focus-ring`), заповнене, помилка, disabled.

## 7. Геометричні елементи

Чотири форми, компонент `FloatingShapes` (`circle`, `square`, `triangle`, `arch`) і той самий вигляд у фоні `Hero` (`.glass-shape*`).

| Форма | Контур | Розмір (375 → від 768) |
|---|---|---|
| Круг | `rounded-full` | `sm` 48 → 64, `md` 80 → 112, `lg` 112 → 160 px |
| Закруглений квадрат | `rounded-card` (12 px) | ті самі розміри |
| Трикутник | SVG зі скругленими кутами (віньєтка 100×100, радіус 20 %) | ті самі розміри |
| Арка | `rounded-t-full`, пропорція `aspect-portrait` | ширина `sm` 40 → 56, `md` 64 → 96, `lg` 96 → 144 px |

Кольорові тони (градієнт 135°, прозорість за кольором): `rose` (champagne 75 % → powder 55 % → clay 28 %), `terracotta` (terracotta 45 % → powder 40 %), `milk` (milk 65 % → champagne 40 %), `powder` (powder 50 % → milk 30 %). Скло: рамка `glass-edge` 1 px, `backdrop-filter` blur 16 + saturate 170 %, внутрішній блиск (milk зліва зверху, powder справа знизу), тінь `box-shadow` (chestnut 40 %).

Прозорість всієї форми: `soft` 50 %, `medium` 75 % (за замовчуванням), `full` 100 %.

Анімація: `.glass-float` + `glass-float-1…4`, кожна форма окремо: амплітуда 8 / 10 / 6 / 9 px, цикл 6 / 7,5 / 5,5 / 6,8 с, фаза −1 / −3,5 / −2,2 / −5 с, зсув по X ±2–3 px, `ease-in-out`, нескінченно. Із `prefers-reduced-motion` паріння вимкнене.

Технічні вимоги: контейнер `aria-hidden`, `pointer-events: none`, шар `-z-10` під вмістом, батьківська секція `relative isolate`. Нижче 768 форми приховані (крім параметра `mobile`) і менші.

## 8. Правила композиції геометричних елементів

Єдина затверджена композиція — перший екран (`Hero.tsx`, прототип `Prototypes/Warm Pearl Hero`). Вона є зразком:

- **Один центр, форми навколо нього.** Фото на нерухомій арці `rose` (`inset-x-4 bottom-0 top-8`); навколо неї три форми різного характеру: круг `terracotta` (великий, справа вгорі), закруглений квадрат `milk` (середній, зліва, нахил −12°), малий круг `powder` (справа знизу). Контраст розмірів і ритму, а не однакові елементи.
- **Арка нерухома, решта паріє незалежно** (різні типи `glass-float`).
- **Форми частково виходять за край фото** (`-right-6`, `-left-6`), створюючи глибину; вони лежать за портретом і не перекривають обличчя й текст.
- **Тепла пляма під композицією:** розмита `powder` (`opacity-30`, `blur-3xl`) за фото; ще дві великі плями `powder` і `champagne` за секцією, лише від 768.
- **Кількість:** 2–3 форми на велику секцію (на першому екрані 4 разом з аркою, бо це один об'єднаний фон).
- **Тільки у вільних полях:** не на тексті, полях форм, кнопках, фото, конверті.
- **Ритм сторінки:** форми чергуються за формою й тоном між секціями, не повторюються однаково в кожній.
- **Не по кутах.** Не «дві форми в протилежних кутах кожної секції»: форму прив'язують до змістового акценту (фото, заголовок, порожнє поле поруч із вузьким текстом), положення підбирається під конкретну секцію.
- Після зміни положення перевірити накладання на 375, 768, 1024, 1440.

### 8.1 Затверджена композиція: «Знайомство» на /about (варіант B, багатошарова скляна)

Погоджено 2026-12-05, реалізовано в `src/components/sections/AboutIntro.tsx`; історії `Prototypes/About Intro Variants` (варіанти A і C лишаються як історія пошуку). Фото 3:4 (240 / 260 / 280 / 340) лежить на скляних шарах; навколо нього (обгортка `relative isolate`, розміри й положення точно такі):

| Шар | Клас | Розмір / положення |
|---|---|---|
| Пляма | `bg-brand-champagne opacity-60 blur-3xl`, `rounded-full` | `-inset-6` |
| Аркуш 1 (за фото) | `glass-shape glass-shape-rose rounded-card` | `inset-0 -rotate-6 scale-105` |
| Аркуш 2 (за фото) | `glass-shape glass-shape-milk rounded-card` | `inset-0 translate-x-3 translate-y-3 rotate-3` |
| Круг (за фото) | `glass-shape-terracotta`, `glass-float-2` | `size-12 md:size-16`, `-left-6 -top-6` (від 768 `-left-8 -top-8`) |
| Квадрат (перед фото, `z-20`) | `glass-shape-milk`, `glass-float-3`, `rounded-card` | `size-16 md:size-24`, `rotate-6`, `-bottom-4 -right-4` (від 768 `-bottom-6 -right-6`) |
| Малий круг (перед фото, `z-20`) | `glass-shape-powder`, `glass-float-1` | `size-10 md:size-14`, `-bottom-6 left-6` |

Глибина: різні нахили аркушів, різні амплітуди паріння, скляне розмиття передніх форм над краєм фото. Передні форми лежать на землі й краю кадру, обличчя й текст не перекриті; усі шари `aria-hidden`, `pointer-events: none`; паріння вимикається з `prefers-reduced-motion`. Перевірено на 375, 768, 1024, 1440 (горизонтальної прокрутки немає). Нові значення, кольори й тіні не додавалися.

### 8.2 Затверджена композиція: «Творчість» на /about (перламутрова панель і скляні шари)

Остаточно погоджено 2026-12-05 (композиція й паріння), реалізовано в `src/components/sections/AboutCreativity.tsx`; історія `Prototypes/About Creativity Refined`. Усе за токенами Warm Pearl Glass, нових значень немає.

**Основна панель** (нерухома): `rounded-card border border-glass-edge bg-pearl-light shadow-contact-form`, відступи `p-4 md:p-6`. Усередині під вмістом: шар `bg-brand-milk opacity-15` (приглушує насиченість градієнта), світіння `brand-milk` зверху зліва (`opacity-80 blur-3xl`) і легке `brand-terracotta` (`opacity-15 blur-3xl`) знизу справа, обрізані краєм панелі. Тінь легка (`shadow-contact-form`, не `shadow-pearl-panel`). Фото: `ring-1 ring-glass-edge`, `shadow-pearl-panel`, `rounded-card`, підписи chocolate.

**Шари позаду панелі** (обгортка `relative isolate`, шари `-z-10`, `aria-hidden`, `pointer-events: none`). Кожна скляна форма: `glass-shape glass-shape-*` + верхній блиск `bg-glass-gloss` (висота 50 %) + перламутровий відблиск `bg-glass-sheen-card`.

| Шар | Тон, прозорість | Розмір (375 / 768 / 1440) | Положення, нахил | Рух |
|---|---|---|---|---|
| Площина 1 | `rose`, `opacity-60` | майже панель (менша на 24…128 px справа, на 80…160 px знизу) | виступає зліва й зверху, `-rotate-5` | нерухома |
| Площина 2 | `milk`, `opacity-60` | менша за панель (зсув зліва 64…256 px, зверху 96…160 px) | виступає справа й знизу, `rotate-7` | нерухома |
| Коло | `rose`, `opacity-90` | `size-24` / `size-44` / `size-60` | вгорі справа, за краєм панелі | `glass-float-2` |
| Квадрат | `terracotta`, `opacity-90`, `rounded-card` | `size-20.5` / `size-37.5` / `size-54.5` (на 15 % менший за першу версію) | унизу зліва, `-rotate-12` | `glass-float-4` |
| Трикутник | SVG, градієнт `powder` → `milk`, кромка `glass-edge` | `size-24` / `size-44` / `size-60` | унизу справа, `rotate-12`, за панеллю | `glass-float-1` |

Правила композиції: дві площини різного розміру, з нахилами −5° і +7°, зміщені асиметрично, не повторюють розмір і контур панелі (стопки карток немає); три великі фігури різного характеру в трьох різних місцях, не в ряд; жодна форма не лежить над фото й текстом. Обгортка має нижній відступ `pb-10 md:pb-16 xl:pb-28` і `-mb-2`, щоб нижні фігури не заходили на наступну секцію (зазор до наступної секції не менше 17 px на 375, 768, 1024 і 1440, виміряно).

**Правила анімації цієї композиції:**
- Рухаються лише коло, квадрат і трикутник; панель, дві площини, фото й текст нерухомі.
- Використовуються наявні `.glass-float` + `.glass-float-N` (як у `Hero`): `translate3d` 0 → (`--float-x`, −`--float-amp`), 6–10 px, `ease-in-out`, нескінченно. Незалежність забезпечують різні варіанти: коло `glass-float-2` (7,5 с, затримка −3,5 с), квадрат `glass-float-4` (6,8 с, −5 с), трикутник `glass-float-1` (6 с, −1 с). Нахил задано властивістю `rotate`, тому не конфліктує з анімацією `transform`.
- `prefers-reduced-motion: reduce` вимикає паріння (правило `.glass-float` у `globals.css`); форми лишаються на місці.
- Нових keyframes, тривалостей і амплітуд не додавати; hover і клік фігури не мають, інтерактивними не виглядають.
- Перевірено на 375, 768, 1024, 1440: накладань на текст і фото немає, горизонтальної прокрутки немає (обрізання `overflow-x-clip` у `layout.tsx`).

### 8.3 Затверджена панель: «Відкрита до нових проєктів» на /about (перламутрова з переливом, без геометрії)

Погоджено 2026-12-05, реалізовано в `src/components/sections/AboutCollaboration.tsx`; історія `Prototypes/About Collaboration Variants` (варіант A; варіант B зі скляними формами лишається як історія пошуку). Нових кольорів і тіней немає.

- **Панель:** `rounded-card border border-glass-edge bg-pearl-light shadow-pearl-panel`, відступи `p-4 md:p-6 xl:p-8`, `relative isolate`. Оформлення лише тонка світла скляна кромка `glass-edge`, **темного контуру немає** (не додавати `ring` без явного кольору: він малюється `ink`).
- **Внутрішнє світло** (шар `aria-hidden`, `overflow-hidden rounded-card`, під текстом): `bg-brand-milk opacity-15`, світіння milk зліва зверху (`opacity-80 blur-3xl`), легке terracotta знизу справа (`opacity-15 blur-3xl`), верхній відблиск `bg-glass-gloss` (висота 1/3, `opacity-40`).
- **Перелив:** `.pearl-sheen-layer` + `.pearl-sheen-a` (24 с) і `.pearl-sheen-b` (32 с), keyframes навігації `pearl-sweep-a/b`, смуги лише milk і champagne; `prefers-reduced-motion` зупиняє рух (смуги нерухомі).
- **Вміст:** H2 → два абзаци `text-lead text-brand-chestnut` (від 1024 у дві колонки `lg:grid-cols-2`) → `GlassButton href="/contact" shape="pill" pearl` (на 375 на всю ширину, від 768 за шириною тексту). Панель невисока (≈160 px на 1440). Вміст `relative` над світлом.
- Геометричних елементів немає. Перевірено на 375, 768, 1024, 1440.

## 9. Фотографії

- **Портрет на першому екрані:** фото з прозорим фоном лежить прямо на композиції фону: без картки, підкладки, рамки, тіні, заокруглення; не обрізати. Нижній край розчиняється (`.portrait`, маска від `--portrait-fade-from`, 65 %). Ширина `max-w-portrait` (480; на 1024 `lg:max-w-portrait-lg`, 440), орієнтир пропорції `aspect-portrait` (4/5), дзеркалення `mirrored` без зміни файлу, `priority` на першому екрані. Позаду арка й скляні форми (розділ 8).
- **Обкладинки проєктів:** `aspect-cover` (2/1), `rounded-card`, підкладка `card-inner-*`.
- **Картинки лежать у `src/assets`, імпортуються;** `alt` обов'язковий; декоративні форми поряд не читаються скрінрідером.
- Фото знайомства на `/about`: розділ 8.1 (скляна композиція B). Фото творчих робіт: панель і шари, розділ 8.2.

## 10. Відступи, закруглення, розкладка

- Відступи: 8, 12, 16, 24, 32 px (числа 2, 3, 4, 6, 8: `p-4`, `gap-2`, `px-6`). Виняток: 4 px між рядками логотипу (`gap-1`).
- Радіуси: `rounded-control` 8 px (кнопки, поля), `rounded-card` 12 px (картки, панелі, квадрат), `rounded-pill` 9999 px (навігація, `GlassButton shape="pill"`), `rounded-full` лише для кіл і круглих елементів.
- Пропорції: `aspect-cover` 2/1, `aspect-portrait` 4/5.
- Лише на рівні сторінки: `max-w-page` 1280 px; відстані між секціями `gap-section md:gap-section-md lg:gap-section-lg xl:gap-section-xl` (48 / 64 / 80 / 96).
- Спеціальні розміри: `max-w-contact`, `max-w-form`, `gap-columns`, `gap-columns-xl`, `max-w-text`, `w-photo-sm`, `md:w-photo`, `lg:w-photo-lg`, `xl:w-photo-xl`, `max-w-work`, `max-w-portrait*`, `lg:gap-subtitle-lg`, `max-w-envelope`: лише там, де вказано в `CLAUDE.md`.

## 11. Адаптивність

Ширини курсу: 375 (без префікса), 768 (`md:`), 1024 (`lg:`), 1440 (`xl:`, діє від 1280). `sm:` і `2xl:` не використовуються. Шапка sticky (`top-0 bg-canvas`), `scroll-padding-top` від `--header-height`. Горизонтального скролу немає (`overflow-x: clip` у `layout`). Декоративні форми й плями на вузькому екрані приховані або менші.

## 12. Доступність

- Контраст не нижче 4,5:1 для тексту (3:1 для великого й для рамок інтерактивних елементів); таблиці в `docs/tokens.md` 6 і 10.4, 10.8. Текст лише на перевірених поверхнях (розділ 2.1).
- Кожен інтерактивний елемент має default, hover, focus-visible (контур `focus-ring` 3 px, зсув 2 px), disabled (через `aria-disabled` і пояснення); поле форми ще й помилку.
- Цілі натискання не менші за 44 × 44 px.
- Помилка не передається лише кольором: іконка й прихований префікс «Помилка:».
- Декоративні елементи (форми, смуги переходу, плями, відблиски) `aria-hidden`, `pointer-events: none`.
- Навігація: `aria-label`, `aria-expanded`, `aria-controls`, `aria-current`, Escape.
- Усі фото мають `alt`.

## 13. Анімація і `prefers-reduced-motion`

| Що | Параметри |
|---|---|
| Підйом, тіні кнопки | `--glass-duration` 240 мс, `--glass-ease` `cubic-bezier(0.22, 1, 0.36, 1)` |
| Прохід світла | `--glass-sheen-duration` 900 мс; pearl: `--glass-pearl-sheen-duration` 1100 мс |
| Спінер | `--glass-spin-duration` 800 мс |
| Перелив навігації | 16 с (основа), 9 с і 13 с (смуги) |
| Повільний перелив панелі «Співпраця» | 24 с і 32 с (`.pearl-sheen-a/b`, keyframes навігації), 8.3 |
| Паріння форм | 5,5–7,5 с, амплітуда 6–10 px |
| `/contact` (конверт, лист, марки) | `--envelope-*`, `--letter-*`, `--stamp-*` (`docs/tokens.md` 8) |

Правила: рух повільний, тепла гама з палітри, без різких переходів; звук лише після дії людини; стан зрозумілий без руху. При `prefers-reduced-motion: reduce` зупиняються перелив навігації, паріння, прохід світла, підйом, нахил, звук, спінер (статичне кільце); переходи кольору лишаються без анімації.

## 14. Що ще не погоджено

Не застосовувати до сторінок, доки авторка не погодить:

1. Остаточне візуальне погодження Warm Pearl Glass разом із типографікою (технічну реалізацію погоджено попередньо).
2. `PearlPanel`, `GlassCard`, `SectionTransition` на сторінках сайту (існують лише як компоненти й історії).
3. Розташування `FloatingShapes` у змістових секціях: компонент і правила є; погоджено «Знайомство» (8.1) і «Творчість» (8.2) на `/about` і перший екран головної; пробні розташування на `/contact` прибрано, кожна секція погоджується окремо.
4. Перенесення `envelope-*` на `brand-*` і `/contact` на нову палітру; об'єднання `Button` і `GlassButton`.
5. Інтерактивні папки проєктів (історія в `docs/design-decisions.md` 9) і `WorkCard` у стилі Warm Pearl Glass.
6. Мобільна й планшетна шкала для типографіки, окрім H1–H3.
7. Відтінки станів `Button` (hover, pressed) і остаточні `card-*`.
