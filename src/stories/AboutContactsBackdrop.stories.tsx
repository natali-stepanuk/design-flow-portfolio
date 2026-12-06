import type { ReactNode } from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { AboutTriangle } from "./aboutTriangle";
import { FloatingShapes } from "@/components/FloatingShapes/FloatingShapes";
import { PearlContacts } from "./contactsPearlParts";

const docs = `
**Єдина фонова композиція для двох сусідніх секцій головної: «Давайте познайомимося» (\`#about\`) і «Обговорімо ваш проєкт» (\`#contacts\`).** Прототип, **не перенесено на головну**, чекає на погодження.

- Один спільний шар \`FloatingShapes\` позаду обох секцій (\`relative isolate\`), форми з \`gloss\` (об'єм, верхній відблиск, перламутровий перелив \`pearl-sheen-*\`, тонка кромка \`glass-edge\`) і незалежним парінням \`glass-float-1…4\`.
- Чотири великі напівпрозорі форми різного розміру й тону: **трикутник** (rose) унизу ліворуч під текстом заявки, **коло** (terracotta) праворуч угорі, **закруглений квадрат** (powder) унизу під заголовком заявки, **трикутник** (milk) праворуч між форм. Квадрат заходить через межу секцій.
- Лише вільні поля: праворуч від тексту «Про мене», між секціями, під заголовком заявки; фото, текст, кнопки й панель форми не перекриті.
- «Про мене» (арка-обрамлення, скляна рамка, два кола) і скляна панель форми без змін. Власних форм під текстом заявки в цій версії немає: їх замінює спільний фон.
- Нижче 1024 форм менше й вони менші; на 375 лишаються дві. \`prefers-reduced-motion\` вимикає паріння й перелив.

Перегляд: **375**, **768**, **1024**, **1440**.
`;

const meta = {
  title: "Prototypes/About + Contacts Backdrop",
  parameters: { layout: "fullscreen", docs: { description: { component: docs } } },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

function Page({ children }: { children: ReactNode }) {
  return (
    <div className="relative overflow-x-clip bg-canvas px-4 py-12 font-body text-ink md:px-8 md:py-16 lg:px-10 xl:px-20">
      <div className="mx-auto w-full max-w-page">{children}</div>
    </div>
  );
}

function Combined() {
  return (
    <div className="relative isolate flex flex-col gap-section md:gap-section-md lg:gap-section-lg xl:gap-section-xl">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-10 top-1/3 size-48 rounded-full bg-brand-champagne opacity-50 blur-3xl md:size-80" />
        <div className="absolute -right-10 top-0 size-48 rounded-full bg-brand-milk opacity-90 blur-3xl md:size-80" />
      </div>
      <FloatingShapes
        shapes={[
          { kind: "triangle", tone: "rose", size: "lg", opacity: "medium", gloss: true, mobile: true, float: 1, className: "-bottom-10 right-2 md:bottom-auto md:right-auto md:-left-10 md:top-2/3 md:scale-110 xl:left-0 xl:top-3/5 xl:scale-150" },
          { kind: "circle", tone: "terracotta", size: "lg", opacity: "soft", gloss: true, mobile: true, float: 2, className: "-right-14 top-0 md:-right-12 md:top-2 md:scale-110 xl:-right-24 xl:top-0 xl:scale-150" },
          { kind: "square", tone: "powder", size: "md", opacity: "medium", gloss: true, float: 4, showFrom: "lg", className: "-right-8 top-3/10 -rotate-12 scale-110 xl:right-2 xl:scale-125" },
          { kind: "triangle", tone: "milk", size: "lg", opacity: "full", gloss: true, float: 3, className: "left-1/6 top-9/10 rotate-12 md:left-1/4 xl:left-1/4 xl:top-4/5 xl:scale-110" },
        ]}
      />
      <AboutTriangle />
      <PearlContacts composition={false} />
    </div>
  );
}

const render = () => (
  <Page>
    <Combined />
  </Page>
);

export const Mobile375: Story = {
  name: "375",
  globals: { viewport: { value: "mobile375", isRotated: false } },
  render,
};
export const Tablet768: Story = {
  name: "768",
  globals: { viewport: { value: "tablet768", isRotated: false } },
  render,
};
export const Laptop1024: Story = {
  name: "1024",
  globals: { viewport: { value: "laptop1024", isRotated: false } },
  render,
};
export const Desktop1440: Story = {
  name: "1440",
  globals: { viewport: { value: "desktop1440", isRotated: false } },
  render,
};
