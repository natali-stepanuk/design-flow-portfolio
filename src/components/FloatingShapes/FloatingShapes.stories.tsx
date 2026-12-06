import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FloatingShapes } from "./FloatingShapes";
import type { FloatingShape } from "./FloatingShapes";

const docs = `
Декоративні скляні форми Warm Pearl Glass: **круг, закруглений квадрат, трикутник із м'якими кутами, арка**. Взято з першого екрана (фон B), у секціях підключається до кожної окремо (зокрема «Процес роботи»: три форми в найвільніших місцях, \`docs/design-system.md\`, 6.4), разом із реальним контентом і фото.

## Параметри форми (\`shapes[]\`)

| Параметр | Значення | За замовчуванням | Що робить |
|---|---|---|---|
| \`kind\` | \`circle\`, \`square\`, \`triangle\`, \`arch\` | обов'язковий | Форма |
| \`tone\` | \`rose\`, \`terracotta\`, \`milk\`, \`powder\` | \`rose\` | Градієнт палітри (champagne → powder, terracotta, milk, powder) |
| \`size\` | \`sm\`, \`md\`, \`lg\` | \`md\` | Розмір; нижче 768 менший (48/80/112 px проти 64/112/160) |
| \`opacity\` | \`soft\` 50 %, \`medium\` 75 %, \`full\` | \`medium\` | Прозорість |
| \`float\` | 1–4 | за порядком | Паріння: своя амплітуда, цикл (5,5–7,5 с) і фаза |
| \`className\` | Tailwind | немає | Положення (\`right-6 top-8\`, \`left-full ml-8\`) і нахил (\`-rotate-12\`) |
| \`mobile\` | \`true\` | \`false\` | Показати й нижче 768 (інакше форма там прихована) |
| \`showFrom\` | \`md\`, \`lg\` | \`md\` | З якої ширини показувати (\`lg\` для країв секцій із вузьким текстом) |
| \`gloss\` | \`true\` | \`false\` | Об'єм: перелив \`pearl-sheen-*\` і верхній відблиск (використано в «Процесі роботи» на десктопі) |

## Правила

- Батьківська секція має бути \`relative isolate\`: контейнер лежить на \`-z-10\`, тобто під вмістом секції.
- Контейнер \`aria-hidden\`, \`pointer-events: none\`; форми не перехоплюють кліки й не читаються скрінрідером.
- Не більше 2–3 форм на велику секцію; ставити лише в порожні поля, не на текст, поля форм, кнопки, фото й конверт з марками. Після зміни розташування перевірити накладання на 375, 768, 1024 і 1440 px.
- Нижче 768 форм менше (приховані, крім \`mobile\`) і вони менші. Горизонтального скролу немає: контейнер у межах секції, а сторінка в \`layout\` має \`overflow-x: clip\`.
- Паріння (\`glass-float\`) зупиняється при \`prefers-reduced-motion\`.

## Токени

Кольори \`brand-milk/champagne/powder/terracotta/clay\`, світлий контур \`glass-edge\`, тіні \`box-shadow\` (для SVG-трикутника \`drop-shadow\`; поза 3D-сценами), \`blur\` скла \`--glass-blur\`, \`rounded-card\`, \`rounded-full\`.
`;

const meta = {
  title: "Components/FloatingShapes",
  component: FloatingShapes,
  parameters: { layout: "fullscreen", docs: { description: { component: docs } } },
} satisfies Meta<typeof FloatingShapes>;

export default meta;
type Story = StoryObj<typeof meta>;

type Args = Pick<FloatingShape, "kind" | "tone" | "size" | "opacity" | "float">;

/** Одна форма з перемикачами в Controls. */
export const Default: StoryObj<Args> = {
  args: { kind: "circle", tone: "rose", size: "lg", opacity: "full", float: 1 },
  argTypes: {
    kind: { control: "inline-radio", options: ["circle", "square", "triangle", "arch"] },
    tone: { control: "inline-radio", options: ["rose", "terracotta", "milk", "powder"] },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    opacity: { control: "inline-radio", options: ["soft", "medium", "full"] },
    float: { control: "inline-radio", options: [1, 2, 3, 4] },
  },
  render: (args) => (
    <section className="relative isolate m-8 h-80 overflow-clip rounded-card border border-glass-edge bg-contact-panel p-8 shadow-contact-panel">
      <FloatingShapes shapes={[{ ...args, mobile: true, className: "left-1/2 top-1/2 -ml-16 -mt-16" }]} />
      <p className="font-pearl text-pearl-lead text-brand-chestnut">Форма лежить під вмістом секції.</p>
    </section>
  ),
};

/** Усі чотири форми й тони поруч, плюс приклад секції з двома формами по краях тексту. */
export const Composition: Story = {
  args: { shapes: [] },
  render: () => (
    <div className="flex flex-col gap-8 bg-canvas p-8">
      <section className="relative isolate grid h-72 grid-cols-4 gap-8 overflow-clip rounded-card bg-pearl-light p-8">
        <FloatingShapes
          shapes={[
            { kind: "circle", tone: "rose", size: "lg", mobile: true, className: "left-8 top-8" },
            { kind: "square", tone: "terracotta", size: "lg", opacity: "full", mobile: true, className: "left-1/4 top-8 -rotate-12" },
            { kind: "triangle", tone: "milk", size: "lg", opacity: "full", mobile: true, className: "left-1/2 top-8" },
            { kind: "arch", tone: "powder", size: "lg", opacity: "full", mobile: true, className: "left-3/4 top-8" },
          ]}
        />
      </section>
      <section className="relative isolate max-w-text">
        <FloatingShapes
          shapes={[
            { kind: "triangle", tone: "rose", size: "lg", className: "left-full ml-8 top-4", showFrom: "lg" },
            { kind: "circle", tone: "milk", size: "sm", className: "left-full top-48 ml-32", showFrom: "lg" },
          ]}
        />
        <h2 className="font-pearl text-pearl-h2 text-brand-chocolate">Форми біля тексту</h2>
        <p className="font-pearl text-pearl-lead text-brand-chestnut">
          Форми стоять у порожньому полі праворуч від вузького тексту (від 1024 px) і не перекривають його.
        </p>
      </section>
    </div>
  ),
};
