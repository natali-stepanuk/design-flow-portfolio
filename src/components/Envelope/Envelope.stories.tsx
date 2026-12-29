import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Envelope } from "./Envelope";
import sophia from "../../assets/stamps/sophia.webp";

const docs = `
Об'ємний конверт для сторінки «Контакти» на основі анімованих папок першої чернетки (скляна кришка з відблиском, градієнтна задня стінка, нахил кришки, крива 0,7 с) з перламутровими переливами кремового, шампанського, пудрового й теракотового відтінків. З конверта виїжджає листівка; з \`onLetterClick\` вона відкриває модальний лист (docs/contact.md, «Лист із конверта»).

## Параметри

| Параметр | Значення | За замовчуванням | Що робить |
|---|---|---|---|
| \`message\` | текст | «Почнімо з вашої ідеї» | Текст на листівці |
| \`action\` | текст | — | Видимий заклик на листівці («Написати мені ↗»); лише разом з \`onLetterClick\` |
| \`openLabel\` | текст | «Відкрити конверт» | Підпис кнопки, коли закрито (скрінрідер) |
| \`closeLabel\` | текст | «Закрити конверт» | Підпис кнопки, коли відкрито |
| \`className\` | клас | — | Додатковий клас обгортки |
| \`onPressOpen\` | функція | — | Викликається, коли людина натисненням відкриває конверт (не на hover); для звуку |
| \`onLetterClick\` | функція | — | Якщо задано, листівка стає кнопкою (\`aria-haspopup=dialog\`) і передає свій елемент |
| \`forceOpen\` | boolean | \`false\` | Тримає конверт відкритим, поки лист відкрито поверх нього |
| \`locked\` | boolean | \`false\` | Закриває конверт і ігнорує наведення (відправлення) |
| \`letterHidden\` | boolean | \`false\` | Ховає листівку, поки вона перетворена на модальне вікно |
| \`cardRef\` | ref | — | Елемент листівки, щоб повернути на неї фокус |

## Стани й взаємодія

- **default** (спокій): повільний перелив кольорів.
- **hover** (миша): конверт відкривається, листівка виїжджає, скляна кришка нахиляється, по склу проходить відблиск; конверт злегка нахиляється за курсором.
- **touch**: відкривається й закривається натисканням на конверт.
- **Листівка-кнопка** (з \`onLetterClick\`): \`cursor: pointer\`, при наведенні й фокусі один прохід перламутрового відблиску (вимкнений при reduced motion).
- **focus** (Tab): контур \`focus-ring\`. **Enter** або **Пробіл** відкривають і закривають, **Escape** закриває. Листівка-кнопка доступна з клавіатури лише тоді, коли конверт відкритий.
- **prefers-reduced-motion**: перелив і нахил вимкнені, відкриття миттєве.
- Кнопка конверта має \`aria-expanded\` і підпис дії; текст листівки пов'язаний через \`aria-describedby\`.
- Вимкненого стану немає (є \`locked\` на час відправлення): конверт суто декоративний, поки не задано \`onLetterClick\`.

## Токени

- Кольори: \`envelope-cream\`, \`envelope-champagne\`, \`envelope-powder\`, \`envelope-terracotta\`, \`envelope-shade\`, \`envelope-folder-dark\`, \`envelope-highlight\`, \`card-1\`, \`card-inner-1\`; \`ink\`, \`focus-ring\`.
- Розмір і форма: \`max-w-envelope\` (440), \`aspect-envelope\`.
- Тіні: \`--shadow-envelope\`. Анімація: \`--envelope-duration\`, \`--envelope-tilt-duration\`, \`--envelope-pearl-duration\`, \`--envelope-ease\`, \`--envelope-flap-duration\`, \`--envelope-flap-ease\`.
- Клапан обертається навколо верхнього краю (основа нерухома, кінчик піднімається); спершу відкривається клапан, потім виїжджає листівка, при закритті навпаки.
- Марка: \`stamp\` приклеює марку в правий верхній кут (анімація притискання, \`onStampImpact\` у момент притискання для звуку «ляп»); \`stampSlot\` показує пунктирне місце під час перетягування. Вибір марки: \`StampPicker\`.
- Звук: \`onPressOpen\` викликається лише на натискання (не на hover); шурхіт \`playPaperRustle\` і перемикач \`SoundToggle\` лежать поряд (\`paperSound.ts\`).
- Текст листівки: \`font-heading\`, \`text-h3\`, від 1024 \`text-h3-lg\`.
- Стилі шарів лежать у \`globals.css\` (клас \`.envelope*\`); усі розміри всередині в \`cqw\`, тому конверт масштабується разом із шириною.

## Коли використовувати

- Поруч із контактними даними, які доступні й без взаємодії. Не ставити туди обов'язкову інформацію. Повний сценарій «лист із конверта» (модальне вікно, форма, відправлення): \`ContactEnvelope\`.

## Як брати в код

\`\`\`tsx
import { Envelope } from "@/components/Envelope/Envelope";

<Envelope />
\`\`\`
`;

const meta = {
  title: "Components/Envelope",
  component: Envelope,
  tags: ["autodocs"],
  parameters: {
    docs: { description: { component: docs } },
  },
  argTypes: {
    message: { control: "text" },
    action: { control: "text" },
    openLabel: { control: "text" },
    closeLabel: { control: "text" },
    className: { control: "text" },
    forceOpen: { control: "boolean" },
    locked: { control: "boolean" },
    letterHidden: { control: "boolean" },
  },
  args: {
    message: "Почнімо з вашої ідеї",
    action: "Написати мені",
    onLetterClick: () => {},
    openLabel: "Відкрити конверт",
    closeLabel: "Закрити конверт",
  },
  decorators: [
    (Story) => (
      <div className="flex justify-center bg-contact-panel p-8">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Envelope>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

/** Марки на обох боках: рухаються разом із конвертом (перетягніть конверт по горизонталі, щоб обертати). */
export const WithStamps: Story = {
  args: {
    stamps: [
      { uid: 1, v: 0, stampId: "sophia", title: "Софія Київська", src: sophia, face: "front", x: 0.82, y: 0.2, rotation: 6 },
      { uid: 2, v: 0, stampId: "sophia", title: "Софія Київська", src: sophia, face: "front", x: 0.78, y: 0.26, rotation: -8 },
      { uid: 3, v: 0, stampId: "sophia", title: "Софія Київська", src: sophia, face: "back", x: 0.3, y: 0.5, rotation: 10 },
    ],
  },
};
