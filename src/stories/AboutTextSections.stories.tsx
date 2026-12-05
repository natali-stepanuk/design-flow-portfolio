import type { ReactNode } from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { AboutEducation } from "@/components/sections/AboutEducation";
import { AboutExperience } from "@/components/sections/AboutExperience";
import { AboutTools } from "@/components/sections/AboutTools";

const docs = `
**Остаточно погоджене оформлення** трьох текстових секцій **/about** (2026-12-05), застосоване в \`AboutExperience\`, \`AboutEducation\`, \`AboutTools\` (історії рендерять самі секції сайту). Правила й розміри: \`docs/design-system.md\`, розділи 7.1 (\`InfoTag\`, іконки, логотипи) і 8.4 (секції).

- **Новий напрям, цінний досвід:** дві картки («Управлінський досвід» світле скло, «UX/UI-дизайн» перламутр) і три скляні форми між ними (квадрат → коло); теги \`InfoTag\`.
- **Навчання як частина професійного шляху:** без панелі, графіка «зростання» (80 % від першої версії; від 1024 ще +30 %, реальними розмірами, по центру правої колонки), теги \`InfoTag\`; паріння \`glass-float-2\`, \`glass-float-3\`.
- **Чим можу бути корисною:** картки можливостей з іконками, панель «Мої робочі інструменти» (плитки з монохромними логотипами) і «Мови».

Лише токени Warm Pearl Glass. \`prefers-reduced-motion\` вимикає паріння. Окремий компонент: \`Components/InfoTag\`.

Перегляд: **Desktop 1440**, **Mobile 375**; планшет і 1024 перемикачем Viewport.
`;

const meta = {
  title: "Prototypes/About Text Sections",
  parameters: { layout: "fullscreen", docs: { description: { component: docs } } },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

function Frame({ children }: { children: ReactNode }) {
  return (
    <div className="relative overflow-x-clip bg-canvas px-4 py-12 font-body text-ink md:px-8 md:py-16 lg:px-10 xl:px-20">
      <div className="mx-auto w-full max-w-page">{children}</div>
    </div>
  );
}

const pageGap = "flex flex-col gap-section md:gap-section-md lg:gap-section-lg xl:gap-section-xl";

export const Experience1440: Story = {
  name: "Experience (Desktop 1440)",
  globals: { viewport: { value: "desktop1440", isRotated: false } },
  render: () => <Frame><AboutExperience /></Frame>,
};
export const Education1440: Story = {
  name: "Education (Desktop 1440)",
  globals: { viewport: { value: "desktop1440", isRotated: false } },
  render: () => <Frame><AboutEducation /></Frame>,
};
export const Tools1440: Story = {
  name: "Tools (Desktop 1440)",
  globals: { viewport: { value: "desktop1440", isRotated: false } },
  render: () => <Frame><AboutTools /></Frame>,
};
export const Together1440: Story = {
  name: "Together (Desktop 1440)",
  globals: { viewport: { value: "desktop1440", isRotated: false } },
  render: () => (
    <Frame>
      <div className={pageGap}>
        <AboutExperience />
        <AboutEducation />
        <AboutTools />
      </div>
    </Frame>
  ),
};
export const Together375: Story = {
  name: "Together (Mobile 375)",
  globals: { viewport: { value: "mobile375", isRotated: false } },
  render: () => (
    <Frame>
      <div className={pageGap}>
        <AboutExperience />
        <AboutEducation />
        <AboutTools />
      </div>
    </Frame>
  ),
};
