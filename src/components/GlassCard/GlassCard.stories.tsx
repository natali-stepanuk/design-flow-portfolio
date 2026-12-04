import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { GlassCard } from "./GlassCard";

const docs = `
Скляна картка в стилі Warm Pearl Glass: напівпрозора заливка \`glass-fill\` (milk 70 %), розмиття фону (blur 16, saturate 170 %), світла кромка. **Поки не застосована до сторінок.**

## Параметри

| Параметр | Значення | За замовчуванням | Що робить |
|---|---|---|---|
| \`title\` | текст | немає | Заголовок |
| \`description\` | текст | немає | Короткий опис |
| \`href\` | адреса | немає | Уся картка стає посиланням |
| \`children\` | вміст | немає | Додатковий вміст |

## Стани

- **default**: скло з тінню \`shadow-glass-card\`.
- **hover** (лише з \`href\`): підйом на 2 px, прохід відблиску.
- **focus** (Tab): контур \`focus-ring\` 3 px.
- Без \`href\` картка статична й не підказує клікабельність.

## Контраст

Текст \`brand-chocolate\` на склі, що лежить над градієнтами палітри: мінімум 7,92:1 (найгірший фон chocolate), над Clay 9,90:1. Умова: заливка не прозоріша за 70 %.

## Токени

\`glass-fill\`, \`glass-edge\`, \`shadow-glass-card\`, \`glass-sheen-card\`, \`brand-champagne\` (межа), \`brand-chocolate\`, \`rounded-card\`, \`text-card-title\`, \`text-card-caption\`.
`;

const meta = {
  title: "Components/GlassCard",
  component: GlassCard,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: docs } } },
  argTypes: { href: { control: "text" } },
  args: {
    title: "Alerio",
    description: "Мобільний застосунок: від дослідження до прототипу.",
  },
  decorators: [
    (Story) => (
      <div className="bg-rose-champagne p-8">
        <div className="max-w-sm"><Story /></div>
      </div>
    ),
  ],
} satisfies Meta<typeof GlassCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = { args: { href: "#" } };

export const OnEachGradient: Story = {
  render: (args) => (
    <div className="grid gap-6 md:grid-cols-3">
      {(["bg-pearl-light", "bg-rose-champagne", "bg-deep-luxury"] as const).map((bg) => (
        <div key={bg} className={`${bg} rounded-card p-6`}>
          <GlassCard title={args.title} description={args.description} href="#" />
        </div>
      ))}
    </div>
  ),
};
