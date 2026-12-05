import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { PresentationFolder } from "@/components/PresentationFolder/PresentationFolder";
import { featuredProjects as projects } from "@/components/sections/projectsData";

const docs = `
**Секція «Мої проєкти»** (погоджено 2026-12-05, перенесена на головну після Hero). Нових залежностей немає. Дані: \`src/components/sections/projectsData.ts\`.

**Вигляд.** Відновлено з оригінальної чернетки (https://portfolio-three-bay-98.vercel.app/, коміт \`14f6310\`): пропорції 380 px, задня стінка з вушком, аркуш 220 px, скляна передня стінка 150 px із прозорістю білого, відблиском, кромкою, тінями й нахилом \`rotateX(-14deg)\`, крива 0,7 с.

**Кольори папок (експериментальні, лише в \`PresentationFolder.css\`, у глобальні токени не додано):** Alerio #EBC9BB, Real Estate #D6DED2, Prestige Time #E7D9C3.

**Механіка.**
1. У спокої всередині видно стилізоване віконце з градієнтом у колір папки.
2. Hover або фокус: передня стінка нахиляється, віконце піднімається, градієнт плавно зникає й відкриває справжній макет.
3. Клік, дотик, Enter: макет розгортається в модальну презентацію (фон затемнюється й розмивається, слайди, стрілки, індикатор, свайп, Escape).
4. Закриття: макет зменшується назад у папку, градієнт повертається.
5. Behance на папці й у вікні (\`GlassButton\`, світла) працює незалежно від відкривання презентації.

**Дані.** У кожного проєкту три слайди зі справжніми макетами (див. історію «Презентації»). Для Prestige Time посилання на Behance ще немає, тому його немає й на папці.
`;

const meta = {
  title: "Sections/Featured Projects",
  parameters: { layout: "fullscreen", docs: { description: { component: docs } } },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

function Trio() {
  return (
    <div className="bg-canvas px-4 py-12 md:px-8 md:py-16 xl:px-20">
      <ul className="mx-auto grid w-full max-w-page grid-cols-1 gap-8 pt-8 md:grid-cols-4 md:gap-6 lg:grid-cols-3 xl:gap-10">
        <li className="md:col-span-2 lg:col-span-1">
          <PresentationFolder {...projects.alerio} />
        </li>
        <li className="md:col-span-2 lg:col-span-1">
          <PresentationFolder {...projects.realEstate} />
        </li>
        <li className="md:col-span-2 md:col-start-2 lg:col-span-1 lg:col-start-auto">
          <PresentationFolder {...projects.prestige} />
        </li>
      </ul>
    </div>
  );
}

const vp = (value: string) => ({ viewport: { value, isRotated: false } });
export const Desktop1440: Story = { name: "Три папки · 1440", globals: vp("desktop1440"), render: () => <Trio /> };
export const Laptop1024: Story = { name: "1024", globals: vp("laptop1024"), render: () => <Trio /> };
export const Tablet768: Story = { name: "768", globals: vp("tablet768"), render: () => <Trio /> };
export const Mobile375: Story = { name: "375", globals: vp("mobile375"), render: () => <Trio /> };
