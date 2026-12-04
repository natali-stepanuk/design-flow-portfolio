import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { PearlPanel } from "./PearlPanel";

const docs = `
Перламутрова панель для великих блоків у стилі Warm Pearl Glass. **Поки не застосована до сторінок.**

## Параметри

| Параметр | Значення | За замовчуванням | Що робить |
|---|---|---|---|
| \`variant\` | \`pearl\`, \`rose\`, \`terracotta\`, \`deep\` | \`pearl\` | Градієнт панелі |
| \`as\` | HTML-елемент | \`div\` | Обгортка (\`section\`, \`aside\` тощо) |
| \`children\` | вміст | немає | Вміст панелі |

## Варіанти

| Варіант | Градієнт | Текст | Мінімальний контраст |
|---|---|---|---|
| \`pearl\` | Pearl Light | \`brand-chocolate\` | 7,26:1 ✅ |
| \`rose\` | Rose Champagne як **рамка** 8 px | на внутрішній скляній плашці \`glass-fill-strong\`, \`brand-chocolate\` | понад 10:1 ✅ |
| \`terracotta\` | Terracotta Glass + затемнення \`glass-scrim\` | \`brand-milk\` | 6,15:1 ✅ |
| \`deep\` | Deep Luxury | \`brand-milk\` | 4,65:1 ✅ |

Rose Champagne сам по собі не тримає текст (milk 1,51:1 на початку, chocolate 3,23:1 в кінці), тому текст у ньому лише на внутрішній плашці.

## Токени

\`pearl-light\`, \`rose-champagne\`, \`terracotta-glass\`, \`deep-luxury\`, \`glass-scrim\`, \`glass-fill-strong\`, \`shadow-pearl-panel\`, \`rounded-card\`, \`brand-chocolate\`, \`brand-milk\`. Відступи 24 (375) і 32 (від 768).
`;

const meta = {
  title: "Components/PearlPanel",
  component: PearlPanel,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: docs } } },
  argTypes: {
    variant: { control: "select", options: ["pearl", "rose", "terracotta", "deep"] },
  },
  args: {
    variant: "pearl",
    children: (
      <div className="flex max-w-text flex-col gap-2 font-pearl">
        <h3 className="font-pearl text-pearl-h3 lg:text-pearl-h3-lg">Теплий перламутр</h3>
        <p className="text-pearl-lead">Панель для вступного або «героїчного» блоку: один акцентний градієнт на екран.</p>
      </div>
    ),
  },
  decorators: [(Story) => <div className="bg-canvas p-8"><Story /></div>],
} satisfies Meta<typeof PearlPanel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const AllVariants: Story = {
  render: () => (
    <div className="grid gap-6 md:grid-cols-2">
      {(["pearl", "rose", "terracotta", "deep"] as const).map((variant) => (
        <PearlPanel key={variant} variant={variant}>
          <div className="flex flex-col gap-2 font-pearl">
            <h3 className="font-pearl text-pearl-h3">{variant}</h3>
            <p className="text-pearl-lead">Текст по всій поверхні панелі.</p>
          </div>
        </PearlPanel>
      ))}
    </div>
  ),
};
