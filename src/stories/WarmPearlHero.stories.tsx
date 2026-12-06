import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import portrait from "@/assets/portrait.png";
import { GlassButton } from "@/components/GlassButton/GlassButton";
import { Portrait } from "@/components/Portrait/Portrait";
import { SectionTransition } from "@/components/SectionTransition/SectionTransition";

const docs = `
> **ЗАСТАРІЛИЙ ПРОТОТИП (аудит 2026-12-06).** Прототип першого екрана розходиться з сайтом: на сайті (\`Hero.tsx\`) акцентні слова H1 кольору Clay (не градієнт Deep Luxury), плашок з послугами немає, кнопка відкриває \`ContactModal\`, перехід \`SectionTransition\` не застосовано. Джерело істини — \`Hero.tsx\`. Збережено як історія пошуку, нічого не видалено.

Демонстраційний перший екран портфоліо у стилі **Warm Pearl Glass**. Лише прототип у Storybook: живий сайт не змінено. Тексти взято із затвердженого \`docs/homepage.md\` (H1, підзаголовок, кнопка, пункти меню, назви послуг), фото \`src/assets/portrait.png\`, шрифт Golos Text, палітра й градієнти з \`docs/tokens.md\`, розділ 10.

Перегляд: історії **Desktop 1440** і **Mobile 375** (панель viewport), а **Both** показує обидві ширини поруч.

## Композиція

- Перламутрова пілюля навігації (Pearl Light), активний пункт із крапкою Clay; нижче 1024 меню згортається в бургер.
- H1 Golos Text 700; виділені слова залиті градієнтом Deep Luxury (Clay на canvas 4,29:1, це великий текст, потрібно 3:1).
- Портрет без картки на скляних геометричних формах (арка, круг, закруглений квадрат).
- Кнопка «Обговорити проєкт»: світле перламутрове скло, градієнт 135° milk → champagne → terracotta, текст chocolate (мін. 5,4:1), тонка кромка milk, внутрішній відблиск, тепла тінь, перелив при hover.
- Пілюля навігації: перламутровий перелив рухається завжди, без наведення (зсув основи + дві смуги світла); chocolate ≥6,6:1.
- Фон за портретом (обрано варіант B): нерухома арка Rose Champagne і скляні круг та закруглений квадрат (плюс малий круг) з легким незалежним парінням. Плашки з назвами послуг прибрано.
- Внизу декоративний перехід у наступну секцію.
`;

const meta = {
  title: "Prototypes/Warm Pearl Hero",
  parameters: { layout: "fullscreen", docs: { description: { component: docs } } },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const items = [
  { id: "services", label: "Послуги", href: "#services" },
  { id: "process", label: "Процес роботи", href: "#process" },
  { id: "about", label: "Про мене", href: "#about" },
  { id: "contacts", label: "Контакти", href: "#contacts" },
];

const itemClass =
  "group relative block w-fit rounded-control px-4 py-4 font-pearl text-menu text-brand-chocolate lg:px-3 lg:py-3 " +
  "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-focus-ring";
const dot =
  "pointer-events-none absolute inset-x-0 bottom-2 mx-auto size-0 rounded-card border-3 border-brand-clay transition-opacity duration-300 motion-reduce:transition-none";

function PearlNav({ activeId = "services" }: { activeId?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative">
      <div className="flex items-center justify-between gap-4 pearl-shimmer rounded-pill border border-brand-champagne px-6 py-3 shadow-pearl-nav">
        <a
          href="#top"
          className="flex w-fit flex-col gap-1 rounded-control focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
        >
          <span className="font-pearl text-card-title text-brand-chocolate md:text-greeting">Наталія Рашевська</span>
          <span className="font-pearl text-logo-caption text-brand-chocolate">UX/UI Designer</span>
        </a>
        <ul className="hidden items-center gap-2 lg:flex">
          {items.map((i) => (
            <li key={i.id}>
              <a href={i.href} aria-current={i.id === activeId ? "location" : undefined} className={itemClass}>
                {i.label}
                <span aria-hidden="true" className={`${dot} ${i.id === activeId ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`} />
              </a>
            </li>
          ))}
        </ul>
        <button
          type="button"
          aria-expanded={open}
          aria-label={open ? "Закрити" : "Меню"}
          onClick={() => setOpen(!open)}
          className="rounded-control p-3 text-brand-chocolate focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-focus-ring lg:hidden"
        >
          <svg viewBox="0 0 24 24" className="size-6 fill-none stroke-current stroke-2" strokeLinecap="round" aria-hidden="true">
            <path d={open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} />
          </svg>
        </button>
      </div>
      {open ? (
        <ul className="absolute inset-x-0 top-full z-10 mt-2 flex flex-col rounded-card border border-brand-champagne bg-pearl-light p-2 shadow-pearl-panel lg:hidden">
          {items.map((i) => (
            <li key={i.id}>
              <a href={i.href} aria-current={i.id === activeId ? "location" : undefined} className={`${itemClass} w-full`}>
                {i.label}
              </a>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

/** Фон за портретом (варіант B): нерухома арка + три геометричні форми з незалежним парінням; лише палітра Warm Pearl Glass. */
function Backdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <div className="absolute -inset-4 rounded-full bg-brand-powder opacity-30 blur-3xl" />
      <div className="glass-shape glass-shape-rose absolute inset-x-4 bottom-0 top-8 rounded-t-full" />
      <div className="glass-shape glass-shape-terracotta glass-float glass-float-1 absolute -right-6 top-4 size-40 rounded-full md:size-48" />
      <div className="glass-shape glass-shape-milk glass-float glass-float-4 absolute -left-6 bottom-1/4 size-32 -rotate-12 rounded-card md:size-40" />
      <div className="glass-shape glass-shape-powder glass-float glass-float-2 absolute -right-2 bottom-8 size-20 rounded-full md:size-24" />
    </div>
  );
}

function Hero() {
  return (
    <div id="top" className="relative overflow-hidden bg-canvas font-pearl text-ink">
      {/* декор: теплі розмиті плями, лише від 768 */}
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-32 hidden size-96 rounded-full bg-brand-powder opacity-40 blur-3xl md:block" />
      <div aria-hidden="true" className="pointer-events-none absolute -left-32 top-1/2 hidden size-96 rounded-full bg-brand-champagne opacity-60 blur-3xl md:block" />

      <div className="relative px-4 pt-4 md:px-8 lg:px-10 xl:px-20">
        <div className="mx-auto flex w-full max-w-page flex-col gap-section md:gap-section-md lg:gap-section-lg xl:gap-section-xl">
          <PearlNav />

          <section id="hero" className="grid items-center gap-8 md:gap-columns lg:grid-cols-2 xl:gap-columns-xl">
            <div className="flex flex-col items-start gap-6 lg:gap-8">
              <div className="flex flex-col gap-4 lg:gap-subtitle-lg xl:gap-6">
                <h1 className="font-pearl text-h1 md:text-h1-md lg:text-h1-lg xl:text-h1-xl">
                  Створюю зручні{" "}
                  <span className="box-decoration-clone bg-deep-luxury bg-clip-text text-transparent">цифрові продукти</span>{" "}
                  для людей і бізнесу
                </h1>
                <p className="max-w-3xl font-pearl text-lead text-brand-chestnut">
                  Допомагаю малому бізнесу та стартапам створювати й удосконалювати сайти та застосунки,
                  щоб користувачам було простіше досягати своїх цілей, а бізнесу — ефективніше взаємодіяти з клієнтами
                </p>
              </div>
              <GlassButton href="#contacts" shape="pill" pearl className="w-full md:w-auto">
                Обговорити проєкт
              </GlassButton>
            </div>

            <div className="relative mx-auto w-full max-w-portrait lg:ml-auto lg:max-w-portrait-lg xl:max-w-portrait">
              <Backdrop />
              <div className="relative">
                <Portrait src={portrait} alt="Наталія Рашевська з ноутбуком" mirrored priority />
              </div>



            </div>
          </section>
        </div>
      </div>

      <SectionTransition shape="curve" tone="pearl" className="mt-8 md:mt-8" />
      <div className="bg-pearl-light px-4 pb-8 md:px-8 lg:px-10 xl:px-20">
        <div className="mx-auto max-w-page">
          <h2 className="font-pearl text-h2 text-brand-chocolate md:text-h2-md lg:text-h2-lg xl:text-h2-xl">Послуги</h2>
        </div>
      </div>
    </div>
  );
}

const base = "iframe.html?viewMode=story&id=prototypes-warm-pearl-hero--";

export const Desktop1440: Story = {
  globals: { viewport: { value: "desktop1440", isRotated: false } },
  render: () => <Hero />,
};

export const Mobile375: Story = {
  globals: { viewport: { value: "mobile375", isRotated: false } },
  render: () => <Hero />,
};

/** Обидві ширини поруч: справжні 1440 і 375 px (iframe, тож брейкпоінти спрацьовують). */
export const Both: Story = {
  parameters: { layout: "fullscreen" },
  render: () => (
    <div className="flex items-start gap-8 overflow-x-auto bg-ink-muted p-8">
      <iframe title="1440" src={base + "desktop-1440"} width={1440} height={1100} className="shrink-0 border-0 bg-canvas" />
      <iframe title="375" src={base + "mobile-375"} width={375} height={1100} className="shrink-0 border-0 bg-canvas" />
    </div>
  ),
};
