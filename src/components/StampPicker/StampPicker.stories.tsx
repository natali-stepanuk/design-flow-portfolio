import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { StampPicker } from "./StampPicker";
import { CONTACT_STAMPS } from "../sections/contactStamps";

const docs = `
Колекція марок авторської колекції «Україна крізь час». **Оригінали завжди на місці, яскраві й доступні**: перетягування створює нову незалежну копію, яку можна наклеїти на конверт скільки завгодно разів. Вибір марки необов'язковий.

## Взаємодія

- **Перетягування (миша, дотик):** копія летить за курсором і, якщо її відпустили над конвертом (\`onDrop\` повертає \`true\`), приклеюється саме там. Повз конверт копія пружно повертається до своєї стопочки.
- **Натискання без перетягування:** марка стає обраною (\`aria-pressed\`, режим наклеювання): далі торкання конверта наклеює копію. Повторне натискання лише скасовує вибір і не чіпає марок на конверті.
- **Клавіатура:** Enter/Пробіл обирає; \`onStampKeyDown\` обробляє стрілки, Enter, Escape для маркера на конверті.

## Стани

| Стан | Вигляд |
|---|---|
| default | марка під малим кутом (−6°…6°), м'яка тінь |
| hover, focus-visible | підіймається на 6 px, трохи збільшується; focus — контур \`focus-ring\` |
| перетягування | у колекції лишається оригінал, за курсором «привид» (збільшений на 12 %, глибока тінь) |
| обрана (\`aria-pressed\`) | збільшена, контур \`accent-text\` |
| disabled | не реагує (поки лист відкрито або конверт закривається) |

## Параметри

| Параметр | Значення | За замовчуванням | Що робить |
|---|---|---|---|
| \`stamps\` | \`{ id, title, src }[]\` | — | Колекція |
| \`armed\` | \`id\` або \`null\` | — | Обрана марка |
| \`onArm\` | функція | — | Обрати чи скасувати вибір |
| \`onDrop\` | функція | — | Копію відпустили; \`true\`, якщо наклеєно |
| \`isOver\` | функція | — | Чи є під точкою грань конверта (підсвітка) |
| \`onDragStateChange\` | функція | — | \`false \\| "ready" \\| "over"\` |
| \`onStampKeyDown\` | функція | — | Клавіші на марці |
| \`hint\`, \`armedHint\`, \`announcement\` | текст | див. код | Підказки й текст для скрінрідера |
| \`disabled\` | boolean | \`false\` | Вимикає вибір |

Розміри: \`w-28\` (нижче 768, сітка 2 × 2), \`w-24\` (768), \`w-20\` (1024), \`w-24\` (від 1280); цілі натискання не менші за 44 × 44. Тривалості: \`--stamp-return-duration\`.
`;

const meta = {
  title: "Components/StampPicker",
  component: StampPicker,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: docs } } },
  argTypes: {
    hint: { control: "text" },
    disabled: { control: "boolean" },
  },
  decorators: [
    (Story) => (
      <div className="max-w-envelope bg-contact-panel p-6">
        <Story />
      </div>
    ),
  ],
  args: {
    stamps: CONTACT_STAMPS,
    armed: null,
    onArm: () => {},
    onDrop: () => false,
  },
} satisfies Meta<typeof StampPicker>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: {},
  render: function Render(args) {
    const [armed, setArmed] = useState<string | null>(args.armed);
    return <StampPicker {...args} armed={armed} onArm={setArmed} />;
  },
};
