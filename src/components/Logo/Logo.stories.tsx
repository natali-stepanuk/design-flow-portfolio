import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Logo } from "./Logo";

const docs = `
Логотип для шапки сайту: фірмовий знак \`BrandMark\` (скляна літера N, 2026-12-08) ліворуч, праворуч ім'я «Наталія Рашевська» та підпис «UX/UI Designer». Усе разом є посиланням на початок сторінки.

## Параметри

| Параметр | Значення | За замовчуванням | Що робить |
|---|---|---|---|
| \`href\` | адреса | \`#top\` | Куди веде логотип |

## Стани

- **default**: ім'я \`brand-chocolate\`, підпис \`brand-chestnut\` (#753C30).
- **hover**: ім'я підкреслюється.
- **focus** (з клавіатури, Tab): контур \`focus-ring\` завтовшки 3 px з відступом 2 px.
- Вимкненого стану немає: це посилання на початок сторінки.

## Токени

- Кольори: \`brand-chocolate\` (ім'я), \`brand-chestnut\` (підпис), \`focus-ring\`.
- Ім'я: \`font-pearl\` (Golos Text), \`text-card-title\` (18), від 768 \`text-greeting\` (20), колір \`brand-chocolate\`.
- Підпис (2026-12-08): \`font-pearl\` (Golos Text) Medium 500, \`text-logo-caption\` 13/16 до 768, від 768 \`text-logo-caption-md\` 14/20, колір \`brand-chestnut\` #753C30 (до змін: 12/16, 400, chocolate).
- Між рядками 4 px (\`gap-1\`), радіус контуру \`rounded-control\`.
- Знак \`BrandMark\` (документація: \`Components/BrandMark\`): 44 px до 768, 52 px від 768 (не вище за два рядки тексту, висота шапки не змінюється), відступ до тексту 8 px до 768 і 12 px від 768 (\`gap-2 md:gap-3\`), декоративний (\`alt=""\`). Кольори знака — оригінал авторки, не токени.

## Коли використовувати

- Один раз у шапці кожної сторінки.

## Як брати в код

\`\`\`tsx
import { Logo } from "@/components/Logo/Logo";

<Logo />
\`\`\`
`;

const meta = {
  title: "Components/Logo",
  component: Logo,
  tags: ["autodocs"],
  parameters: {
    docs: { description: { component: docs } },
  },
  argTypes: {
    href: { control: "text" },
  },
  args: {
    href: "#top",
  },
} satisfies Meta<typeof Logo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
