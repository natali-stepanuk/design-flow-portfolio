import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { PresentationFolder } from "./PresentationFolder";
import screen1 from "@/assets/projects/alerio-screen-1.webp";
import screen2 from "@/assets/projects/alerio-screen-2.webp";
import screen3 from "@/assets/projects/alerio-screen-3.webp";

const ALERIO = "https://www.behance.net/gallery/252546013/Alerio-UXUI-Design-for-a-Food-Allergy-Management-App";

const slides = [
  { src: screen1, caption: "Сканер: наведіть камеру на страву або штрих-код", alt: "Екран «Сканер» застосунку Alerio: камера націлена на бургер, внизу меню з вкладками" },
  { src: screen2, caption: "Результат: знайдено алерген, арахіс у салаті", alt: "Екран «Результат сканування»: попередження «Знайдено алерген» і горіх арахіс у складі салату" },
  { src: screen3, caption: "Результат: продукт безпечний, можна додати в щоденник", alt: "Екран «Результат сканування»: крем-суп безпечний, кнопки «Додати в щоденник» і «На головну»" },
];

const docs = `
**Інтерактивна папка з мініпрезентацією проєкту** (погоджено 2026-12-05; використано в секції «Мої проєкти» на головній). Тут приклад на Alerio; всі три проєкти в історіях «Sections/Featured Projects». Нових залежностей немає: анімація на CSS і Web Animations API.

**Папка.** Об'ємна, Warm Pearl Glass, передня скляна кришечка в тон папки. Усередині три справжні екрани Alerio, назва, короткий опис і окреме посилання на Behance (працює незалежно від презентації).

**Взаємодія.**
- Hover або фокус: кришечка плавно відкривається, макет трохи піднімається. На дотик макет напіввиглядає з папки.
- Клік, дотик, Enter або Пробіл: макет виїжджає, розгортається в модальну презентацію, фон затемнюється й розмивається.
- Презентація: три слайди, стрілки, індикатор, кнопка «Переглянути повний кейс» (проп \`caseHref\`; на сайті лише для опублікованих у Keystatic кейсів), посилання на Behance, хрестик. Свайп на мобільному (горизонтальний жест, вертикальна прокрутка лишається). Клавіші ←/→ перемикають слайди.
- Закриття (хрестик, Escape, клік поза вікном): презентація зменшується назад у папку, кришечка закривається.

**Доступність.** Нативний \`<dialog>\` + \`showModal()\`: фокус лишається у вікні, фон недоступний, вікно має назву й опис. Фокус потрапляє на хрестик і повертається на папку. Неактивні слайди недоступні скрінрідеру й клавіатурі (\`inert\`), зміна слайда оголошується. Усі цілі ≥44 px, фокус \`focus-ring\`. \`prefers-reduced-motion\`: без руху й переходів.

**Токени.** \`brand-*\`, \`glass-*\`, \`bg-pearl-light\`, \`bg-terracotta-glass\`, \`shadow-pearl-panel\`, \`shadow-glass-card\`, \`text-*\`, \`focus-ring\`. Стилі в \`PresentationFolder.css\`.
`;

const meta = {
  title: "Components/PresentationFolder",
  component: PresentationFolder,
  parameters: { layout: "fullscreen", docs: { description: { component: docs } } },
  args: {
    title: "Alerio",
    caption: "UX/UI-дизайн мобільного застосунку",
    description: "Застосунок для людей з харчовими алергіями: сканує страву або штрих-код і одразу показує алергени.",
    slides,
    behanceUrl: ALERIO,
    caseHref: "/work/alerio",
  },
  decorators: [
    (Story) => (
      <div style={{ minHeight: 640 }} className="flex items-center justify-center bg-canvas px-4 py-16">
        <div className="w-full max-w-contact">
          <Story />
        </div>
      </div>
    ),
  ],
} satisfies Meta<typeof PresentationFolder>;

export default meta;
type Story = StoryObj<typeof meta>;

const vp = (value: string) => ({ viewport: { value, isRotated: false } });

export const Default: Story = { name: "Папка Alerio" };
export const Open1440: Story = { name: "Презентація відкрита · 1440", args: { defaultOpen: true }, globals: vp("desktop1440") };
export const Open768: Story = { name: "Презентація відкрита · 768", args: { defaultOpen: true }, globals: vp("tablet768") };
export const Mobile375: Story = { name: "Мобільний 375 (свайп)", globals: vp("mobile375") };
export const Open375: Story = { name: "Презентація відкрита · 375", args: { defaultOpen: true }, globals: vp("mobile375") };
