import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import cover from "@/assets/work-cover.svg";
import { WorkCard } from "./WorkCard";

const docs = `
Картка роботи для списку кейсів (/work): обкладинка, назва, роль і рік, теги, короткий опис. Уся картка клікабельна.

## Параметри

| Параметр | Значення | За замовчуванням | Що робить |
|---|---|---|---|
| \`title\` | текст | немає | Назва роботи |
| \`description\` | текст | немає | Короткий опис, один-два речення |
| \`cover\` | імпортована картинка або шлях із \`public\` | немає | Обкладинка; без неї порожня підкладка \`card-inner-1\` |
| \`coverAlt\` | текст | порожній | Опис картинки для скрінрідера |
| \`href\` | адреса | немає | Куди веде картка |
| \`role\`, \`year\` | текст, число | немає | Рядок «роль · рік» |
| \`tags\` | список | порожній | До трьох тегів \`InfoTag\` |
| \`headingLevel\` | \`h2\`, \`h3\` | \`h3\` | Рівень заголовка |
| \`priority\` | так/ні | ні | Обкладинка завантажується одразу |

## Стани

- **default**: скляна картка \`.glass-card\` з рамкою \`brand-champagne\`.
- **hover**: підйом 2 px, прохід світла, назва підкреслюється (без руху з \`prefers-reduced-motion\`).
- **focus**: контур \`focus-ring\` 3 px.

## Правила

- Ширину задає контейнер. Обкладинка в пропорції 3:2 показується повністю (\`object-contain\`), вільні поля — \`card-inner-1\`.
- Не клади всередину інші кнопки чи посилання.
`;

const meta = {
  title: "Components/WorkCard",
  component: WorkCard,
  tags: ["autodocs"],
  parameters: {
    docs: { description: { component: docs } },
  },
  decorators: [
    (Story) => (
      <div className="w-1/2">
        <Story />
      </div>
    ),
  ],
  argTypes: {
    title: { control: "text" },
    description: { control: "text" },
    coverAlt: { control: "text" },
    href: { control: "text" },
    cover: { control: false },
    role: { control: "text" },
    year: { control: "number" },
    tags: { control: "object" },
    headingLevel: { control: "inline-radio", options: ["h2", "h3"] },
  },
  args: {
    title: "Редизайн мобільного застосунку",
    description: "Нова навігація й головний екран для сервісу доставки.",
    cover,
    coverAlt: "Макет головного екрана застосунку",
    href: "#",
    role: "UX/UI Designer",
    year: 2026,
    tags: ["Mobile App", "UX/UI Design"],
  },
} satisfies Meta<typeof WorkCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
