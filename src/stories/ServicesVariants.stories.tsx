import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import {
  DiscussButton,
  Page,
  SERVICES_CTA_TEXT,
  SERVICES_LEAD,
  SERVICES_TITLE,
  SectionTitle,
  ServiceIcon,
  services,
  trackPointer,
  useReveal,
} from "./servicesParts";

const docs = `
**Чотири варіанти оформлення секції «Послуги»** (\`#services\`, 2026-12-05). Це **прототипи**: на головну не перенесено, \`Services.tsx\` і інші секції не змінено, нічого не закомічено.

Спільне для всіх: H2 «Чим можу допомогти вашому бізнесу», підзаголовок, шість карток (семантичний список \`ul\`, картки інформаційні), під ними «Маєте ідею? Давайте обговоримо її!» і \`GlassButton\` (\`pill\`, \`pearl\`) у \`ContactModal\` (правило «усі кнопки "Обговорити проєкт" відкривають ContactModal»). Golos Text, **назви карток 500**, опис 400. Розкладка: **1 колонка (375) → 2×3 (768) → 3×2 (від 1024)**. Іконки одна родина: шість об'ємних багатошарових іконок (ґрунтова тінь, задня площина powder → clay, скляне тіло milk → champagne з відблиском, акцентний шар terracotta → clay), при hover шари розходяться по глибині, у спокої іконки ледь помітно паряться. Картки з'являються по черзі при прокрутці. Лише токени Warm Pearl Glass; нових кольорів і тіней немає; keyframes і допоміжні стилі лише в \`services-variants.css\` поруч з історією.

- **A — «Перламутрові плитки».** Світла, повітряна: заголовок по центру, шість скляних плиток (\`glass-fill\`, рамка champagne, \`shadow-glass-card\`) прямо на canvas, теплі розмиті плями позаду. Hover: підйом −4 px, прохід світла, іконка «розкривається».
- **B — «Хвиля».** Редакційна: заголовок ліворуч, підзаголовок праворуч; картки зі східцями (середня колонка нижче на 32 px, на планшеті права), великі іконки **виступають за верхню кромку** картки, великі напівпрозорі номери 01–06, картки на \`bg-pearl-light\`. Заклик — довга пілюля з повільним переливом (\`.pearl-sheen-*\`).
- **C — «Скляна сцена».** Усе зібране на одній рожево-шампанській сцені (\`bg-rose-champagne\`): заголовок, плитки й заклик лежать на внутрішніх плашках \`glass-fill-strong\` (текст не на градієнті), іконки в круглих «куполах», позаду сцени паріють скляне коло й квадрат. Hover: світлова пляма йде за курсором.

- **D — комбінований (A + виступні іконки з B).** Рівна симетрична сітка й центрований заголовок з A; великі іконки (96 px) частково виступають за верхню кромку картки; без нумерації й без спільної підкладки. Іконки: у спокої повільне паріння (7 с); при hover/фокусі задня площина виходить уперед (над символом, прозора ≈40 %), а акцентний шар і скляне тіло відступають углиб з невеликим поворотом, ~0,9 с, після відведення курсора плавне повернення. Текст і картки не зміщуються (рухається лише SVG). Автоматичний перелив поверхні: «.pearl-sheen-a/b» (24 і 32 с, keyframes навігації) з різним зсувом фази в кожної картки.

Контраст: Chocolate (H2, назви) і Chestnut (опис) на milk / Pearl Light / \`glass-fill-strong\`, мін. 7:1 (\`docs/tokens.md\`, 10.4). Без hover (сенсор) усе видно; \`prefers-reduced-motion\` вимикає паріння, появу, прохід світла, пляму й перелив.

Перегляд: **Desktop 1440**, **Laptop 1024**, **Tablet 768**, **Mobile 375**.
`;

const meta = {
  title: "Prototypes/Services Variants",
  parameters: { layout: "fullscreen", docs: { description: { component: docs } } },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const grid = "grid gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-3";
const titleCls = "font-heading text-card-title font-medium text-ink";
const textCls = "text-menu font-normal text-brand-chestnut";

/* ---------- A. Перламутрові плитки ---------- */

function ServicesA() {
  const ref = useReveal<HTMLElement>();
  return (
    <section
      ref={ref}
      id="services"
      aria-labelledby="services-title-a"
      className="relative isolate flex flex-col gap-8 md:gap-12"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 hidden md:block">
        <div className="absolute left-1/2 top-0 size-72 -translate-x-1/2 rounded-full bg-brand-powder opacity-30 blur-3xl" />
        <div className="absolute -right-12 top-1/2 size-72 rounded-full bg-brand-champagne opacity-60 blur-3xl" />
      </div>
      <header className="mx-auto flex max-w-text flex-col items-center gap-3 text-center">
        <SectionTitle id="services-title-a">{SERVICES_TITLE}</SectionTitle>
        <p className="text-lead text-brand-chestnut">{SERVICES_LEAD}</p>
      </header>
      <ul className={grid}>
        {services.map((s, i) => (
          <li
            key={s.title}
            style={{ "--i": i } as React.CSSProperties}
            className="svc-card svc-reveal svc-lift svc-sheen relative isolate flex flex-col gap-4 overflow-hidden rounded-card border border-brand-champagne bg-glass-fill p-6 shadow-glass-card"
          >
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-1/3 bg-glass-gloss opacity-40" />
            <div aria-hidden="true" className="pointer-events-none absolute -left-8 -top-8 size-32 rounded-full bg-brand-powder opacity-30 blur-3xl" />
            <ServiceIcon name={s.icon} className="svc-icon-bob relative z-10 size-16" />
            <div className="relative z-10 flex flex-col gap-2">
              <h3 className={titleCls}>{s.title}</h3>
              <p className={textCls}>{s.text}</p>
            </div>
          </li>
        ))}
      </ul>
      <div className="flex flex-col items-center gap-4 text-center">
        <p className="font-heading text-card-title font-medium text-ink">{SERVICES_CTA_TEXT}</p>
        <DiscussButton className="w-full md:w-auto" />
      </div>
    </section>
  );
}

/* ---------- B. Хвиля ---------- */

function ServicesB() {
  const ref = useReveal<HTMLElement>();
  return (
    <section
      ref={ref}
      id="services"
      aria-labelledby="services-title-b"
      className="relative isolate flex flex-col gap-8 md:gap-12"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 hidden lg:block">
        <div className="absolute -left-16 top-1/3 size-72 rounded-full bg-brand-champagne opacity-60 blur-3xl" />
        <div className="absolute -right-8 bottom-24 size-64 rounded-full bg-brand-powder opacity-30 blur-3xl" />
      </div>
      <header className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between lg:gap-columns xl:gap-columns-xl">
        <SectionTitle id="services-title-b" className="lg:shrink-0">
          {SERVICES_TITLE}
        </SectionTitle>
        <p className="text-lead text-brand-chestnut lg:max-w-contact">{SERVICES_LEAD}</p>
      </header>
      <ul className={`${grid} mt-6 items-start gap-y-8 md:gap-y-8`}>
        {services.map((s, i) => {
          const tablet = i % 2 === 1 ? "md:mt-8" : "md:mt-0";
          const desktop = i % 3 === 1 ? "lg:mt-8" : "lg:mt-0";
          return (
            <li
              key={s.title}
              style={{ "--i": i } as React.CSSProperties}
              className={`svc-card svc-reveal svc-lift relative isolate rounded-card border border-glass-edge bg-pearl-light px-6 pb-6 pt-0 shadow-contact-form ${tablet} ${desktop}`}
            >
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-card">
                <div className="absolute inset-0 bg-brand-milk opacity-15" />
                <div className="absolute -left-8 -top-8 size-40 rounded-full bg-brand-milk opacity-80 blur-3xl" />
                <div className="absolute -bottom-10 -right-8 size-32 rounded-full bg-brand-terracotta opacity-15 blur-3xl" />
                <div className="absolute inset-x-0 top-0 h-1/3 bg-glass-gloss opacity-40" />
                <span className="svc-num absolute right-4 top-3 font-heading text-h1-xl font-bold text-brand-clay opacity-25">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <ServiceIcon name={s.icon} className="svc-icon-bob relative z-10 -mt-6 size-20" />
              <div className="relative z-10 mt-3 flex flex-col gap-2">
                <h3 className={titleCls}>{s.title}</h3>
                <p className={textCls}>{s.text}</p>
              </div>
            </li>
          );
        })}
      </ul>
      <div className="relative isolate flex flex-col gap-4 overflow-hidden rounded-card border border-glass-edge bg-pearl-light p-6 shadow-pearl-panel md:p-6 lg:flex-row lg:items-center lg:justify-between lg:rounded-pill lg:py-4 lg:pl-8 lg:pr-4">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-brand-milk opacity-15" />
          <div className="pearl-sheen-layer pearl-sheen-a" />
          <div className="pearl-sheen-layer pearl-sheen-b" />
        </div>
        <p className="relative font-heading text-card-title font-medium text-ink">{SERVICES_CTA_TEXT}</p>
        <DiscussButton className="relative w-full lg:w-auto" />
      </div>
    </section>
  );
}

/* ---------- C. Скляна сцена ---------- */

function ServicesC() {
  const ref = useReveal<HTMLElement>();
  const plate = "rounded-card border border-glass-edge bg-glass-fill-strong";
  return (
    <section ref={ref} id="services" aria-labelledby="services-title-c" className="relative isolate">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="glass-shape glass-shape-rose glass-float glass-float-2 absolute -right-4 -top-8 size-24 overflow-hidden rounded-full opacity-90 md:-right-8 md:-top-12 md:size-40 xl:-top-16 xl:size-56">
          <div className="absolute inset-0 bg-glass-sheen-card" />
          <div className="absolute inset-x-0 top-0 h-1/2 bg-glass-gloss" />
        </div>
        <div className="glass-shape glass-shape-terracotta glass-float glass-float-4 absolute -bottom-6 -left-4 size-20 -rotate-12 overflow-hidden rounded-card opacity-90 md:-bottom-8 md:-left-8 md:size-36 xl:-bottom-12 xl:size-48">
          <div className="absolute inset-0 bg-glass-sheen-card" />
          <div className="absolute inset-x-0 top-0 h-1/2 bg-glass-gloss" />
        </div>
      </div>
      <div className="relative isolate flex flex-col gap-4 rounded-card border border-glass-edge bg-rose-champagne p-4 shadow-pearl-panel md:gap-6 md:p-6 xl:p-8">
        <header className={`${plate} flex flex-col gap-3 p-6 md:items-center md:text-center`}>
          <SectionTitle id="services-title-c">{SERVICES_TITLE}</SectionTitle>
          <p className="text-lead text-brand-chestnut md:max-w-text">{SERVICES_LEAD}</p>
        </header>
        <ul className={grid}>
          {services.map((s, i) => (
            <li
              key={s.title}
              style={{ "--i": i } as React.CSSProperties}
              onPointerMove={trackPointer}
              className={`svc-card svc-reveal svc-lift svc-spot relative isolate flex flex-col items-center gap-4 overflow-hidden p-6 text-center shadow-glass-card ${plate}`}
            >
              <div className="svc-icon-bob relative z-10 grid size-20 place-items-center rounded-full border border-glass-edge bg-pearl-light shadow-glass-card">
                <div aria-hidden="true" className="pointer-events-none absolute inset-x-2 top-0 h-1/2 rounded-t-full bg-glass-gloss opacity-70" />
                <ServiceIcon name={s.icon} className="relative size-12" />
              </div>
              <div className="relative z-10 flex flex-col gap-2">
                <h3 className={titleCls}>{s.title}</h3>
                <p className={textCls}>{s.text}</p>
              </div>
            </li>
          ))}
        </ul>
        <div className={`${plate} svc-reveal flex flex-col items-center gap-4 p-6 text-center md:flex-row md:justify-between md:text-left`}>
          <p className="font-heading text-card-title font-medium text-ink">{SERVICES_CTA_TEXT}</p>
          <DiscussButton className="w-full md:w-auto" />
        </div>
      </div>
    </section>
  );
}

/* ---------- D. Перламутрові плитки + виступні іконки ---------- */

function ServicesD() {
  const ref = useReveal<HTMLElement>();
  return (
    <section
      ref={ref}
      id="services"
      aria-labelledby="services-title-d"
      className="relative isolate flex flex-col gap-8 md:gap-12"
    >
      <header className="flex flex-col gap-4 lg:gap-5 xl:gap-6">
        <SectionTitle id="services-title-d">{SERVICES_TITLE}</SectionTitle>
        <p className="max-w-text text-pretty text-lead text-brand-chestnut">{SERVICES_LEAD}</p>
      </header>
      <ul className="mt-8 grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => (
          <li
            key={s.title}
            style={{ "--i": i } as React.CSSProperties}
            className="svc-card svc-reveal relative isolate svc-card-d rounded-card border border-brand-champagne bg-glass-fill p-6 shadow-glass-card"
          >
            <div aria-hidden="true" className="svc-clip pointer-events-none absolute inset-0 overflow-hidden rounded-card">
              <div className="absolute inset-x-0 top-0 h-1/3 bg-glass-gloss opacity-40" />
              <div className="absolute -bottom-10 -right-8 size-32 rounded-full bg-brand-powder opacity-30 blur-3xl" />
              <div className="pearl-sheen-layer pearl-sheen-a" style={{ animationDelay: `${-i * 5}s` }} />
              <div className="pearl-sheen-layer pearl-sheen-b" style={{ animationDelay: `${-i * 7}s` }} />
              <div className="svc-glare" />
            </div>
            <ServiceIcon depth name={s.icon} className="svc-icon-bob-d relative z-10 -mt-14 size-24" />
            <div className="relative z-10 mt-4 flex flex-col gap-2">
              <h3 className={titleCls}>{s.title}</h3>
              <p className={textCls}>{s.text}</p>
            </div>
          </li>
        ))}
      </ul>
      <div className="flex flex-col items-center gap-4 text-center">
        <p className="font-heading text-card-title font-medium text-ink">{SERVICES_CTA_TEXT}</p>
        <DiscussButton className="w-full md:w-auto" />
      </div>
    </section>
  );
}

const wrap = (node: React.ReactNode) => <Page>{node}</Page>;

/** Світлі скляні плитки прямо на canvas, заголовок по центру. */
export const A_PearlTiles: Story = { name: "A · Перламутрові плитки", render: () => wrap(<ServicesA />) };

/** Редакційна «хвиля»: східці, іконки за кромкою картки, великі номери, заклик-пілюля. */
export const B_Wave: Story = { name: "B · Хвиля", render: () => wrap(<ServicesB />) };

/** Одна рожево-шампанська сцена з плашками, куполами-іконками й скляними формами позаду. */
export const C_GlassStage: Story = { name: "C · Скляна сцена", render: () => wrap(<ServicesC />) };

/** Комбінований: симетрична сітка A, великі виступні іконки з B, глибина іконок при hover, автоматичний перелив карток. */
export const D_Combined: Story = { name: "D · Комбінований", render: () => wrap(<ServicesD />) };
