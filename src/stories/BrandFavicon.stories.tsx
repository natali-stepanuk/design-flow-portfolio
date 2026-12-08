import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import fav16 from "@/assets/brand/favicon-16.png";
import fav32 from "@/assets/brand/favicon-32.png";

const docs = `
Favicon сайту з фірмового знака \`BrandMark\` (затверджений логотип, 2026-12-08). Кольори, скло, відблиски й композиція — з оригіналу без змін; для favicon знак лише щільніше обрізано по скляних формах (м'яку зовнішню тінь, яка на 16 px однаково не видна, відкинуто), щоб він займав усю клітинку.

## Файли (Next.js App Router, підключаються автоматично)

| Файл | Розмір | Призначення |
|---|---|---|
| \`src/app/favicon.ico\` | 16, 32, 48 (PNG усередині ICO) | вкладка браузера, закладки |
| \`src/app/icon.png\` | 192 × 192, прозорий фон | Android, сучасні браузери |
| \`src/app/apple-icon.png\` | 180 × 180, фон оригіналу | iOS (прозорість iOS заливає чорним, тому взято оригінал із його фоном) |
| \`src/assets/brand/favicon-16.png\`, \`favicon-32.png\` | 16, 32 | лише для цієї перевірки в Storybook |

## Читабельність (перевірено)

- **32 × 32:** знак упізнаваний: дві скляні форми, літера N і терракотова крапка читаються на світлій, сірій і темній вкладці.
- **16 × 16:** читається як тепла скляна форма; тонкий штрих N займає близько 1 px і майже зливається, крапка зникає. Упізнавання тримається на силуеті й кольорі, а не на літері.
- Спрощену версію для 16 px (товщий штрих N, без другої форми) без погодження авторки не робимо: це зміна композиції логотипа.
`;

const meta = {
  title: "Foundations/Favicon",
  parameters: { docs: { description: { component: docs } } },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const surfaces = [
  ["Світла вкладка (milk)", "bg-brand-milk"],
  ["Сторінка (canvas)", "bg-canvas"],
  ["Темна вкладка (chocolate)", "bg-brand-chocolate"],
] as const;

/* Звичайний <img>: favicon показується без оптимізації next/image, піксель у піксель. */
/* eslint-disable @next/next/no-img-element */
function Sample({ src, size, scale }: { src: string; size: number; scale: number }) {
  return (
    <div className="flex items-end gap-4">
      <img src={src} width={size} height={size} alt="" />
      <img
        src={src}
        width={size * scale}
        height={size * scale}
        alt=""
        style={{ imageRendering: "pixelated" }}
      />
    </div>
  );
}

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-col gap-6 font-pearl">
      {surfaces.map(([label, bg]) => (
        <div key={label} className="flex flex-col gap-2">
          <p className="text-card-caption text-brand-chestnut">{label}: 16 і 32 px у реальному розмірі та збільшено</p>
          <div className={`flex w-fit items-end gap-8 rounded-card p-4 ${bg}`}>
            <Sample src={fav16.src} size={16} scale={6} />
            <Sample src={fav32.src} size={32} scale={3} />
          </div>
        </div>
      ))}
    </div>
  ),
};
