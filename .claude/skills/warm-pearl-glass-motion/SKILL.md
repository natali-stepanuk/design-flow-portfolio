---
name: warm-pearl-glass-motion
description: Правила руху й анімацій портфоліо Design Flow в системі Warm Pearl Glass. Філософія делікатного руху, архітектура наявних анімацій (літачок, папки, конверт, марки, геометричні форми, перелив, мікровзаємодії), фактичні тривалості й easing, вибір між CSS, Tailwind, Web Animations API, requestAnimationFrame і GSAP, перехід між сторінками, prefers-reduced-motion, продуктивність (кешування, пауза поза екраном), видимість контенту, адаптивність і доступність. Використовуй, коли додаєш, змінюєш, перевіряєш або оптимізуєш будь-яку анімацію, перехід, hover/focus/active, мікровзаємодію, підключаєш GSAP, чи коли питання про рух, reduced motion або швидкодію анімацій у цьому проєкті.
---

# Warm Pearl Glass Motion

Це правила руху цього проєкту, зібрані з фактичного коду (`src/app/globals.css`, `src/components/*`), `docs/design-system.md`, `CLAUDE.md` і офіційних скілів GSAP (`gsap-core`, `gsap-react`, `gsap-timeline`, `gsap-scrolltrigger`, `gsap-plugins`, `gsap-performance`, `gsap-utils`). Якщо значення тут і в коді розходяться, істина в коді: онови цей скіл, а не вигадуй. Нових параметрів не вигадуй: бери наявні токени й значення з розділу «Фактичні значення».

## 1. Філософія

Рух делікатний, природний і функціональний. Він підкреслює матеріал (перламутр, скло, папір), а не привертає увагу.

- Повільний перелив і паріння в спокої, короткі відгуки на дію (hover, focus, натискання), плавні переходи стану.
- Рух ніколи не затримує користувача й не несе змісту: без нього сайт повністю зрозумілий і працює.
- Індивідуальна концепція авторки, а не навчальний приклад: **не додавай** появу текстів, випливання карток, паралакс, лічильники, нескінченні маркери, курсорні ефекти й інші нові ефекти. Новий ефект спершу погоджується з авторкою, потім додається в дизайн-систему (токени, Storybook, `docs/design-system.md`, `CLAUDE.md`, цей скіл).
- Дозволені «появи» лише дві: `data-reveal` у `ServiceCard` (авторська, погоджено) і `ScrollFade` (`data-fade`, вимога ментора ДЗ7, розділ 5а): тільки `opacity`, 400 мс, stagger 60 мс. Інші появи (з рухом, масштабом, паралаксом) не додавай.

## 2. Авторські анімації: не змінювати

Без окремого погодження не змінюй вигляд, траєкторію, ритм, тривалості, easing і механіку:

| Що | Де | Суть |
|---|---|---|
| Літачок і маршрут | `ProcessRoute` (`ProcessRoute.tsx/.css`) | Літачок летить за прокручуванням в обох напрямках, пружинна інтерполяція, скляні плашки й маркери, три `FloatingShapes` |
| Інтерактивні папки | `PresentationFolder` (`.tsx/.css`) | Перламутровий перелив папки, модальна презентація, FLIP на Web Animations API |
| Конверт і лист | `Envelope`, `ContactEnvelope`, `globals.css` (`.envelope-*`, `.letter-*`) | 3D-конверт, перелив, клапан, лист у `<dialog>`, звук |
| Поштові марки | `StampPicker`, `Envelope`, `stampGhost.ts` | Вибір, перетягування, наклеювання, повернення |
| Геометричні форми | `FloatingShapes`, `glass-float` | Паріння кіл, квадратів, трикутників, арок |
| Перламутровий перелив | `.pearl-sheen-*`, `.pearl-shimmer`, `ServiceCard.css` | Повільні смуги світла |
| `data-reveal` | `ServiceCard` | Поява карток по черзі |

Перламутровий перелив папок (`pearl-flow` на `.pfolder-front`, `background-position`) і решту обчислень траєкторії літачка залишено без змін за рішенням авторки (2026-12-15). Це єдині відомі некомпозитні анімації (PageSpeed); не «виправляй» їх без погодження. Геометричні форми розставляй композиційно, а не по кутах (`docs/design-system.md`, розділ 8); `FloatingShapes` лише там, де вже затверджено.

## 3. Архітектура наявних анімацій

- **CSS keyframes і transitions** (основа): паріння (`glass-float`), перелив (`pearl-flow`, `pearl-sweep-a/b`, `envelope-pearl`, `seal-pearl`), спінер (`glass-spin`), hover/focus/active кнопок і карток, поява `data-reveal`.
- **Tailwind**: мікровзаємодії `Button`, `FormField`, `Navigation`, `CopyButton`, `Lightbox`, `ContactModal` (`transition…`, `duration-*`, `motion-reduce:*`, `motion-safe:*`).
- **Web Animations API** (`element.animate`): FLIP папки (`PresentationFolder`), відкриття й складання листа (`ContactEnvelope`), політ марки (`stampGhost.ts`). Тривалості листа читаються з токенів `--letter-*-duration` (функція `duration`).
- **requestAnimationFrame**: лише політ літачка в `ProcessRoute` (працює тільки поки позиція наздоганяє прокручування; зупиняється, коли settled).
- **GSAP**: підключено (`src/lib/gsap.ts`, пакети `gsap`, `@gsap/react`); використовує лише `ScrollFade` (поява на першому екрані й при прокручуванні). Решта анімацій на CSS/WAAPI/rAF. Див. розділи 5 і 5а.
- **View Transitions**: `src/app/page-transition.css` + `src/components/PageTransition/` (розділ 7).
- **Керування продуктивністю**: `src/components/PauseOffscreenAnimations/` (розділ 9).

## 4. Фактичні значення

### Токени (`globals.css`)

| Токен | Значення | Призначення |
|---|---|---|
| `--glass-duration` | 240ms | підйом і тіні кнопки, `.glass-card` |
| `--glass-sheen-duration` | 900ms | прохід відблиску (hover) |
| `--glass-pearl-sheen-duration` | 1100ms | відблиск і перелив градієнта pearl-кнопки |
| `--glass-spin-duration` | 800ms | спінер `loading` |
| `--glass-ease` | `cubic-bezier(0.22, 1, 0.36, 1)` | основний easing скла |
| `--envelope-duration` | 700ms | відкриття клапана й листівки |
| `--envelope-tilt-duration` | 400ms | реакція конверта на курсор |
| `--envelope-flap-duration` | 700ms | клапан |
| `--envelope-flap-ease` | `cubic-bezier(0.45, 0, 0.25, 1)` | клапан |
| `--envelope-ease` | `cubic-bezier(0.22, 1, 0.36, 1)` | конверт, лист, марки |
| `--envelope-pearl-duration` | 18s | перелив конверта (alternate) |
| `--letter-open-duration` | 650ms | лист збільшується в аркуш |
| `--letter-fold-duration` | 650ms | аркуш складається |
| `--letter-return-duration` | 800ms | складений лист повертається в конверт |
| `--stamp-duration` | 720ms | приклеювання: політ, притискання, відскок |
| `--stamp-return-duration` | 350ms | повернення марки в ряд |
| `--pearl-shimmer-duration` / `-a` / `-b` | 16s / 9s / 13s | пілюля навігації: основа, широка смуга, вузька смуга |
| `--pearl-sheen-duration-a` / `-b` | 24s / 32s | перелив панелей (`.pearl-sheen-*`) |

### Паріння (`glass-float`)

`translate3d`, `ease-in-out`, нескінченне, `will-change: transform`. Чотири варіанти (амплітуда, зсув, цикл, фаза): `-1` 8px, 2px, 6s, −1s; `-2` 10px, −3px, 7.5s, −3.5s; `-3` 6px, 3px, 5.5s, −2.2s; `-4` 9px, −2px, 6.8s, −5s. Іконка послуги: `service-icon-bob` 7s `ease-in-out`, фаза `calc(var(--i) * -1.3s)`.

### Мікровзаємодії

- `Button`: `transition-[color,background-color,border-color,scale] duration-200 ease-out`; hover: primary `accent/80` + підкреслення, secondary `surface` + підкреслення; **active**: primary `accent/60`, secondary межа `ink` + `surface`, обидва `scale-98` лише під `motion-safe`; focus-visible: `outline-3 outline-offset-2 outline-focus-ring`; disabled через `aria-disabled` (не вмикається `not-aria-disabled:*`).
- `FormField`: `transition-colors duration-200 ease-out motion-reduce:transition-none`; hover: межа `ink`; focus-visible: контур `focus-ring`; помилка: `aria-invalid` + `danger`.
- `GlassButton`: hover підйом `translateY(-1px)`, зміна тіні, відблиск `translateX(130%)` за 900ms (`ease`); active `translateY(0) scale(0.98)`; усе лише під `(hover: hover)` там, де це hover; `loading` = спінер.
- `.glass-card` / `WorkCard` (посилання): hover `translateY(-2px)` (240ms) + відблиск 900ms, заголовок підкреслюється; **focus-visible лише видимий контур**, рух hover при focus не дублюється (рішення авторки).
- `Navigation`: крапка під пунктом `transition-opacity duration-300`; активний пункт `aria-current`.
- Круглі кнопки (`CopyButton`, `Lightbox`, `ContactModal`, `ContactEnvelope`): `transition duration-300`, `motion-reduce:transition-none`; `CopyButton` hover `scale-105` (`motion-reduce:hover:scale-100`).
- `ServiceCard` `data-reveal`: поява `opacity` + `translate` 700ms `--glass-ease`, затримка `calc(var(--i) * 90ms)`, `IntersectionObserver` з `threshold: 0.15`; hover іконки, відблиск 1200ms `ease-in-out`, `box-shadow` 700ms.
- `ProcessRoute` CSS: панель `opacity` 500ms; маркер `scale` 500ms (активний `scale: 1.06`, hover 1.1); ореол, кільце, відблиск `opacity` 600ms (`--glass-ease`).
- Папка: `--ease: cubic-bezier(0.2, 0.8, 0.2, 1)`; аркуш і передня стінка `transform 0.7s`; стрічка слайдів `0.5s`; FLIP 640 мс (відкриття), 560 мс (закриття), очікування 520 мс; перелив `pearl-flow` 24s, `pearl-sweep-a` 20s.
- Літачок: пружина ω = 4,9, `MAX_SPEED` 1050 px/с, `TURN_RATE` 6 1/с (значення в `ProcessRoute.tsx`, не змінювати).
- Лист після відправлення: `letter-sent-in` 700ms `--envelope-ease`, друга лінія із затримкою 250ms; фон листа `letter-backdrop` = `--letter-open-duration`.

### Принципи мікровзаємодій

- Діапазон переходів інтерфейсу 150–300 мс (наявні: 200, 240, 300). Довші (500–1200 мс) лише для матеріальних ефектів скла й авторських сцен.
- Лише `transform` (`translate`, `scale`, `rotate`) та `opacity`; кольори (`color`, `background-color`, `border-color`) допустимі для станів. Не анімуй `width`, `height`, `top`, `left`, `margin`, `padding`.
- Кожен інтерактивний елемент має default, hover, focus-visible, active, disabled (поле: ще й помилка). Кольори, радіуси, відступи тільки з токенів (`CLAUDE.md`).
- Тривалості й easing бери з токенів вище; нових довільних значень не вигадуй. Довільні значення в квадратних дужках заборонені (виняток: перелік властивостей у `transition-[…]`).

## 5. Який інструмент вибирати

1. **CSS / Tailwind** за замовчуванням: hover, focus, active, перелив, паріння, поява `data-reveal`, перехід між сторінками. GSAP там, де вистачає CSS, не підключай.
2. **Web Animations API**: одноразові послідовності, що мають результат у JS (FLIP, лист, політ марки). Завжди перевіряй `matchMedia("(prefers-reduced-motion: reduce)")` у момент дії.
3. **requestAnimationFrame**: лише для безперервного стеження за прокручуванням (літачок). Не додавай нових rAF-циклів.
4. **GSAP** лише за окремого погодження і лише для потреб, яких CSS/WAAPI не покривають (складні таймлайни, ScrollTrigger, фізика). Правила:
   - Імпорт лише з `src/lib/gsap.ts` (`gsap`, `ScrollTrigger`, `useGSAP`), лише в `"use client"` компонентах, не в `layout`, `SiteShell`.
   - У React тільки `useGSAP()` зі `scope`; обробники подій обгортати в `contextSafe`; очищення робить хук.
   - `gsap.matchMedia()` з умовою `(prefers-reduced-motion: no-preference)` для всього руху.
   - Лише `transform` і `opacity`; `will-change` лише на елементах, що справді анімуються; `stagger` замість багатьох твінів; `quickTo` для частих оновлень; `ScrollTrigger.refresh()` лише при зміні розкладки.
   - Не переписувати наявні CSS/WAAPI/rAF-анімації на GSAP. Оцінка (2026-12-15): виграшу немає, анімації вже на compositor-властивостях; `MotionPathPlugin` вимагав би переписати пружинну фізику літачка й міг би змінити ритм.

## 5а. ScrollFade: поява елементів (GSAP)

Файли: `src/components/ScrollFade/ScrollFade.tsx` (контролер, підключений у `src/app/(site)/layout.tsx`; не в `SiteShell`, адмінці Keystatic чи Storybook), `src/app/fade-in.css`.

- Параметри: `opacity` 0 → 1, `duration` 0,4 с, `stagger` 0,06 с, `ease` `power1.out`; `ScrollTrigger.batch`, `start: "top 92%"`, `once: true`. Без `y`, `scale`, паралаксу, затримок. Зсув тут заборонений (на відміну від `data-reveal` у `ServiceCard`).
- Розмітка `data-fade`: `intro` (перший екран: CSS ховає до гідратації, лише `scripting: enabled` + `no-preference`; запобіжник `fade-failsafe` 3 с; контролер знімає `animation` і показує по черзі) або `scroll` (нижче екрана: у розмітці видимий; скрипт ховає лише те, що нижче екрана, і показує при прокручуванні; те, що вже видно або вище, не чіпає).
- Не став на LCP-елемент (H1, фото, обкладинку першого екрана), на предка елемента з `backdrop-filter` (скло «стрибне» в кінці; пропси `fade` у `WorkCard` і `GlassButton` ставлять атрибут на сам елемент), на авторські ефекти.
- Нові елементи (інша сторінка після навігації) підхоплює `MutationObserver`; різкий стрибок прокручування (якір, «назад») обробляє `onLeave`.
- Reduced motion: CSS не ховає, JS у `gsap.matchMedia()` не запускається, усе видно одразу. Без JS усе видно.
- Перевірка: кожен `[data-fade]` має `opacity: 1` після прокручування, стрибка до низу, навігації `next/link`, «назад» і «вперед»; LCP лишається фото.

## 6. Адаптивність

Ширини курсу: 375 (без префікса), 768 (`md:`), 1024 (`lg:`), 1440 (`xl:`, від 1280). `sm:` і `2xl:` не використовуються. Рух перевіряй на всіх чотирьох. На вузьких екранах декоративних форм менше й вони менші; розкладка `ProcessRoute` різна для `sm`, `md`, `lg`/`xl`. Hover-рух лише під `@media (hover: hover)`; на дотику сенс має нести focus/active та статичний стан. Анімація не має зсувати розкладку (CLS 0 — збережи).

## 7. Перехід між сторінками

- Лише crossfade 200 мс (`opacity`); без зсувів, масштабу, появи текстів. Файли: `src/app/page-transition.css` (підключено в `(site)/layout.tsx`, не в `globals.css`), `PageTransition` (React `ViewTransition` із ключем за `pathname`) у `SiteShell` навколо `{children}`.
- Звичайні `<a>` (меню, логотип, `Button`, `GlassButton`) перезавантажують сторінку, тому для них діє `@view-transition { navigation: auto }` (Chrome 126+, Safari 18.2+); для `next/link` (футер, `WorkCard`) діє `PageTransition`. Обидва шляхи дають той самий crossfade.
- Шапка й футер однакові на всіх сторінках, тому не рухаються. Не називай елементи `view-transition-name`: скляна шапка з `backdrop-filter` у знімку виглядає інакше.
- `prefers-reduced-motion`: `@view-transition` не вмикається, тривалості псевдоелементів 0.
- Без підтримки браузером і в адмінці Keystatic / Storybook: звичайна навігація (адмінка має власний layout без цього CSS).
- Стабільні можливості (React 19.3, Next 16, без `experimental`). Нестабільні рішення спершу узгоджуй.

## 8. prefers-reduced-motion

- Результат: декоративний рух вимкнено (нескінченні перелив і паріння зупинено, спінер статичний), переходи й польоти миттєві, контент видимий одразу (`data-reveal` → `opacity: 1`, без зсуву), уся функціональність лишається (папки, конверт, лист, марки, форми, навігація, модальні вікна). Колірні зміни без руху дозволені.
- **CSS**: блок `@media (prefers-reduced-motion: reduce)` біля кожної нової анімації (`animation: none`, `transition: none`, кінцевий стан). **Tailwind**: `motion-reduce:transition-none`, рух (як `scale-98` active) під `motion-safe:`. **JS**: `window.matchMedia("(prefers-reduced-motion: reduce)").matches` у момент дії (Web Animations, rAF, польоти марок, звук); при `reduce` без руху, лише миттєва зміна стану (приклади: `PresentationFolder.reducedMotion`, `stampGhost.flyTo`, `ProcessRoute`: літачок у кінці шляху, маркери підсвічені). **GSAP**: `gsap.matchMedia()`.
- Нова анімація без охоронця не приймається.
- Перевірка в браузері без зміни налаштувань ОС: підмінити `window.matchMedia` і переписати `(prefers-reduced-motion: reduce)` на `all` у стилях, тоді `document.getAnimations()` не має нескінченних анімацій (було 53 → 0), а `getComputedStyle(...).transitionDuration` ненульовий лише там, де це свідомо дозволено (`.footer-social`: `color`, `box-shadow`).

## 9. Продуктивність

- Базові виміри (PageSpeed Mobile, 2026-12-15): Performance 68, LCP 1,6 с, CLS 0, Accessibility 100, TBT 4 600–7 500 мс (до оптимізації).
- **Не викликай `path.getPointAtLength` у циклах без кешу.** У Chromium виклик коштує ≈0,7 мс на кривій маршруту: так було 4 490 викликів (≈2,8 с, довге завдання 3,1 с) при монтуванні на 412 px. Наявне рішення в `ProcessRoute.tsx`: кеш `pointAt` (за шляхом, `d` і довжиною) лише для дискретних кроків (форми, зупинки), точне відсіювання в `pickSpots` і пошуку зупинок (результат ідентичний, перевірено на 412, 800, 1024, 1440; 735 викликів, ≈0,6 с). У польоті на кадр ≈3 виклики (`place` і `tangent`); більше не додавай і не кешуй безперервні значення.
- Усе дороге в layout-effect вимірюй і кешуй; нові обчислення, що залежать від розмірів, роби один раз на розкладку, а не на кожну зміну стану.
- Кількість нескінченних CSS-анімацій на головній: 61 на 1440 (`glass-float` 13, `pearl-sweep` 39, `pearl-flow` 3, `service-icon-bob` 6); 58 на compositor. Не додавай нових нескінченних анімацій без потреби; кожна нова нескінченна анімація має працювати лише на `transform` і `opacity`.
- **Пауза поза екраном**: `PauseOffscreenAnimations` (у `SiteShell`) ставить нескінченні CSS-анімації на паузу, поки їхній нерухомий предок поза екраном (запас `rootMargin` 200 px), і відновлює з того ж місця (≈11–20 % вільного головного потоку). Спостерігати саму анімовану ціль не можна: відблиски й форми виходять за межі обрізання й не повернулися б. Нова анімація в нерухомому блоці підхоплюється автоматично (подія `animationstart`). У неактивній вкладці кадри зупиняє браузер.
- Не став `will-change`/`force3D` «про запас» (наявне лише на `glass-float`, `ProcessRoute`, `pfolder-track`). Не використовуй `filter: drop-shadow` усередині 3D-сцен (тільки `box-shadow`); виняток: `.envelope-front-edge`.
- Після зміни анімації перевір: збірку (`npm run build`), довгі завдання/Long Animation Frames, кількість нескінченних анімацій, reduced motion.

## 10. Видимість контенту (обов'язково)

Рух ніколи не приховує зміст назавжди.

- Контент має бути видимий без JS і до гідратації (SSR): `ServiceCard` видимий до гідратації, ховається в `pending` лише якщо нижче першого екрана, `ProcessRoute` має тексти в розмітці й зарезервовану висоту, до вимірювання панель прихована лише при `scripting: enabled`.
- При `prefers-reduced-motion` і без підтримки API контент видимий одразу.
- Після клієнтської навігації, повернення «назад» і повторного монтування стан розраховується заново (не лишай елементи в `pending`/`opacity: 0` від попереднього відвідування); `PageTransition` лише змінює прозорість на 200 мс і завжди завершується видимим станом.
- Не став `opacity: 0` як стан спокою без гарантованого переходу у видимий і без fallback.
- `data-fade="scroll"` ховає лише скрипт і лише елементи нижче екрана; `intro` має запобіжник 3 с.
- Перевірка: `data-reveal` усіх карток `shown`, `opacity: 1` після прокручування, після навігації на іншу сторінку й назад, при reduced motion.

## 11. Доступність

- Видимий `focus-visible` контур (`focus-ring`, 3px, зсув 2px) у кожного інтерактивного елемента, контраст ≥3:1; рух не єдиний носій стану (hover/active також змінюють колір чи межу).
- Вимкнене: `aria-disabled` + `disabledReason` (кнопка лишається у фокусі); завантаження: `aria-busy`.
- Декоративні шари `aria-hidden="true"`, `pointer-events: none`; форми й відблиски не перекривають текст, кнопки й поля.
- Модальні вікна: нативний `<dialog>`, закриття Escape, хрестиком і кліком поза вікном, фокус повертається на тригер; фон не прокручується.
- Звук (`paperSound.ts`, `SoundToggle`) лише після дії людини й вимкнений при `reduced`.
- Текст на поверхнях із контрастом ≥4,5:1 (таблиця в `docs/tokens.md`, 10.4); рух не змінює контраст.

## 12. Чекліст перед додаванням або зміною руху

1. Чи потрібен рух? Чи не нове це ефект (поява тексту, випливання карток, паралакс)? Якщо так, спершу погодь.
2. Чи не торкається він авторських анімацій розділу 2? Якщо так, без погодження не змінюй.
3. Токени тривалості й easing з розділу 4; лише `transform` і `opacity`; для UI 150–300 мс.
4. Інструмент за розділом 5; GSAP тільки через `src/lib/gsap.ts`.
5. Охоронець reduced motion (розділ 8); перевірено емуляцією.
6. Контент видимий без JS, при reduced motion і після навігації/повернення (розділ 10).
7. Нескінченна анімація: лише compositor-властивості, підпадає під `PauseOffscreenAnimations`.
8. Перевірка на 375, 768, 1024, 1440; CLS не погіршено; `npm run build`, `npm run lint`.
9. Оновити Storybook, `docs/design-system.md`, `CLAUDE.md` і цей скіл, якщо додано або змінено рух.
10. Коміт і пуш у `main` лише за погодженням з авторкою (`CLAUDE.md`, «Робота з Git»).

## 13. Фінальний тест скіла (ДЗ7, 2026-12-15)

Метод: тимчасова сторінка `(site)/motion-test` (8 нових карток у двох групах за `min-h-screen`, один `intro`-підпис, посилання `next/link` на `/about`), розмітка лише `data-fade` за розділом 5а, токени наявні. Нового коду руху не додавалося: працював наявний `ScrollFade`. Dev-сервер, вбудований браузер. Сторінку й усі пов'язані зміни видалено, у репозиторій і на живий сайт вона не потрапила.

| Перевірка | Результат |
|---|---|
| Правила Warm Pearl Glass Motion | Так: GSAP лише через `src/lib/gsap.ts`, `useGSAP`, `gsap.matchMedia()`; лише `opacity`; без зсуву, масштабу, паралаксу; авторські анімації не чіпано |
| Тривалість і easing | Картка 0 → 1 за 363–405 мс (норма 400 мс), крива `power1.out` (опукла: на ≈190 мс ≈0,8) |
| Послідовність | Початки появи в чотирьох картках групи: +0, +30, +100, +165 мс. Кроку 60 мс відповідає, з похибкою знімання: вбудована панель давала ≈11 кадрів/с (23 кадри за 2 с) |
| Поява при прокручуванні | До прокручування всі 8 карток `opacity: 0`, `intro` видимий; кожна група з'являється, коли підходить до `top 92%`; після стрибка до низу всі `1` |
| Навігація й «назад» | Після `next/link` на `/about` усі `[data-fade]` (4) стали `1` після прокручування; «назад» на тест: усі 8 карток `1`, позиція прокручування відновлена; повторна прокрутка нічого не ховає |
| `prefers-reduced-motion` | Емуляція за розділом 8 (підміна `matchMedia` + переписані умови в CSS): картки `1` з першого кадру і під час прокручування, JS-тригери не створюються, `intro` без `animation`, `opacity: 1` |
| Горизонтальне переповнення | 375, 768, 1024, 1440: `scrollWidth` = `clientWidth` (375, 753, 1009, 1425; різниця до ширини вікна — смуга прокручування), переповнення немає |

Зауваження:
- Помилка консолі dev-режиму «A tree hydrated but some attributes of the server rendered HTML didn't match» є і на наявній `/about`, тож не пов'язана з тестовим блоком і `ScrollFade`; не виправлялась (поза межами тесту).
- Точність вимірювання кроку 60 мс обмежена частотою кадрів панелі; параметри в коді `ScrollFade.tsx` (`DURATION` 0,4, `STAGGER` 0,06, `ease` `power1.out`) відповідають розділу 5а.
- Висновок: правила скіла виконуються, нових відхилень немає.
