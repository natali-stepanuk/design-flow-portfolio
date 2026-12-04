import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, userEvent, within } from "storybook/test";
import { Logo } from "../Logo/Logo";
import { Header } from "../sections/Header";
import { Navigation } from "./Navigation";

const items = [
  { id: "services", label: "Послуги", href: "#services" },
  { id: "process", label: "Процес роботи", href: "#process" },
  { id: "about", label: "Про мене", href: "#about" },
  { id: "contacts", label: "Контакти", href: "#contacts" },
];

const docs = `
Навігація сайту в шапці: одна горизонтальна «пілюля» з ім'ям і підписом (\`brand\`) ліворуч та меню праворуч. На широкому екрані (від 1024 px) пункти стоять у рядок, на телефоні й планшеті замість них кнопка з іконкою бургера. Відкрите меню лежить поверх контенту й не зсуває сторінку вниз. Вузький екран дивись через Viewport у тулбарі Storybook (іконка з прямокутником, наприклад Mobile).

## Параметри

| Параметр | Значення | За замовчуванням | Що робить |
|---|---|---|---|
| \`brand\` | будь-який вміст, зазвичай \`<Logo />\` | немає | Що стоїть у пілюлі ліворуч |
| \`items\` | масив \`{ id, label, href }\` | немає (обов'язковий) | Пункти меню |
| \`activeId\` | \`id\` одного з пунктів | немає | Який пункт активний (поточна секція чи сторінка) |
| \`label\` | текст | \`Головне меню\` | Назва меню для скрінрідера |
| \`openLabel\` | текст | \`Меню\` | Назва кнопки-бургера для скрінрідера |
| \`closeLabel\` | текст | \`Закрити\` | Назва кнопки для скрінрідера, коли меню відкрите |

## Стани пункту

Мінімалістичний стиль: пункт — лише текст, без власної підкладки, рамки й підкреслення. Перевір стани в історії вживу: наведи мишу (hover), пройди клавішею Tab (focus), перемкни \`activeId\` у Controls (активний).

- **default**: тільки текст \`ink-muted\`.
- **hover**: плавно (200 мс) колір літер змінюється на \`accent-text\` і під текстом з'являється така сама теракотова крапка, як в активного пункту. Фон і підкреслення не додаються.
- **focus** (з клавіатури, Tab): контур \`focus-ring\` завтовшки 3 px з відступом 2 px, контраст з фоном не менше 3:1.
- **активний**: текст \`accent-text\` і під ним по центру маленька кругла теракотова крапка \`accent-text\` (близько 6 px). Крапка постійна лише в активного розділу, при hover вона показується й в інших пунктів; при переході до іншого розділу постійна крапка переміщується. Крапка з'являється плавно (300 мс). Окрім кольору й крапки пункт має \`aria-current\` (\`location\` для якорів \`#…\`, інакше \`page\`), тож стан передається і скрінрідеру.

## Перелив і рух

- Пілюля на всіх ширинах має легкий перламутровий перелив теплих відтінків палітри (клас \`nav-pill\` у \`globals.css\`): повільно, 16 с в один бік і назад, лише CSS.
- Відкрита мобільна панель переливу не має.
- При \`prefers-reduced-motion\` перелив зупинений (статичний градієнт), крапка з'являється без переходу.
- Поточну секцію компонент сам не визначає: її передають через \`activeId\` (на головній це робить \`Header\`).

## Вузький екран

- Нижче 1024 px (\`lg\`) пункти ховаються, показується кнопка (\`Button\`, варіант \`secondary\`) з іконкою бургера, \`aria-label\` і \`aria-expanded\`. У відкритому стані іконка стає хрестиком. Кнопка без рамки на телефоні й планшеті; контур фокуса лишається.
- Відкрите меню — панель під кнопкою, вирівняна по правому краю, поверх контенту: фон \`canvas\`, межа \`border-interactive\`, кути \`rounded-card\`. Контент під нею не зсувається.
- Кнопка відкриває меню клавішами Enter і Space, має \`aria-expanded\` та \`aria-controls\`. Закрите меню недоступне для Tab.
- Закривається клавішею **Escape** (фокус повертається на кнопку), кліком поза меню, вибором пункту (і поточного теж) або коли фокус виходить за межі меню (Tab, Shift+Tab).
- Історії \`RouteHome\`, \`RouteAbout\`, \`RouteContact\` показують реальну шапку з активним пунктом за маршрутом (\`usePathname\`), \`MenuClosed\` і \`MenuOpen\` — мобільне меню.

## Токени

- Кольори: \`canvas\`, \`ink-muted\`, \`accent-text\` (hover, активний, крапка), \`border-interactive\` (рамка пілюлі й панелі), \`focus-ring\`. Перелив: \`canvas\`, \`card-1\`, \`card-inner-3\`, \`surface\`, \`accent\` (у світлих сумішах).
- Текст: \`text-menu\`, шрифт \`font-body\`.
- Радіуси: \`rounded-pill\` (пілюля), \`rounded-control\` (контур фокуса пункту), \`rounded-card\` (панель на вузькому екрані й круглість крапки).
- Пілюля: на всю ширину контейнера, без суцільної заливки, з переливом, рамка 1 px, відступи \`py-2\`, \`pl-6\`, \`pr-2\`; пункти заввишки 48 px.
- Відступи: числа 2, 3, 4, 6 (\`px-4\`, \`py-4\`, \`lg:px-3\`, \`lg:py-3\`, \`gap-2\`, \`p-2\`, \`mt-2\`, \`bottom-2\`).

## Коли використовувати

- Одна навігація на сторінку, у шапці, з 3–5 пунктами.
- Активним став пункт сторінки, на якій користувач зараз.
- Не використовуй для дій (надіслати, відкрити): для цього є \`Button\`.
- Не став кілька навігацій з однаковою назвою на одній сторінці: різним меню дай різні \`label\`.

## Як брати в код

\`\`\`tsx
import { Navigation } from "@/components/Navigation/Navigation";

const items = [
  { id: "about", label: "Про мене", href: "/about" },
  { id: "works", label: "Роботи", href: "/works" },
  { id: "contacts", label: "Контакти", href: "/contacts" },
];

<Navigation brand={<Logo />} items={items} activeId="works" />
\`\`\`
`;

const meta = {
  title: "Components/Navigation",
  component: Navigation,
  tags: ["autodocs"],
  parameters: {
    docs: { description: { component: docs } },
  },
  argTypes: {
    activeId: {
      control: "select",
      options: ["", ...items.map((item) => item.id)],
      description: "Активний пункт (порожньо: немає активного)",
    },
    items: { control: false },
    brand: { control: false },
  },
  args: {
    brand: <Logo />,
    items,
    activeId: "process",
  },
  render: (args) => (
    <div className="font-body">
      <Navigation {...args} activeId={args.activeId || undefined} />
      <p className="mt-6 text-lead text-ink">
        Контент сторінки під меню. Відкрите меню на вузькому екрані лягає поверх
        цього тексту і не зсуває його вниз.
      </p>
    </div>
  ),
} satisfies Meta<typeof Navigation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

/*
  Реальна шапка сайту з підміненою адресою (usePathname): активний пункт
  визначається маршрутом, як на сайті.
*/
const route = (pathname: string): Story => ({
  render: () => <Header />,
  parameters: { nextjs: { navigation: { pathname } } },
  globals: { viewport: { value: "desktop", isRotated: false } },
});

/** Маршрут `/`: окремого активного пункту немає, його визначають секції під час прокручування. */
export const RouteHome: Story = route("/");

/** Маршрут `/about`: активний «Про мене» (`aria-current="page"`). */
export const RouteAbout: Story = {
  ...route("/about"),
  play: async ({ canvasElement }) => {
    const link = within(canvasElement).getByRole("link", { name: "Про мене" });
    await expect(link).toHaveAttribute("aria-current", "page");
  },
};

/** Маршрут `/contact`: активний «Контакти» (`aria-current="page"`). */
export const RouteContact: Story = {
  ...route("/contact"),
  play: async ({ canvasElement }) => {
    const link = within(canvasElement).getByRole("link", { name: "Контакти" });
    await expect(link).toHaveAttribute("aria-current", "page");
  },
};

const mobile: Story = {
  render: () => <Header />,
  parameters: { nextjs: { navigation: { pathname: "/about" } } },
  globals: { viewport: { value: "mobile1", isRotated: false } },
};

/** Мобільне меню закрите: кнопка з `aria-expanded="false"`, пунктів немає в порядку Tab. */
export const MenuClosed: Story = {
  ...mobile,
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).getByRole("button", { name: "Меню" });
    await expect(button).toHaveAttribute("aria-expanded", "false");
  },
};

/** Мобільне меню відкрите: `aria-expanded="true"`, кнопка змінюється на «Закрити». */
export const MenuOpen: Story = {
  ...mobile,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Меню" }));
    await expect(canvas.getByRole("button", { name: "Закрити" })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
  },
};
