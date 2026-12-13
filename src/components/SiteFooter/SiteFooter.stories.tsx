import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { SiteFooter } from "./SiteFooter";

const vp = (value: string) => ({ viewport: { value, isRotated: false } });

const meta = {
  title: "Components/Site Footer",
  component: SiteFooter,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
Спільний футер у стилі Warm Pearl Glass (погоджено 2026-12-06, підключено в \`SiteShell.tsx\`).

**Склад:** фірмовий знак \`BrandMark\` (як у шапці, 2026-12-08), ім'я з підписом і коротким текстом; навігація (Головна, Послуги, Процес роботи, Про мене, Контакти); телефон, email і іконки Telegram, WhatsApp, LinkedIn, Behance; тонкий роздільник і «© 2026 Наталія Рашевська. Усі права захищено».

**Вигляд:** одна світла перламутрова панель (\`bg-glass-fill\` + \`bg-pearl-light\` 50 %, \`rounded-card-lg\`, кромка \`glass-edge\`, \`shadow-pearl-panel\`), повільний перелив \`.pearl-sheen-*\`, іконки в круглих скляних обрамленнях (\`.footer-social\`, hover/focus: сяйво powder і прохід світла). Без плаваючих форм.

**Адаптивність:** 1440 і 1024 — три колонки; 768 — ім'я й опис на всю ширину, нижче навігація та контакти у двох колонках; 375 — одна колонка, навігація у дві колонки.

**Контраст (виміряно):** Chestnut ≥5,8:1, Chocolate ≥10,4:1 на найтемнішому місці градієнта (\`docs/design-system.md\`, 6.5).

**Доступність:** \`footer\`, \`nav\` з назвою, посилання з контуром focus-ring (Tab), іконки з прихованими підписами, зовнішні посилання \`rel="noopener noreferrer"\`; \`prefers-reduced-motion\` зупиняє перелив, зсув і прохід світла.

**Дані:** \`src/components/sections/contactLinks.ts\` (телефон, email, соцмережі), логотипи в \`infoIcons.tsx\`.
`,
      },
    },
  },
} satisfies Meta<typeof SiteFooter>;

export default meta;
type Story = StoryObj<typeof meta>;

const frame = (Story: () => React.ReactElement) => (
  <div className="px-4 py-8 md:px-8 lg:px-10 xl:px-20">
    <div className="mx-auto w-full max-w-page">
      <Story />
    </div>
  </div>
);

export const Desktop1440: Story = {
  globals: vp("desktop1440"),
  decorators: [(Story) => frame(Story)],
};
export const Laptop1024: Story = {
  globals: vp("laptop1024"),
  decorators: [(Story) => frame(Story)],
};
export const Tablet768: Story = {
  globals: vp("tablet768"),
  decorators: [(Story) => frame(Story)],
};
export const Mobile375: Story = {
  globals: vp("mobile375"),
  decorators: [(Story) => frame(Story)],
};
