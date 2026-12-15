import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FormField } from "./FormField";

const docs = `
Текстове поле форми з підписом: «Ім'я», «Email», «Повідомлення». Буває однорядковим і багаторядковим. Підпис завжди над полем. Має шість станів, а помилка показується текстом, іконкою і межею, а не самим кольором.

## Параметри

| Параметр | Значення | За замовчуванням | Що робить |
|---|---|---|---|
| \`label\` | текст | немає (обов'язковий) | Підпис над полем |
| \`defaultValue\` | текст | порожньо | Початкове значення; непорожнє дає стан «заповнене» |
| \`error\` | текст | немає | Текст помилки; якщо заданий, поле в стані помилки |
| \`hint\` | текст | немає | Підказка під полем (\`ink-muted\`, \`text-card-caption\`); за помилки замість неї текст помилки |
| \`multiline\` | \`true\`, \`false\` | \`false\` | Багаторядкове поле (\`<textarea>\`) |
| \`rows\` | число | \`4\` | Висота багаторядкового поля в рядках |
| \`id\` | текст | створюється сам | Власний id поля, щоб на нього посилатися |
| \`autoComplete\` | як у HTML: \`name\`, \`email\`, \`off\` тощо | немає | Підказка браузеру для автозаповнення |
| \`disabled\` | \`true\`, \`false\` | \`false\` | Вимикає поле |
| \`type\`, \`placeholder\`, \`name\`, \`required\` та інші | як у \`<input>\` або \`<textarea>\` | \`type="text"\` | Звичайні властивості поля (у багаторядкового немає \`type\`) |

## Варіанти

- **однорядкове** (за замовчуванням): \`<input>\`.
- **багаторядкове** (\`multiline\`): \`<textarea>\`, 4 рядки; користувач може змінити розмір. Стани й вигляд ті самі.

## Стани

- **default**: межа \`ink-muted\` (контраст з фоном 7,08:1, мінімум 3:1), фон \`canvas\`.
- **hover**: межа темнішає до \`ink\` за 200 мс (без руху; при \`prefers-reduced-motion\` одразу).
- **focus** (клік або Tab): контур \`focus-ring\` завтовшки 3 px з відступом 2 px, контраст не менше 3:1.
- **заповнене**: те саме, що default, але з текстом \`ink\`. У Controls задай \`defaultValue\`.
- **помилка**: межа \`danger\`, під полем іконка й текст помилки кольором \`danger\`. Поле має \`aria-invalid\`, текст зв'язаний через \`aria-describedby\`. Перед текстом є візуально прихований префікс «Помилка:», його чує скрінрідер, тому в \`error\` це слово не пиши.
- **disabled**: заливка \`surface\`, межа \`line\`, текст \`ink-muted\`, курсор «заборонено», без hover.

## Токени

- Кольори: \`canvas\`, \`ink\`, \`ink-muted\`, \`danger\`, \`line\`, \`surface\`, \`focus-ring\`.
- Текст: \`text-menu\` для підпису й значення, \`text-card-caption\` для помилки, шрифт \`font-body\`.
- Радіус: \`rounded-control\`.
- Відступи: числа 2, 3, 4 (\`gap-2\`, \`px-4\`, \`py-3\`).

## Коли використовувати

- Короткий текстовий ввід у формі: ім'я, email, тема.
- Довгий текст (повідомлення) з \`multiline\`.
- Для імені та email задавай \`autoComplete\`.
- Якщо форма має зведення помилок, задай полю \`id\` і посилайся на нього: \`<a href="#email">\`. id має бути унікальним на сторінці.
- Пиши в помилці, що виправити («Введіть email у форматі name@example.com»), а не лише «Помилка».
- Не прибирай підпис і не заміняй його підказкою всередині поля.
- Не використовуй для вибору зі списку.

## Як брати в код

\`\`\`tsx
import { FormField } from "@/components/FormField/FormField";

<FormField label="Ім'я" name="name" autoComplete="name" />

<FormField id="email" label="Email" type="email" autoComplete="email" error="Введіть email у форматі name@example.com" />

<FormField label="Повідомлення" name="message" multiline hint="До 1000 символів" />

<FormField label="Тема" disabled defaultValue="Співпраця" />
\`\`\`
`;

const meta = {
  title: "Components/FormField",
  component: FormField,
  tags: ["autodocs"],
  parameters: {
    docs: { description: { component: docs } },
  },
  argTypes: {
    label: { control: "text" },
    defaultValue: { control: "text" },
    error: { control: "text" },
    hint: { control: "text" },
    multiline: { control: "boolean" },
    id: { control: "text" },
    autoComplete: { control: "text" },
    disabled: { control: "boolean" },
  },
  args: {
    label: "Email",
    defaultValue: "",
    error: "",
    hint: "",
    multiline: false,
    id: "",
    autoComplete: "",
    disabled: false,
  },
  render: (args) => (
    <FormField
      key={`${args.multiline}-${args.defaultValue}`}
      {...args}
      autoComplete={args.autoComplete || undefined}
    />
  ),
} satisfies Meta<typeof FormField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
