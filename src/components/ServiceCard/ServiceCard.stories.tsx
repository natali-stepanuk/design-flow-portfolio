import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ServiceCard } from "./ServiceCard";
import { services } from "../sections/servicesData";

const meta = {
  title: "Components/ServiceCard",
  component: ServiceCard,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component: `
Картка послуги в секції «Послуги» (\`#services\`, погоджено 2026-12-05, \`docs/design-system.md\`, 6.3). Інформаційна (не посилання й не кнопка), лежить у \`<ul>\`.

**Параметри:** \`title\`, \`text\`, \`icon\` (\`landing\`, \`site\`, \`mobile\`, \`redesign\`, \`social\`, \`slides\`), \`index\` (порядковий номер: зсуває фази паріння, переливу й появи, щоб картки не були синхронні).

**Вигляд:** \`rounded-card-lg\` (24 px), \`border-brand-champagne\`, \`bg-glass-fill\`, \`shadow-glass-card\`, відступи 24; об'ємна іконка 96 px на третину виступає над верхньою кромкою (\`-mt-14\`), тому між рядками потрібен вертикальний відступ 48 px. Назва Golos Text 500 (18/28, \`text-ink\`), опис 400 (16/24, \`text-brand-chestnut\`).

**Анімація (лише наявні токени й keyframes, \`ServiceCard.css\`):** паріння іконки (7 с, своя фаза); при hover/фокусі задня й передня площини іконки міняються місцями з поворотом (~0,9 с), символ лишається впізнаваним, повертається плавно; повільний перламутровий перелив поверхні (\`.pearl-sheen-a/b\`, 24 і 32 с, фаза кожної картки своя); внутрішнє підсвічування кромок; при hover широкий діагональний відблиск (1,2 с). Текст і розкладка не зміщуються. \`prefers-reduced-motion\`: паріння, зміна шарів, відблиск і поява вимкнені, перелив зупинений.

Картки з'являються по черзі, коли потрапляють в екран.
`,
      },
    },
  },
} satisfies Meta<typeof ServiceCard>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Одна картка; Controls змінюють текст, іконку й номер. */
export const Default: Story = {
  args: { ...services[0], index: 0 },
  render: (args) => (
    <ul className="max-w-sm px-4 pb-4 pt-16">
      <ServiceCard {...args} />
    </ul>
  ),
};

/** Усі шість карток у сітці секції (1 / 2×3 / 3×2, відступи 24 і 48). */
export const Grid: Story = {
  args: { ...services[0], index: 0 },
  render: () => (
    <ul className="mx-auto mt-8 grid max-w-page gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
      {services.map((s, i) => (
        <ServiceCard key={s.title} {...s} index={i} />
      ))}
    </ul>
  ),
};
