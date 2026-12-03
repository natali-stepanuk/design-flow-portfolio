import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { EnvelopeTools } from "./EnvelopeTools";
import { SoundToggle } from "./SoundToggle";

const docs = `
Компактні керування прикрашеним конвертом (сторінка «Контакти»): скасувати останню марку, очистити конверт, перевернути на інший бік, повернути в початкове положення. Кнопки круглі, 44 × 44, у ряд із перемикачем звуку (\`SoundToggle\`, передається дочірнім елементом).

## Стани кнопки

| Стан | Вигляд |
|---|---|
| default | рамка \`border-interactive\`, \`ink-muted\` |
| hover | заливка \`surface\`, текст \`ink\` |
| focus-visible | контур \`focus-ring\` |
| неактивна | \`aria-disabled\`, межа \`line\`, прозорість 60 %, пояснення в \`title\` (наприклад, «на конверті немає марок») |

## Параметри

| Параметр | Значення | Що робить |
|---|---|---|
| \`canUndo\`, \`canClear\` | boolean | Є марки на конверті |
| \`canReset\` | boolean | Конверт повернуто від початкового положення |
| \`onUndo\`, \`onClear\`, \`onFlip\`, \`onReset\` | функції | Дії |
| \`disabled\` | boolean | Усі кнопки неактивні (лист відкрито або конверт закривається) |
`;

const meta = {
  title: "Components/EnvelopeTools",
  component: EnvelopeTools,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: docs } } },
  argTypes: {
    canUndo: { control: "boolean" },
    canClear: { control: "boolean" },
    canReset: { control: "boolean" },
    disabled: { control: "boolean" },
  },
  args: {
    canUndo: true,
    canClear: true,
    canReset: true,
    onUndo: () => {},
    onClear: () => {},
    onFlip: () => {},
    onReset: () => {},
    children: <SoundToggle />,
  },
  decorators: [
    (Story) => (
      <div className="bg-contact-panel p-6">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof EnvelopeTools>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
