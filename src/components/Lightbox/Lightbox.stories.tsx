import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import photo from "@/assets/about-intro.webp";
import { Lightbox } from "./Lightbox";

const docs = `
Зображення, яке відкривається на весь екран (сторінка кейсу \`/work/[slug]\`).

- Відкриття: натискання, дотик, Enter або Space.
- Два вигляди: вміщене в екран і повний розмір файлу з прокруткою (кнопка з лупою або натискання на зображення).
- Закриття: хрестик, Escape, натискання поза зображенням. Фокус повертається на мініатюру.
- Ширину мініатюри задає контейнер, вигляд — проп \`className\`.
`;

const meta = {
  title: "Components/Lightbox",
  component: Lightbox,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: docs } } },
  decorators: [
    (Story) => (
      <div className="w-1/3">
        <Story />
      </div>
    ),
  ],
  argTypes: { src: { control: false } },
  args: {
    src: photo.src,
    width: photo.width,
    height: photo.height,
    alt: "Наталія в білій вишиванці на осінній алеї",
    className: "h-auto w-full rounded-card shadow-glass-card",
  },
} satisfies Meta<typeof Lightbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
