import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { PresentationFolder } from "@/components/PresentationFolder/PresentationFolder";
import { featuredProjects as projects } from "@/components/sections/projectsData";

const docs = `
**Презентації трьох проєктів, відкриті одразу**, на 375, 768, 1024 і 1440 px (2026-12-05). Кожен проєкт має три слайди зі справжніми макетами.

- **Alerio:** три екрани застосунку.
- **Real Estate:** головна (кейс на Behance), дашборд модератора й профіль ріелтора з його оголошеннями (кадри з Figma-експорту «Кейс на Біханс по нерухомості», \`Frame 72\`).
- **Prestige Time:** головна, колекція й сторінка годинника Alba (знімки зібраного сайту, \`Prestige-Time/dist\`, Chrome, 1600×900).

Слайди різних пропорцій показуються цілком, без розтягування й обрізання. Закрийте вікно, щоб побачити повернення макета в папку.
`;

const meta = {
  title: "Sections/Featured Projects: презентації",
  parameters: { layout: "fullscreen", docs: { description: { component: docs } } },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

type Key = keyof typeof projects;
function Folder({ project }: { project: Key }) {
  return (
    <div style={{ minHeight: 640 }} className="flex items-center justify-center bg-canvas px-4 py-16">
      <div className="w-full max-w-contact">
        <PresentationFolder {...projects[project]} defaultOpen />
      </div>
    </div>
  );
}

const vp = (value: string) => ({ viewport: { value, isRotated: false } });
const make = (project: Key, name: string, width: string): Story => ({ name, globals: vp(width), render: () => <Folder project={project} /> });

export const Alerio375: Story = make("alerio", "Alerio · 375", "mobile375");
export const Alerio768: Story = make("alerio", "Alerio · 768", "tablet768");
export const Alerio1024: Story = make("alerio", "Alerio · 1024", "laptop1024");
export const Alerio1440: Story = make("alerio", "Alerio · 1440", "desktop1440");
export const RealEstate375: Story = make("realEstate", "Real Estate · 375", "mobile375");
export const RealEstate768: Story = make("realEstate", "Real Estate · 768", "tablet768");
export const RealEstate1024: Story = make("realEstate", "Real Estate · 1024", "laptop1024");
export const RealEstate1440: Story = make("realEstate", "Real Estate · 1440", "desktop1440");
export const Prestige375: Story = make("prestige", "Prestige Time · 375", "mobile375");
export const Prestige768: Story = make("prestige", "Prestige Time · 768", "tablet768");
export const Prestige1024: Story = make("prestige", "Prestige Time · 1024", "laptop1024");
export const Prestige1440: Story = make("prestige", "Prestige Time · 1440", "desktop1440");
