import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { CopyButton } from "./CopyButton";

const docs = `
Кругла кнопка-іконка копіювання в буфер обміну, 44×44 px, з теплою заливкою. Після успіху іконка стає галочкою на 3 секунди, поруч з'являється підтвердження.

## Параметри

| Параметр | Значення | За замовчуванням | Що робить |
|---|---|---|---|
| \`value\` | текст | — | Що копіюється |
| \`label\` | текст | «Скопіювати пошту» | \`aria-label\` кнопки |
| \`copiedText\` | текст | «Скопійовано» | Підтвердження успіху |
| \`errorText\` | текст | «Не вдалося скопіювати пошту. Скопіюйте адресу вручну» | Повідомлення, якщо копіювання не спрацювало |

## Стани

- **default**: заливка \`accent/20\`, іконка \`accent-text\`.
- **hover**: заливка темнішає (\`accent/35\`), кнопка трохи збільшується (плавно).
- **focus** (Tab): контур \`focus-ring\` 3 px з відступом 2 px.
- **copied**: іконка-галочка й текст підтвердження; **error**: текст помилки кольору \`danger\`.
- Вимкненого стану немає: кнопка завжди доступна. Повідомлення стоять у \`role="status"\`, що є на сторінці завжди.
- \`prefers-reduced-motion\`: без плавних переходів і збільшення.

## Токени

- Кольори: \`accent\`, \`accent-text\`, \`danger\`, \`focus-ring\`.
- Форма \`rounded-pill\`, розмір \`size-11\` (44), текст \`text-card-caption\`.

## Як брати в код

\`\`\`tsx
import { CopyButton } from "@/components/CopyButton/CopyButton";

<CopyButton value="name@example.com" />
\`\`\`
`;

const meta = {
  title: "Components/CopyButton",
  component: CopyButton,
  tags: ["autodocs"],
  parameters: {
    docs: { description: { component: docs } },
  },
  argTypes: {
    value: { control: "text" },
    label: { control: "text" },
    copiedText: { control: "text" },
    errorText: { control: "text" },
  },
  args: {
    value: "name@example.com",
    label: "Скопіювати пошту",
    copiedText: "Скопійовано",
    errorText: "Не вдалося скопіювати пошту. Скопіюйте адресу вручну",
  },
} satisfies Meta<typeof CopyButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
