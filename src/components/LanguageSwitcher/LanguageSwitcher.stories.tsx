import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { LocaleProvider } from "@/i18n/LocaleProvider";
import type { Locale } from "@/i18n";
import { LanguageSwitcher } from "./LanguageSwitcher";

const docs = `
Перемикач мови UA / EN у шапці. Веде на ту саму сторінку іншою мовою (\`/about\` ↔ \`/en/about\`) звичайним посиланням.

## Параметри

| Параметр | Значення | Що робить |
|---|---|---|
| \`variant\` | \`compact\`, \`row\` | Кнопка з кодом іншої мови (від 768) або рядок «UA / EN» у мобільному меню |
| \`pathname\` | адреса | Поточна сторінка; з неї будується адреса іншою мовою |

## Стани

- **default**: Chocolate, \`text-menu\`, ціль не менше 44 px.
- **hover**: крапка Clay під написом, як у пунктів меню.
- **focus** (з клавіатури): контур \`focus-ring\`.
- **поточна мова** (\`row\`): не посилання, \`aria-current\`, крапка видима.
- Вимкненого стану немає.

## Доступність

Назва посилання починається з видимого коду: «EN — англійська версія» / «UA — Ukrainian version»; \`hrefLang\` задає мову цільової сторінки.
`;

type Args = { variant: "compact" | "row"; pathname: string; locale: Locale };

const meta = {
  title: "Components/LanguageSwitcher",
  parameters: { docs: { description: { component: docs } } },
  argTypes: {
    variant: { control: "inline-radio", options: ["compact", "row"] },
    locale: { control: "inline-radio", options: ["uk", "en"] },
    pathname: { control: "text" },
  },
  args: { variant: "compact", pathname: "/about", locale: "uk" },
  render: ({ locale, variant, pathname }) => (
    <LocaleProvider locale={locale}>
      <LanguageSwitcher variant={variant} pathname={pathname} />
    </LocaleProvider>
  ),
} satisfies Meta<Args>;

export default meta;

export const Playground: StoryObj<typeof meta> = { name: "LanguageSwitcher" };
