import { useId } from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import Image from "next/image";
import icon from "@/assets/about-icon.webp";
import embroidery from "@/assets/about-embroidery.webp";

const docs = `
> **Актуально:** затверджена композиція, реалізована в \`AboutCreativity.tsx\` (\`docs/design-system.md\`, 8.2).

**Остаточно погоджена композиція й анімація** секції **/about → «Творчість — частина мого життя»** (2026-12-05), застосована в \`AboutCreativity\`; правила й розміри зафіксовані в \`docs/design-system.md\`, 8.2. Попередні ітерації (варіанти A, B, C) лишаються в історії \`Prototypes/About Creativity Variants\`.

- **Основна панель** \`bg-pearl-light\` із кромкою \`glass-edge\`, легкою тінню \`shadow-contact-form\` і приглушеним градієнтом (milk 15 %), нерухома.
- **Дві напівпрозорі площини** позаду (rose і milk, 60 %), різного розміру, нахили −5° і +7°, виступають із різних боків; нерухомі.
- **Три великі скляні фігури**: коло вгорі справа, квадрат унизу зліва (на 15 % менший за першу версію), трикутник унизу справа. Кожна з кромкою, внутрішніми відблисками, верхнім блиском і перламутровим відблиском.
- **Паріння лише в трьох фігур**: наявні \`glass-float-2\` (коло, 7,5 с), \`glass-float-4\` (квадрат, 6,8 с), \`glass-float-1\` (трикутник, 6 с) із різними затримками, амплітуда 6–10 px, як у \`Hero\`. Панель, площини, фото й текст нерухомі. \`prefers-reduced-motion\` вимикає рух.

Фото, тексти, розкладка й адаптивність як у \`AboutCreativity\`. Лише токени Warm Pearl Glass.

Перегляд: **Desktop 1440**, **Mobile 375**.
`;

const meta = {
  title: "Prototypes/About Creativity Refined",
  parameters: { layout: "fullscreen", docs: { description: { component: docs } } },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const works = [
  {
    caption: "Іконопис",
    src: icon,
    alt: "Процес написання ікони: рука з пензлем працює над образом на золотому тлі, на авторці вишиванка",
  },
  {
    caption: "Вишивання",
    src: embroidery,
    alt: "Процес вишивання хрестиком картини з конями на рамці, поруч схема, авторка в окулярах",
  },
];


/** Контур трикутника з заокругленими кутами (як у FloatingShapes), viewBox 100×100. */
const trianglePath =
  "M47.6 16.8Q50 12 52.4 16.8L87.6 79.2Q90 84 84.8 84L15.2 84Q10 84 12.4 79.2Z";
type Tone = "rose" | "terracotta" | "milk" | "powder";

/**
 * Об'ємна скляна форма: glass-shape-* (напівпрозорий градієнт 135°, світла кромка, внутрішні відблиски)
 * + верхній блиск glass-gloss і перламутровий відблиск glass-sheen-card. Статична, без hover.
 */
function Glass({ tone, className, soft = false }: { tone: Tone; className: string; soft?: boolean }) {
  return (
    <div className={`glass-shape glass-shape-${tone} absolute overflow-hidden ${soft ? "opacity-60" : "opacity-90"} ${className}`}>
      <div className="absolute inset-0 bg-glass-sheen-card" />
      <div className="absolute inset-x-0 top-0 h-1/2 bg-glass-gloss" />
    </div>
  );
}

/** Трикутник із м'якими кутами: той самий контур і градієнт powder, що в FloatingShapes, плюс верхній блиск. Статичний. */
function GlassTriangle({ className }: { className: string }) {
  const id = useId();
  return (
    <svg viewBox="0 0 100 100" className={`glass-shape-triangle opacity-90 ${className}`}>
      <defs>
        <linearGradient id={`${id}-fill`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" style={{ stopColor: "var(--color-brand-powder)", stopOpacity: 0.5 }} />
          <stop offset="1" style={{ stopColor: "var(--color-brand-milk)", stopOpacity: 0.3 }} />
        </linearGradient>
        <linearGradient id={`${id}-gloss`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: "var(--color-brand-milk)", stopOpacity: 0.55 }} />
          <stop offset="0.6" style={{ stopColor: "var(--color-brand-milk)", stopOpacity: 0 }} />
        </linearGradient>
      </defs>
      <path d={trianglePath} fill={`url(#${id}-fill)`} stroke="var(--color-glass-edge)" strokeWidth="1.5" strokeLinejoin="round" />
      <path d={trianglePath} fill={`url(#${id}-gloss)`} />
    </svg>
  );
}

/**
 * Три великі скляні форми позаду панелі (асиметрично, не в ряд): перламутрове коло вгорі справа,
 * великий нахилений квадрат унизу зліва, напівприхований трикутник за правою частиною панелі.
 * Статичні, контур панелі не повторюють.
 */
function BackShapes() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      {/* дві великі напівпрозорі площини різного розміру: −5° (виступає ліворуч і вгору), +7° (праворуч і вниз) */}
      <Glass soft tone="rose" className="-left-4 -top-4 bottom-20 right-6 -rotate-5 rounded-card md:-left-8 md:-top-6 md:bottom-28 md:right-16 xl:-left-12 xl:-top-8 xl:bottom-40 xl:right-32" />
      <Glass soft tone="milk" className="-right-4 bottom-6 left-16 top-24 rotate-7 rounded-card md:-right-8 md:bottom-12 md:left-32 md:top-32 xl:-right-12 xl:bottom-24 xl:left-64 xl:top-40" />
      <Glass tone="rose" className="glass-float glass-float-2 -right-4 -top-8 size-24 rounded-full md:-right-8 md:-top-14 md:size-44 xl:-right-14 xl:-top-20 xl:size-60" />
      <Glass tone="terracotta" className="glass-float glass-float-4 -bottom-2 -left-4 size-20.5 -rotate-12 rounded-card md:-bottom-6 md:-left-8 md:size-37.5 xl:-bottom-10 xl:-left-12 xl:size-54.5" />
      <GlassTriangle className="glass-float glass-float-1 absolute -bottom-4 right-6 size-24 rotate-12 md:right-14 md:size-44 xl:-bottom-8 xl:right-1/6 xl:size-60" />
    </div>
  );
}

/** Світлові акценти всередині панелі: під вмістом, обрізані краєм панелі. */
function PanelLight() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-card">
      {/* м'якший градієнт: milk 35 % зверху Pearl Light */}
      <div className="absolute inset-0 bg-brand-milk opacity-15" />
      <div className="absolute -left-10 -top-10 size-48 rounded-full bg-brand-milk opacity-80 blur-3xl md:size-72" />
      <div className="absolute -bottom-12 -right-8 size-40 rounded-full bg-brand-terracotta opacity-15 blur-3xl md:size-64" />
    </div>
  );
}

function Creativity() {
  return (
    <div className="relative overflow-x-clip bg-canvas px-4 py-12 font-body text-ink md:px-8 md:py-16 lg:px-10 xl:px-20">
      <div className="mx-auto w-full max-w-page">
        <div className="relative isolate pb-10 md:pb-16 xl:pb-28">
          <BackShapes />
          <section
            aria-labelledby="creativity-refined"
            className="relative flex flex-col gap-6 rounded-card border border-glass-edge bg-pearl-light p-4 shadow-contact-form md:gap-8 md:p-6"
          >
            <PanelLight />
            <h2
              id="creativity-refined"
              className="relative font-heading text-h2 text-ink md:text-h2-md lg:text-h2-lg xl:text-h2-xl"
            >
              Творчість — частина мого життя
            </h2>
            <div className="relative flex flex-col gap-6 md:gap-8 lg:grid lg:grid-cols-5 lg:items-start lg:gap-columns xl:gap-columns-xl">
              <div className="flex flex-col gap-4 lg:col-span-2">
                <p className="text-lead text-brand-chestnut">
                  Моя любов до творчості почалася задовго до знайомства з
                  UX/UI-дизайном. Захоплююся іконописом, вишивкою, українською
                  культурою та історією.
                </p>
                <p className="text-lead text-brand-chestnut">
                  Мені подобається спостерігати, як із кольорів, ліній і
                  маленьких деталей народжується щось цілісне й красиве.
                  Творчість навчила мене терпіння, уважності та вміння бачити
                  красу в деталях.
                </p>
                <p className="text-lead text-brand-chestnut">
                  Сьогодні я відкриваю для себе нові можливості цифрового
                  дизайну, у якому можу поєднувати естетику, логіку та користь
                  для людей.
                </p>
              </div>
              <div className="grid grid-cols-1 justify-items-center gap-4 md:grid-cols-2 md:justify-items-stretch md:gap-5 lg:col-span-3 lg:gap-6">
                {works.map(({ caption, src, alt }) => (
                  <figure key={caption} className="flex w-full max-w-work flex-col gap-2 md:max-w-none">
                    <div className="rounded-card shadow-pearl-panel ring-1 ring-glass-edge">
                      <div className="relative aspect-3/4 w-full overflow-hidden rounded-card">
                        <Image
                          src={src}
                          alt={alt}
                          fill
                          sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 280px"
                          className="object-cover object-center"
                        />
                      </div>
                    </div>
                    <figcaption className="text-card-caption text-brand-chocolate">{caption}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

export const Desktop1440: Story = {
  globals: { viewport: { value: "desktop1440", isRotated: false } },
  render: () => <Creativity />,
};
export const Mobile375: Story = {
  globals: { viewport: { value: "mobile375", isRotated: false } },
  render: () => <Creativity />,
};
