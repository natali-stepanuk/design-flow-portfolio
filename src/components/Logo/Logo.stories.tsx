import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Logo } from "./Logo";

const docs = `
Логотип для шапки сайту: ім'я «Наталія Рашевська» та підпис «UX/UI Designer». Усе разом є посиланням на початок сторінки.

## Параметри

| Параметр | Значення | За замовчуванням | Що робить |
|---|---|---|---|
| \`href\` | адреса | \`#top\` | Куди веде логотип |

## Стани

- **default**: ім'я \`ink\`, підпис \`accent-text\`.
- **hover**: ім'я підкреслюється.
- **focus** (з клавіатури, Tab): контур \`focus-ring\` завтовшки 3 px з відступом 2 px.
- Вимкненого стану немає: це посилання на початок сторінки.

## Токени

- Кольори: \`ink\`, \`accent-text\`, \`focus-ring\`.
- Ім'я: \`font-pearl\` (Golos Text), \`text-pearl-card-title\` (18), від 768 \`text-pearl-greeting\` (20), колір \`brand-chocolate\`.
- Підпис: \`font-pearl\`, \`text-pearl-logo-caption\` (12), колір \`brand-chocolate\`.
- Між рядками 4 px (\`gap-1\`), радіус контуру \`rounded-control\`.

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
