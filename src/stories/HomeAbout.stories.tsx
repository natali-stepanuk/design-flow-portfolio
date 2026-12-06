import type { ReactNode } from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { About } from "@/components/sections/About";

const docs = `
Коротка секція «Про мене» (\`#about\`) на головній після «Процес роботи». **Погоджено 2026-12-06 і перенесено на головну**; історії рендерять саму секцію \`src/components/sections/About.tsx\`.

- **Розкладка:** асиметрично, фото ліворуч (3:4, токени \`w-photo-sm\` / \`md:w-photo\` / \`lg:w-photo-lg\` / \`xl:w-photo-xl\`), текст і кнопка праворуч по центру вертикально. На 375 фото зверху, текст і кнопка нижче.
- **Фото:** те саме осіннє фото зі сторінки /about (\`about-intro.webp\`), без обрізання обличчя.
- **Обрамлення (відрізняється від /about):** великий напівпрозорий скляний **трикутник** rose за фото (замість арки), що виглядає знизу ліворуч, з об'ємом і парінням (\`FloatingShapes\`, \`gloss\`); **скляна рамка** milk, зсунута вниз і праворуч; terracotta-коло угорі праворуч і крихітне powder-коло внизу ліворуч. Усе \`aria-hidden\`, \`pointer-events: none\`, лише \`box-shadow\`.
- **Токени:** палітра Warm Pearl Glass, Golos Text (H2 \`text-h2*\`, текст \`text-lead\`), \`GlassButton\` pearl pill, \`rounded-card\`.
- **Компактність:** без панелі під текстом; відступи між колонками 32 / 32 / 40 / 64 (\`gap-columns\`, \`gap-columns-xl\`).
- **Кнопка:** «Більше про мене» → \`/about\` (звичайне посилання).
- **Рух:** паріння кіл і трикутника; з \`prefers-reduced-motion\` зупиняються.

Історії: **375**, **768**, **1024**, **1440** та **Comparison** (усі чотири на справжніх ширинах).
`;

const meta = {
  title: "Sections/Home About",
  parameters: { layout: "fullscreen", docs: { description: { component: docs } } },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

/** Обгортка як на головній: бічні відступи й max-w-page. */
function Frame() {
  return (
    <div className="relative overflow-hidden bg-canvas font-pearl text-ink">
      <div className="relative px-4 py-12 md:px-8 md:py-16 lg:px-10 lg:py-20 xl:px-20 xl:py-24">
        <div className="mx-auto w-full max-w-page">
          <About />
        </div>
      </div>
    </div>
  );
}

export const Mobile375: Story = {
  name: "375",
  globals: { viewport: { value: "mobile375", isRotated: false } },
  render: () => <Frame />,
};
export const Tablet768: Story = {
  name: "768",
  globals: { viewport: { value: "tablet768", isRotated: false } },
  render: () => <Frame />,
};
export const Laptop1024: Story = {
  name: "1024",
  globals: { viewport: { value: "laptop1024", isRotated: false } },
  render: () => <Frame />,
};
export const Desktop1440: Story = {
  name: "1440",
  globals: { viewport: { value: "desktop1440", isRotated: false } },
  render: () => <Frame />,
};

const base = "iframe.html?viewMode=story&id=sections-home-about--";

function Row({ w, h, slug }: { w: number; h: number; slug: string }): ReactNode {
  return (
    <div className="flex flex-col gap-2">
      <p className="font-pearl text-pearl-card-title text-brand-milk">{w} px</p>
      <iframe title={`${w}`} src={`${base}${slug}`} width={w} height={h} className="shrink-0 border-0 bg-canvas" />
    </div>
  );
}

/** Усі чотири ширини на справжніх розмірах (iframe, тож брейкпоінти спрацьовують). */
export const Comparison: Story = {
  render: () => (
    <div className="flex flex-col gap-8 overflow-x-auto bg-ink-muted p-8">
      <Row w={1440} h={640} slug="desktop-1440" />
      <Row w={1024} h={560} slug="laptop-1024" />
      <Row w={768} h={520} slug="tablet-768" />
      <Row w={375} h={900} slug="mobile-375" />
    </div>
  ),
};
