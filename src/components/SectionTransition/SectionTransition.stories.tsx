import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { SectionTransition } from "./SectionTransition";

const docs = `
Декоративна смуга-перехід між секціями (Warm Pearl Glass). Лише оформлення: \`aria-hidden\`, тексту на ній не буває. **Поки не застосована до сторінок.**

## Параметри

| Параметр | Значення | За замовчуванням | Що робить |
|---|---|---|---|
| \`shape\` | \`curve\`, \`fade\` | \`curve\` | Вигнутий край або розчинення |
| \`tone\` | \`pearl\`, \`rose\`, \`deep\` | \`pearl\` | Градієнт смуги |
| \`direction\` | \`down\`, \`up\` | \`down\` | Під секцією чи над нею |

Висота 32 px (375), 48 px (від 768). Рух відсутній, тож \`prefers-reduced-motion\` нічого не змінює.

## Токени

\`pearl-light\`, \`rose-champagne\`, \`deep-luxury\`, \`canvas\`.
`;

const meta = {
  title: "Components/SectionTransition",
  component: SectionTransition,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: docs } } },
  argTypes: {
    shape: { control: "select", options: ["curve", "fade"] },
    tone: { control: "select", options: ["pearl", "rose", "deep"] },
    direction: { control: "select", options: ["down", "up"] },
  },
  args: { shape: "curve", tone: "pearl", direction: "down" },
  decorators: [
    (Story) => (
      <div className="bg-canvas">
        <div className="h-24 bg-canvas p-4 font-body text-card-caption text-ink-muted">Секція вище</div>
        <Story />
        <div className="h-24 p-4 font-body text-card-caption text-ink-muted">Секція нижче</div>
      </div>
    ),
  ],
} satisfies Meta<typeof SectionTransition>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
