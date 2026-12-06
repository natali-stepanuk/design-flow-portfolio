import type { ReactNode } from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { AboutContacts } from "@/components/sections/AboutContacts";

const docs = `
**Дві сусідні секції головної разом: «Давайте познайомимося» (\`#about\`) і «Обговорімо ваш проєкт» (\`#contacts\`) на спільному скляному фоні.** Погоджено 2026-12-06 і перенесено на головну; історії рендерять справжній компонент \`src/components/sections/AboutContacts.tsx\` (\`docs/design-system.md\`, 8.5 і 8.6; \`docs/homepage.md\`, розділи 5–6).

- **Спільний фон:** один шар \`FloatingShapes\` позаду обох секцій (\`relative isolate\`), форми з \`gloss\` (об'єм, верхній відблиск, перелив \`pearl-sheen-*\`, кромка \`glass-edge\`) і незалежним парінням \`glass-float-1…4\`: великий трикутник rose унизу ліворуч, коло terracotta праворуч угорі, закруглений квадрат powder праворуч на межі секцій, менший трикутник milk унизу. Лише вільні поля, текст, фото, кнопки й форма не перекриті.
- **«Про мене»:** фото обрамлене великим скляним трикутником rose (замість арки), що виглядає з-за фото знизу ліворуч, скляною рамкою milk і двома колами.
- **Заявка:** наявний \`ContactForm\` на світлій напівпрозорій перламутровій панелі (\`bg-glass-fill\`, \`rounded-card-lg\`, \`glass-edge\`, \`shadow-pearl-panel\`, перелив \`pearl-sheen-*\`), під нею посилання «Інші способи зв’язку» → \`/contact\`.
- **Адаптивність:** нижче 1024 форм менше й вони менші, на 375 лишаються трикутник і коло; \`prefers-reduced-motion\` вимикає паріння й перелив.

Перегляд: **375**, **768**, **1024**, **1440**.
`;

const meta = {
  title: "Sections/Home About + Contacts",
  parameters: { layout: "fullscreen", docs: { description: { component: docs } } },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

/** Обгортка як на головній: бічні відступи й max-w-page. */
function Page({ children }: { children: ReactNode }) {
  return (
    <div className="relative overflow-x-clip bg-canvas px-4 py-12 font-body text-ink md:px-8 md:py-16 lg:px-10 xl:px-20">
      <div className="mx-auto w-full max-w-page">{children}</div>
    </div>
  );
}

const render = () => (
  <Page>
    <AboutContacts />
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
