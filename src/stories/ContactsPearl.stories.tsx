import type { ReactNode } from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { PearlContacts } from "./contactsPearlParts";

const docs = `
**Допрацьоване оформлення секції заявки на головній (\`#contacts\`)**: один завершений варіант на чотирьох контрольних ширинах. **Не перенесено на головну**, чекає на погодження.

Заголовок, підзаголовок, поля й кнопка збережені; \`ContactForm\` (валідація, надсилання, стани) не змінювався, секція \`Contacts.tsx\` і \`/contact\` не чіпались.

- **Праворуч** форма на світлій напівпрозорій перламутровій панелі: \`bg-glass-fill\`, закруглення 24 px (\`rounded-card-lg\`), світла кромка \`glass-edge\`, тінь \`shadow-pearl-panel\`, верхній відблиск \`glass-gloss\` і повільний перелив \`pearl-sheen-*\` (зупиняється при \`prefers-reduced-motion\`).
- **Ліворуч під текстом** композиція з наявних \`FloatingShapes\` з \`gloss\`: велика арка, перламутровий круг, нахилений квадрат і малий трикутник різного розміру й тону, з незалежним парінням \`glass-float\`; м'які світіння milk/champagne позаду. На 375 лишаються три компактні форми у смузі 128 px.
- Під формою текстове посилання «Інші способи зв'язку» → \`/contact\`.

Лише токени Warm Pearl Glass, нових кольорів, тіней і розмірів немає. Текст лежить лише на панелі (Chocolate/Chestnut на milk ≥7:1).

Перегляд: **375**, **768**, **1024**, **1440**.
`;

const meta = {
  title: "Prototypes/Contacts Pearl",
  parameters: { layout: "fullscreen", docs: { description: { component: docs } } },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

function Page({ children }: { children: ReactNode }) {
  return (
    <div className="relative overflow-x-clip bg-canvas px-4 py-12 font-body text-ink md:px-8 md:py-16 lg:px-10 xl:px-20">
      <div className="mx-auto w-full max-w-page">{children}</div>
    </div>
  );
}

const render = () => (
  <Page>
    <PearlContacts />
  </Page>
);

export const Mobile375: Story = {
  name: "375",
  globals: { viewport: { value: "mobile375", isRotated: false } },
  render,
};
export const Tablet768: Story = {
  name: "768",
  globals: { viewport: { value: "tablet768", isRotated: false } },
  render,
};
export const Laptop1024: Story = {
  name: "1024",
  globals: { viewport: { value: "laptop1024", isRotated: false } },
  render,
};
export const Desktop1440: Story = {
  name: "1440",
  globals: { viewport: { value: "desktop1440", isRotated: false } },
  render,
};
