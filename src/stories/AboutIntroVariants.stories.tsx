import type { ReactNode } from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import Image from "next/image";
import intro from "@/assets/about-intro.webp";

const docs = `
> **ЗАСТАРІЛИЙ ПРОТОТИП (аудит 2026-12-06).** Затверджено й реалізовано варіант B (\`AboutIntro.tsx\`, \`docs/design-system.md\`, 8.1); варіанти A і C відхилені. Збережено як історія пошуку, нічого не видалено.

Три варіанти художнього оформлення першої секції **/about** «Давайте познайомимося ближче». Лише прототипи в Storybook: живий сайт не змінено, нічого не закомічено.

Розкладка, тексти, фото (3:4, ширини 240 / 260 / 280 / 340), типографіка й відступи **ті самі, що в \`AboutIntro\`**. Змінюється лише декор за фото й навколо нього. Лише токени Warm Pearl Glass: скляні форми \`.glass-shape*\` (rose, terracotta, milk, powder), теплі розмиті плями \`brand-powder\` / \`brand-champagne\`, паріння \`.glass-float\` (вимикається з \`prefers-reduced-motion\`). Усі декоративні шари \`aria-hidden\`, \`pointer-events: none\`; обличчя й текст не перекриті (форми лежать за фото або в нижніх кутах поза обличчям).

- **A. Перламутрова арка**: подвійна арка (rose + milk) за фото й три невеликі об'ємні форми по діагоналі.
- **B. Скляні шари**: два нахилені скляні аркуші за фото з різним нахилом, два фронтальні скляні елементи в нижніх кутах поверх фото (розмиття дає глибину).
- **C. Асиметрія**: велике terracotta-коло, середній закруглений квадрат, мала арка, мале й крихітне коло різного розміру й характеру, зміщені по діагоналі.

Перегляд: історії **Desktop 1440** і **Mobile 375** кожного варіанта, а також **Comparison** (усі шість поруч). **Затверджено варіант B** (2026-12-05): застосований у \`AboutIntro\`, зафіксований у \`docs/design-system.md\`, 8.1. A і C лишаються як історія пошуку.
`;

const meta = {
  title: "Prototypes/About Intro Variants",
  parameters: { layout: "fullscreen", docs: { description: { component: docs } } },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const deco = "pointer-events-none absolute inset-0";

/** Варіант A: перламутрова арка за портретом і делікатні об'ємні форми. */
function DecorA() {
  return (
    <>
      <div aria-hidden="true" className={deco}>
        <div className="absolute -inset-6 rounded-full bg-brand-powder opacity-30 blur-3xl" />
        {/* подвійна арка: зовнішня rose, внутрішня milk */}
        <div className="glass-shape glass-shape-rose absolute -inset-x-6 -bottom-6 -top-12 rounded-t-full" />
        <div className="glass-shape glass-shape-milk absolute -inset-x-2 -top-6 bottom-0 rounded-t-full" />
        {/* об'ємні форми по діагоналі */}
        <div className="glass-shape glass-shape-terracotta glass-float glass-float-1 absolute -bottom-4 -left-8 size-16 rounded-full md:-left-10 md:size-20" />
        <div className="glass-shape glass-shape-milk glass-float glass-float-4 absolute -right-8 bottom-12 size-12 rotate-12 rounded-card md:size-16" />
        <div className="glass-shape glass-shape-powder glass-float glass-float-2 absolute -right-4 top-12 size-8 rounded-full md:-right-6 md:size-10" />
      </div>
    </>
  );
}

/** Варіант B: багатошарова скляна композиція з ефектом глибини. */
function DecorB() {
  return {
    back: (
      <div aria-hidden="true" className={deco}>
        <div className="absolute -inset-6 rounded-full bg-brand-champagne opacity-60 blur-3xl" />
        <div className="glass-shape glass-shape-rose absolute inset-0 -rotate-6 scale-105 rounded-card" />
        <div className="glass-shape glass-shape-milk absolute inset-0 translate-x-3 translate-y-3 rotate-3 rounded-card" />
        <div className="glass-shape glass-shape-terracotta glass-float glass-float-2 absolute -left-6 -top-6 size-12 rounded-full md:-left-8 md:-top-8 md:size-16" />
      </div>
    ),
    front: (
      <div aria-hidden="true" className={`${deco} z-20`}>
        <div className="glass-shape glass-shape-milk glass-float glass-float-3 absolute -bottom-4 -right-4 size-16 rotate-6 rounded-card md:-bottom-6 md:-right-6 md:size-24" />
        <div className="glass-shape glass-shape-powder glass-float glass-float-1 absolute -bottom-6 left-6 size-10 rounded-full md:size-14" />
      </div>
    ),
  };
}

/** Варіант C: асиметрична композиція форм різного розміру. */
function DecorC() {
  return (
    <div aria-hidden="true" className={deco}>
      <div className="absolute -right-12 -top-8 size-40 rounded-full bg-brand-powder opacity-30 blur-3xl" />
      <div className="glass-shape glass-shape-terracotta glass-float glass-float-1 absolute -right-10 -top-8 size-28 rounded-full md:-right-14 md:-top-10 md:size-40 xl:size-48" />
      <div className="glass-shape glass-shape-rose glass-float glass-float-4 absolute -left-8 bottom-16 size-20 -rotate-12 rounded-card md:-left-12 md:size-28" />
      <div className="glass-shape glass-shape-milk absolute -left-6 top-6 aspect-portrait w-12 rounded-t-full md:-left-8 md:top-8 md:w-16" />
      <div className="glass-shape glass-shape-powder glass-float glass-float-2 absolute -right-3 bottom-8 size-8 rounded-full md:size-10" />
      <div className="glass-shape glass-shape-terracotta glass-float glass-float-3 absolute -bottom-6 left-1/3 size-6 rounded-full" />
    </div>
  );
}

function Intro({ variant }: { variant: "A" | "B" | "C" }) {
  const b = variant === "B" ? DecorB() : null;
  return (
    <div className="relative overflow-hidden bg-canvas font-pearl text-ink">
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-32 hidden size-96 rounded-full bg-brand-powder opacity-40 blur-3xl md:block" />
      <div aria-hidden="true" className="pointer-events-none absolute -left-32 top-1/2 hidden size-96 rounded-full bg-brand-champagne opacity-60 blur-3xl md:block" />

      <div className="relative px-4 py-16 md:px-8 lg:px-10 xl:px-20">
        <div className="mx-auto w-full max-w-page">
          <section
            aria-labelledby={`intro-${variant}`}
            className="flex flex-col items-center gap-6 md:flex-row md:gap-columns xl:gap-columns-xl"
          >
            <div className="flex w-full flex-col gap-4 md:flex-1 lg:gap-subtitle-lg xl:gap-6">
              <h1
                id={`intro-${variant}`}
                className="font-pearl text-h1 text-brand-chocolate md:text-h1-md lg:text-h1-lg xl:text-h1-xl"
              >
                Давайте познайомимося ближче
              </h1>
              <div className="flex flex-col gap-4">
                <p className="font-pearl text-lead text-brand-chestnut">
                  Мене звати Наталія, я UX/UI дизайнерка. Люблю поєднувати творчість,
                  естетику та логіку, створюючи зручні й зрозумілі цифрові продукти.
                </p>
                <p className="font-pearl text-lead text-brand-chestnut">
                  Мені важливо не просто зробити красиво, а зрозуміти потреби людей і
                  завдання бізнесу. Вірю, що хороший дизайн починається з уміння
                  слухати, спостерігати та ставити правильні запитання.
                </p>
              </div>
            </div>

            <div className="relative isolate w-photo-sm shrink-0 md:order-first md:w-photo lg:w-photo-lg xl:w-photo-xl">
              {variant === "A" ? <DecorA /> : null}
              {b ? b.back : null}
              {variant === "C" ? <DecorC /> : null}
              <div className="relative aspect-3/4 overflow-hidden rounded-card">
                <Image
                  src={intro}
                  alt="Наталія в білій вишиванці з вишивкою на осінній лісовій алеї, усміхається й тримає жовтий кленовий лист"
                  fill
                  sizes="(min-width: 1280px) 340px, (min-width: 1024px) 280px, (min-width: 768px) 260px, 240px"
                  className="object-cover"
                />
              </div>
              {b ? b.front : null}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

const desktop = { viewport: { value: "desktop1440", isRotated: false } };
const mobile = { viewport: { value: "mobile375", isRotated: false } };

export const ADesktop1440: Story = { globals: desktop, render: () => <Intro variant="A" /> };
export const AMobile375: Story = { globals: mobile, render: () => <Intro variant="A" /> };
export const BDesktop1440: Story = { globals: desktop, render: () => <Intro variant="B" /> };
export const BMobile375: Story = { globals: mobile, render: () => <Intro variant="B" /> };
export const CDesktop1440: Story = { globals: desktop, render: () => <Intro variant="C" /> };
export const CMobile375: Story = { globals: mobile, render: () => <Intro variant="C" /> };

const base = "iframe.html?viewMode=story&id=prototypes-about-intro-variants--";

function Row({ label, slug }: { label: string; slug: string }): ReactNode {
  return (
    <div className="flex flex-col gap-3">
      <p className="font-pearl text-card-title text-brand-milk">{label}</p>
      <div className="flex items-start gap-8">
        <iframe title={`${label} 1440`} src={`${base}${slug}-desktop-1440`} width={1440} height={620} className="shrink-0 border-0 bg-canvas" />
        <iframe title={`${label} 375`} src={`${base}${slug}-mobile-375`} width={375} height={900} className="shrink-0 border-0 bg-canvas" />
      </div>
    </div>
  );
}

/** Усі три варіанти на справжніх 1440 і 375 px (iframe, тож брейкпоінти спрацьовують). */
export const Comparison: Story = {
  render: () => (
    <div className="flex flex-col gap-8 overflow-x-auto bg-ink-muted p-8">
      <Row label="A. Перламутрова арка" slug="a" />
      <Row label="B. Скляні шари" slug="b" />
      <Row label="C. Асиметрична композиція" slug="c" />
    </div>
  ),
};
