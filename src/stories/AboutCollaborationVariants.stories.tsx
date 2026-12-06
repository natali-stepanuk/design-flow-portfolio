import type { ReactNode } from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { GlassButton } from "@/components/GlassButton/GlassButton";

const docs = `
> **ЗАСТАРІЛИЙ ПРОТОТИП (аудит 2026-12-06).** Затверджено й реалізовано варіант A (\`AboutCollaboration.tsx\`, 8.3); варіант B відхилений. Збережено як історія пошуку, нічого не видалено.

**Два варіанти художнього оформлення** завершальної секції **/about → «Відкрита до нових проєктів»** (2026-12-05). **Варіант A погоджено й застосовано** в \`AboutCollaboration\` (\`docs/design-system.md\`, 8.3; стилі переливу \`.pearl-sheen-*\` у \`globals.css\`). Варіант B лишається як історія пошуку.

Тексти, типографіка, порядок (H2 → два абзаци у дві колонки від 1024 → кнопка) і адаптивність збережені. Кнопка: наявний \`GlassButton\` (\`pill\`, \`pearl\`) без змін, веде на \`/contact\`. Лише токени Warm Pearl Glass, нових кольорів, тіней і значень немає.

- **Варіант A — елегантна перламутрова панель.** \`bg-pearl-light\`, лише тонка світла скляна кромка \`glass-edge\` (темного контуру немає), внутрішній відблиск (верхній \`glass-gloss\`, світіння milk зліва зверху, легке terracotta знизу справа), м'яка об'ємна тінь \`shadow-pearl-panel\`. Делікатний повільний перламутровий перелив: смуги milk/champagne на keyframes навігації \`pearl-sweep-a/b\` (цикли 24 і 32 с), без темних смуг, тому контраст тексту не падає. \`prefers-reduced-motion\` зупиняє перелив. Без геометрії.
- **Варіант B — скляна асиметрична композиція.** Та сама панель з делікатним світінням (легша тінь \`shadow-contact-form\`) і дві великі напівпрозорі скляні форми позаду: перламутрове коло \`rose\` вгорі справа й нахилений закруглений квадрат \`terracotta\` унизу зліва. Різні розміри й характер, вони виступають із протилежних боків за край панелі, текст і кнопку не перекривають. Паріння лише в форм: наявні \`glass-float-2\` (коло) і \`glass-float-4\` (квадрат), різні цикли й фази. Стопки карток немає. \`prefers-reduced-motion\` вимикає рух.

Контраст: Chocolate (H2) і Chestnut (текст) на Pearl Light, мін. 7:1 (\`docs/tokens.md\`, 10.4); текст лежить лише на панелі, форми під нею.

Перегляд: **Desktop 1440**, **Mobile 375**.
`;

const meta = {
  title: "Prototypes/About Collaboration Variants",
  parameters: { layout: "fullscreen", docs: { description: { component: docs } } },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

type Tone = "rose" | "terracotta";

/** Об'ємна скляна форма: glass-shape-* + верхній блиск + перламутровий відблиск. */
function Glass({ tone, className }: { tone: Tone; className: string }) {
  return (
    <div className={`glass-shape glass-shape-${tone} absolute overflow-hidden opacity-90 ${className}`}>
      <div className="absolute inset-0 bg-glass-sheen-card" />
      <div className="absolute inset-x-0 top-0 h-1/2 bg-glass-gloss" />
    </div>
  );
}

/** Дві великі форми позаду панелі, у протилежних за характером місцях; контур панелі не повторюють. */
function BackShapes() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      <Glass
        tone="rose"
        className="glass-float glass-float-2 -right-4 -top-8 size-24 rounded-full md:-right-8 md:-top-12 md:size-40 xl:-right-12 xl:-top-16 xl:size-56"
      />
      <Glass
        tone="terracotta"
        className="glass-float glass-float-4 -bottom-6 -left-4 size-20 -rotate-12 rounded-card md:-bottom-8 md:-left-8 md:size-36 xl:-bottom-12 xl:-left-12 xl:size-48"
      />
    </div>
  );
}

/** Світлові акценти всередині панелі: під вмістом, обрізані краєм панелі. */
function PanelLight({ gloss = false, shimmer = false }: { gloss?: boolean; shimmer?: boolean }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-card">
      <div className="absolute inset-0 bg-brand-milk opacity-15" />
      <div className="absolute -left-10 -top-10 size-48 rounded-full bg-brand-milk opacity-80 blur-3xl md:size-72" />
      <div className="absolute -bottom-12 -right-8 size-40 rounded-full bg-brand-terracotta opacity-15 blur-3xl md:size-64" />
      {gloss ? <div className="absolute inset-x-0 top-0 h-1/3 bg-glass-gloss opacity-40" /> : null}
      {shimmer ? (
        <>
          <div className="pearl-sheen-layer pearl-sheen-a" />
          <div className="pearl-sheen-layer pearl-sheen-b" />
        </>
      ) : null}
    </div>
  );
}

function Content({ id }: { id: string }) {
  return (
    <>
      <h2
        id={id}
        className="relative font-heading text-h2 text-ink md:text-h2-md lg:text-h2-lg xl:text-h2-xl"
      >
        Відкрита до нових проєктів
      </h2>
      <div className="relative flex w-full flex-col gap-4 lg:grid lg:grid-cols-2 lg:items-start lg:gap-columns xl:gap-columns-xl">
        <p className="text-lead text-brand-chestnut">
          Буду рада співпраці з малим бізнесом, стартапами, досвідченими
          дизайнерами та невеликими командами.
        </p>
        <p className="text-lead text-brand-chestnut">
          Віддаю перевагу дистанційній проєктній роботі, відкритому спілкуванню
          та спільному пошуку рішень. Ціную взаємну повагу, відповідальність і
          можливість створювати щось корисне разом.
        </p>
      </div>
      <GlassButton href="/contact" shape="pill" pearl className="relative w-full md:w-auto">
        Обговорити проєкт
      </GlassButton>
    </>
  );
}

function Page({ children }: { children: ReactNode }) {
  return (
    <div className="relative overflow-x-clip bg-canvas px-4 py-12 font-body text-ink md:px-8 md:py-16 lg:px-10 xl:px-20">
      <div className="mx-auto w-full max-w-page">{children}</div>
    </div>
  );
}

function VariantA() {
  return (
    <Page>
      <section
        aria-labelledby="collab-a"
        className="relative isolate flex flex-col items-start gap-6 rounded-card border border-glass-edge bg-pearl-light p-4 shadow-pearl-panel md:gap-8 md:p-6 xl:p-8"
      >
        <PanelLight gloss shimmer />
        <Content id="collab-a" />
      </section>
    </Page>
  );
}

function VariantB() {
  return (
    <Page>
      <div className="relative isolate pb-8 md:pb-12 xl:pb-16">
        <BackShapes />
        <section
          aria-labelledby="collab-b"
          className="relative flex flex-col items-start gap-6 rounded-card border border-glass-edge bg-pearl-light p-4 shadow-contact-form md:gap-8 md:p-6 xl:p-8"
        >
          <PanelLight />
          <Content id="collab-b" />
        </section>
      </div>
    </Page>
  );
}

export const VariantADesktop1440: Story = {
  name: "A · Desktop 1440",
  globals: { viewport: { value: "desktop1440", isRotated: false } },
  render: () => <VariantA />,
};
export const VariantAMobile375: Story = {
  name: "A · Mobile 375",
  globals: { viewport: { value: "mobile375", isRotated: false } },
  render: () => <VariantA />,
};
export const VariantBDesktop1440: Story = {
  name: "B · Desktop 1440",
  globals: { viewport: { value: "desktop1440", isRotated: false } },
  render: () => <VariantB />,
};
export const VariantBMobile375: Story = {
  name: "B · Mobile 375",
  globals: { viewport: { value: "mobile375", isRotated: false } },
  render: () => <VariantB />,
};
