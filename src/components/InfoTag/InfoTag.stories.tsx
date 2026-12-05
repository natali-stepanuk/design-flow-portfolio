import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { InfoTag } from "./InfoTag";
import { GlassButton } from "@/components/GlassButton/GlassButton";

const meta = {
  title: "Components/InfoTag",
  component: InfoTag,
  parameters: {
    docs: {
      description: {
        component: `
Інформаційний тег (погоджено 2026-12-05; \`docs/design-system.md\`, 7.1): статична пілюля «іконка + підпис» для тез і позначок на \`/about\`.

**Параметри:** \`children\` (підпис), \`icon\` (ім'я з набору лінійних іконок \`infoIcons\`) або \`iconNode\` (власна іконка 16 px), \`className\` (лише для розкладки: ширина, відступ зовні). Елемент \`li\`, тож тегів завжди кілька в \`<ul>\`.

**Вигляд (єдиний):** \`rounded-pill\` (9999 px), висота \`h-9\` (36 px), \`px-3\`, \`gap-2\`, іконка зліва 16 px \`brand-chestnut\`, підпис \`text-card-caption\` (14/20, 400) \`brand-chocolate\`; фон \`glass-fill\`, рамка 1 px \`brand-champagne\`.

**Правила:** не інтерактивний: без hover, focus, active, \`cursor-default\`, не робити посиланням чи кнопкою. Від \`GlassButton\` відрізняється плоским виглядом (без градієнта, тіні, відблиску), меншим розміром і тонкою жирністю. Підпис короткий, в один рядок; іконка лише з набору \`infoIcons\`. Кілька тегів у \`<ul className="flex flex-wrap gap-2">\`. Доступний на \`canvas\`, \`bg-pearl-light\` і \`glass-fill\`.
`,
      },
    },
  },
  argTypes: {
    icon: { control: "select", options: ["people", "process", "shield", "fork", "analytics", "pen", "palette", "magnifier", "cap", "chip", "sparkle", "gear", "box"] },
    children: { control: "text" },
  },
  args: { children: "Сучасні технології", icon: "chip" },
  decorators: [(Story) => <ul className="flex p-6"><Story /></ul>],
} satisfies Meta<typeof InfoTag>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Тег поруч із кнопкою: різні за призначенням і вигляду. */
export const NextToGlassButton: Story = {
  decorators: [
    () => (
      <div className="flex flex-col items-start gap-4 p-6">
        <ul className="flex flex-wrap gap-2">
          <InfoTag icon="people">Люди</InfoTag>
          <InfoTag icon="process">Процеси</InfoTag>
          <InfoTag icon="sparkle">Штучний інтелект</InfoTag>
        </ul>
        <GlassButton shape="pill" pearl>Обговорити проєкт</GlassButton>
      </div>
    ),
  ],
};
