import type { ReactNode } from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import Image from "next/image";
import icon from "@/assets/about-icon.webp";
import embroidery from "@/assets/about-embroidery.webp";

const docs = `
> **ЗАСТАРІЛИЙ ПРОТОТИП (аудит 2026-12-06).** Замінено затвердженою композицією \`Prototypes/About Creativity Refined\` (8.2, \`AboutCreativity.tsx\`). Збережено як історія пошуку, нічого не видалено.

Три варіанти художнього оформлення секції **/about → «Творчість — частина мого життя»** (\`AboutCreativity\`). Лише прототипи в Storybook: живий сайт не змінено, нічого не закомічено й не запушено.

Розкладка, тексти, фото (3:4, \`max-w-work\` на 375, дві колонки від 768, 2 + 3 колонки від 1024), типографіка й відступи **ті самі, що в \`AboutCreativity\`**. Змінюється лише поверхня секції й оформлення карток фото. Лише токени Warm Pearl Glass (\`bg-pearl-light\`, \`shadow-pearl-panel\`, \`shadow-glass-card\`, \`glass-card\`, \`glass-shape-*\`, \`glass-edge\`, \`brand-*\`). Плоских бежевих чи сірих поверхонь немає (\`bg-surface\` не використовується). Жодна декоративна форма не лежить над фото: усі шари або позаду панелі, або по краях за її межами.

- **A. Перламутрова панель**: одна світла панель \`bg-pearl-light\` (Pearl Light), тонка світла кромка \`glass-edge\`, м'яка об'ємна тінь \`shadow-pearl-panel\`. Фото з тонким світлим контуром і тінню \`shadow-glass-card\`.
- **B. Скляна поверхня**: напівпрозора скляна панель (\`glass-card\`: milk 70 % + blur) на теплих розмитих переливах \`champagne\` / \`powder\` / \`terracotta\` позаду. Кожне фото в окремій скляній картці з підписом усередині.
- **C. Багатошарова композиція**: перламутрова панель із двома скляними аркушами різного нахилу позаду, асиметричні світлові акценти (тепле світіння зверху зліва, терракотове знизу справа, скляне коло й мала форма виступають із-за панелі) і ефект глибини.

Контраст тексту: Chocolate / Chestnut на Pearl Light і glass-fill — не менше 4,5:1 на всій площі (текст лежить у світлій частині градієнта; терракотове світіння лише під фото).

Перегляд: **Comparison** (усі три поруч, десктоп 1440 зі зменшенням 50 % і мобільний 375), а також окремі історії **Desktop 1440** і **Mobile 375** кожного варіанта.
`;

const meta = {
  title: "Prototypes/About Creativity Variants",
  parameters: { layout: "fullscreen", docs: { description: { component: docs } } },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

type Variant = "A" | "B" | "C";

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

/* Поверхня секції: рамка/панель */
const surface: Record<Variant, string> = {
  A: "rounded-card border border-glass-edge bg-pearl-light shadow-pearl-panel",
  B: "glass-card rounded-card border border-brand-champagne",
  C: "overflow-hidden rounded-card border border-glass-edge bg-pearl-light shadow-pearl-panel",
};

function Figure({
  variant,
  caption,
  src,
  alt,
}: {
  variant: Variant;
  caption: string;
  src: (typeof works)[number]["src"];
  alt: string;
}) {
  const photo = (radius: string) => (
    <div className={`relative aspect-3/4 w-full overflow-hidden ${radius}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 280px"
        className="object-cover object-center"
      />
    </div>
  );
  const cap = (extra = "") => (
    <figcaption className={`text-card-caption ${extra}`.trim()}>{caption}</figcaption>
  );
  const wrap = "w-full max-w-work md:max-w-none";

  if (variant === "B") {
    // окрема скляна картка: фото в рамці з 8 px, підпис усередині на склі
    return (
      <figure
        className={`glass-card flex flex-col gap-2 rounded-card border border-brand-champagne p-2 text-brand-chocolate ${wrap}`}
      >
        {photo("rounded-control")}
        {cap("px-1 pb-1")}
      </figure>
    );
  }
  if (variant === "C") {
    return (
      <figure className={`flex flex-col gap-2 ${wrap}`}>
        <div className="rounded-card shadow-pearl-panel ring-1 ring-glass-edge">
          {photo("rounded-card")}
        </div>
        {cap("text-brand-chocolate")}
      </figure>
    );
  }
  return (
    <figure className={`flex flex-col gap-2 ${wrap}`}>
      <div className="rounded-card shadow-glass-card ring-1 ring-glass-edge">
        {photo("rounded-card")}
      </div>
      {cap("text-brand-chestnut")}
    </figure>
  );
}

/** Шари позаду секції (B, C): лежать у стеку під панеллю, фото не торкаються. */
function Backdrop({ variant }: { variant: "B" | "C" }): ReactNode {
  if (variant === "B") {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-4 top-0 size-48 rounded-full bg-brand-powder blur-2xl md:size-80" />
        <div className="absolute bottom-0 left-1/3 size-48 rounded-full bg-brand-champagne blur-2xl md:size-80" />
        <div className="absolute -right-2 top-1/4 size-40 rounded-full bg-brand-terracotta opacity-50 blur-2xl md:size-72" />
      </div>
    );
  }
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      {/* два скляні аркуші різного нахилу, виступають із-за панелі */}
      <div className="glass-shape glass-shape-rose absolute inset-0 -rotate-1 translate-y-2 rounded-card md:translate-y-3" />
      <div className="glass-shape glass-shape-milk absolute inset-0 rotate-1 translate-x-1 translate-y-3 rounded-card md:translate-x-2 md:translate-y-5" />
      {/* асиметричні акценти за краями */}
      <div className="glass-shape glass-shape-terracotta glass-float glass-float-1 absolute -right-2 -top-4 size-14 rounded-full md:-right-4 md:-top-6 md:size-20 xl:size-24" />
      <div className="glass-shape glass-shape-powder glass-float glass-float-3 absolute -bottom-3 left-8 size-8 rounded-full md:size-12 lg:left-1/4" />
    </div>
  );
}

/** Світлові акценти всередині панелі C: лежать під вмістом, з обрізанням по краях панелі. */
function PanelLight(): ReactNode {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-0 overflow-hidden rounded-card">
      <div className="absolute -left-10 -top-10 size-48 rounded-full bg-brand-milk opacity-80 blur-3xl md:size-72" />
      <div className="absolute -bottom-12 -right-8 size-40 rounded-full bg-brand-terracotta opacity-25 blur-3xl md:size-64" />
      <div className="absolute right-1/3 top-0 h-px w-1/3 bg-glass-edge" />
    </div>
  );
}

function Creativity({ variant }: { variant: Variant }) {
  const id = `creativity-${variant}`;
  return (
    <div className="relative overflow-x-clip bg-canvas px-4 py-12 font-body text-ink md:px-8 md:py-16 lg:px-10 xl:px-20">
      <div className="mx-auto w-full max-w-page">
        <div className="relative isolate">
          {variant !== "A" ? <Backdrop variant={variant} /> : null}
          <section
            aria-labelledby={id}
            className={`relative flex flex-col gap-6 p-4 md:gap-8 md:p-6 ${surface[variant]}`}
          >
            {variant === "C" ? <PanelLight /> : null}
            <h2
              id={id}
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
                {works.map((w) => (
                  <Figure key={w.caption} variant={variant} {...w} />
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

const desktop = { viewport: { value: "desktop1440", isRotated: false } };
const mobile = { viewport: { value: "mobile375", isRotated: false } };

export const ADesktop1440: Story = { globals: desktop, render: () => <Creativity variant="A" /> };
export const AMobile375: Story = { globals: mobile, render: () => <Creativity variant="A" /> };
export const BDesktop1440: Story = { globals: desktop, render: () => <Creativity variant="B" /> };
export const BMobile375: Story = { globals: mobile, render: () => <Creativity variant="B" /> };
export const CDesktop1440: Story = { globals: desktop, render: () => <Creativity variant="C" /> };
export const CMobile375: Story = { globals: mobile, render: () => <Creativity variant="C" /> };

const base = "iframe.html?viewMode=story&id=prototypes-about-creativity-variants--";
const scale = 0.5;
const deskW = 1440;
const deskH = 760;
const mobH = 1570;

function Col({ label, slug }: { label: string; slug: string }): ReactNode {
  return (
    <div className="flex flex-col gap-4">
      <p className="font-pearl text-card-title text-brand-milk">{label}</p>
      <div style={{ width: deskW * scale, height: deskH * scale }} className="overflow-hidden">
        <iframe
          title={`${label} 1440`}
          src={`${base}${slug}-desktop-1440`}
          width={deskW}
          height={deskH}
          style={{ transform: `scale(${scale})`, transformOrigin: "top left" }}
          className="border-0 bg-canvas"
        />
      </div>
      <iframe
        title={`${label} 375`}
        src={`${base}${slug}-mobile-375`}
        width={375}
        height={mobH}
        className="border-0 bg-canvas"
      />
    </div>
  );
}

/** Три варіанти поруч: десктоп 1440 (масштаб 50 %) і мобільний 375 у справжніх розмірах (iframe, тож брейкпоінти спрацьовують). */
export const Comparison: Story = {
  render: () => (
    <div className="flex items-start gap-8 overflow-x-auto bg-ink-muted p-8">
      <Col label="A. Перламутрова панель" slug="a" />
      <Col label="B. Скляна поверхня" slug="b" />
      <Col label="C. Багатошарова композиція" slug="c" />
    </div>
  ),
};
