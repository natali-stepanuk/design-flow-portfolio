import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { GlassButton } from "./GlassButton";

const docs = `
Скляна кнопка стилю Warm Pearl Glass. **Поки не застосована до сторінок**: готові сторінки досі використовують \`Button\`. Показана для візуального погодження.

## Параметри

| Параметр | Значення | За замовчуванням | Що робить |
|---|---|---|---|
| \`variant\` | \`primary\`, \`secondary\` | \`primary\` | Насичена (Terracotta Glass) або світла (Pearl Light) |
| \`size\` | \`md\`, \`lg\` | \`md\` | Розмір (\`px-6 py-3\` / \`px-8 py-4\`) |
| \`disabled\` | \`true\`, \`false\` | \`false\` | Вимикає кнопку (\`aria-disabled\`), лишається у фокусі |
| \`disabledReason\` | текст | немає | Пояснення під вимкненою кнопкою |
| \`loading\` | \`true\`, \`false\` | \`false\` | Спінер, \`aria-busy\`, клік заблоковано |
| \`href\` | адреса | немає | Робить кнопку посиланням з тим самим виглядом |

## Шари

1. Градієнт (primary: Terracotta Glass + затемнення \`glass-scrim\`; secondary: Pearl Light).
2. Верхній відблиск \`glass-gloss\` лише в верхній третині кнопки.
3. Внутрішні тіні (світла кромка зверху, м'яке затемнення знизу) і зовнішня тепла тінь: об'єм.
4. Смуга світла \`glass-sheen\`, що проходить при hover (0,9 с).

## Стани

- **default**: спокій.
- **hover**: підйом на 1 px, більша тінь, прохід відблиску.
- **active**: притиснута (\`scale 0.98\`), внутрішня тінь.
- **focus** (Tab): контур \`focus-ring\` 3 px з відступом 2 px.
- **disabled**: пласка, \`surface\`, текст \`ink-muted\`, без скла й відблиску.
- **loading**: спінер перед написом, \`aria-busy\`, \`pointer-events: none\`.

## Перламутровий варіант (\`pearl\`)

При hover: смуга світла з рожевою облямівкою (\`glass-sheen-pearl\`) плавно проходить за 1,1 с, градієнт Terracotta Glass перетікає (зсув на 170 % розміру), з'являється м'яке сяйво Powder. Під час проходу milk на primary не нижче 4,7:1. Разом із \`shape="pill"\` це основна кнопка першого екрана.

## Контраст тексту

Перевірено по всій поверхні градієнта (крок 1 %), WCAG 2.x, мінімум 4,5:1:

| Кнопка | Текст | Мінімум по поверхні | Результат |
|---|---|---|---|
| primary | \`brand-milk\` | 6,15:1 (4,72:1 у момент проходу відблиску) | ✅ |
| secondary | \`brand-chocolate\` | 7,26:1 | ✅ |

**Важливо.** Terracotta Glass без затемнення не дає жодного тексту з контрастом 4,5:1 на всій поверхні: milk на початку градієнта лише 2,73:1, chocolate наприкінці 1,80:1. Тому під текстом лежить \`glass-scrim\` (chocolate 50 %). Це робить початок градієнта темнішим за чисті 135° палітри; якщо потрібен яскравіший коралово-терракотовий, треба погодити інший підхід.

## prefers-reduced-motion

Підйом, притиснення, відблиск і переходи вимкнені; спінер стає статичним кільцем (стан читає \`aria-busy\`). Тіні станів лишаються.

## Токени

\`brand-*\`, \`terracotta-glass\`, \`pearl-light\`, \`glass-scrim\`, \`glass-gloss\`, \`glass-sheen\`, \`shadow-glass-*\`, \`--glass-duration\`, \`--glass-sheen-duration\`, \`focus-ring\`, \`surface\`, \`line\`, \`ink-muted\`; \`rounded-control\`, \`text-button\`.
`;

const meta = {
  title: "Components/GlassButton",
  component: GlassButton,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: docs } } },
  argTypes: {
    variant: { control: "select", options: ["primary", "secondary"] },
    size: { control: "select", options: ["md", "lg"] },
    shape: { control: "select", options: ["control", "pill"] },
    pearl: { control: "boolean" },
    disabled: { control: "boolean" },
    loading: { control: "boolean" },
    disabledReason: { control: "text" },
  },
  args: {
    children: "Написати мені",
    variant: "primary",
    size: "md",
    shape: "control",
    pearl: false,
    disabled: false,
    loading: false,
    disabledReason: "Заповніть форму, щоб надіслати повідомлення.",
  },
} satisfies Meta<typeof GlassButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

const states = [
  { label: "Default", props: {} },
  { label: "Hover", props: { "data-preview": "hover" } },
  { label: "Active", props: { "data-preview": "active" } },
  { label: "Focus", props: { "data-preview": "focus" } },
  { label: "Disabled", props: { disabled: true } },
  { label: "Loading", props: { loading: true } },
] as const;

/** Усі стани обох варіантів поруч (hover, active, focus показані примусово). */
export const AllStates: Story = {
  render: () => (
    <div className="flex flex-col gap-8 bg-canvas p-8">
      {(["primary", "secondary"] as const).map((variant) => (
        <div key={variant} className="flex flex-col gap-4">
          <p className="font-body text-card-caption text-ink-muted">{variant}</p>
          <div className="flex flex-wrap items-start gap-6">
            {states.map(({ label, props }) => (
              <div key={label} className="flex flex-col items-start gap-2">
                <GlassButton variant={variant} {...props}>
                  {label}
                </GlassButton>
                <span className="font-body text-card-caption text-ink-muted">{label}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  ),
};
