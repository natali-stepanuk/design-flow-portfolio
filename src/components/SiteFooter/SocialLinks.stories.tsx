import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { SocialLinks } from "./SocialLinks";

const meta = {
  title: "Components/SocialLinks",
  component: SocialLinks,
  parameters: {
    docs: {
      description: {
        component: `
Іконки Telegram, WhatsApp, LinkedIn, Behance у круглих скляних обрамленнях \`.footer-social\` (48 px, \`glass-fill\`, кромка \`glass-edge\`, відблиск; стилі в \`SiteFooter.css\`). Спільний компонент футера і контактного блока \`/contact\` (погоджено 2026-12-06): не дублювати стилі. Дані беруться з \`socialLinks\` у \`src/components/sections/contactLinks.ts\`.

**Стани:** default; hover і focus-visible: підйом на 2 px, сяйво powder/terracotta, прохід світла; контур \`focus-ring\` (Tab). \`prefers-reduced-motion\`: без підйому й проходу світла, лише зміна кольору й сяйва.

**Доступність:** список з \`aria-label\`, у кожного посилання прихований підпис «<назва> (відкриється в новій вкладці)», \`target="_blank" rel="noopener noreferrer"\`, ціль 48×48.
`,
      },
    },
  },
  decorators: [
    (Story) => (
      <div className="bg-canvas p-8">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof SocialLinks>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const OnPearlPanel: Story = {
  decorators: [
    (Story) => (
      <div className="rounded-card-lg border border-glass-edge bg-pearl-light p-6 shadow-pearl-panel">
        <Story />
      </div>
    ),
  ],
};
