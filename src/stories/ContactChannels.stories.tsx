import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ContactHero } from "@/components/sections/ContactHero";

const vp = (value: string) => ({ viewport: { value, isRotated: false } });

const meta = {
  title: "Prototypes/Contact Channels",
  component: ContactHero,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
**Актуально: реалізовано на \`/contact\`.**

Контактний блок \`/contact\` (погоджено 2026-12-06): у лівій частині наявної композиції телефон (\`tel:\`), email із кнопкою копіювання й чотири скляні іконки Telegram, WhatsApp, LinkedIn, Behance. Іконки беруться з компонента \`SocialLinks\` (стилі \`.footer-social\` у \`SiteFooter.css\`), тобто мають той самий вигляд, розмір і анімацію, що у футері, без дублювання. Дані: \`contactLinks.ts\` (єдине джерело з футером).

Конверт, марки, звуки, анімація відкриття й форма заявки не змінені.
`,
      },
    },
  },
} satisfies Meta<typeof ContactHero>;

export default meta;
type Story = StoryObj<typeof meta>;

const frame = (Story: () => React.ReactElement) => (
  <div className="px-4 py-8 md:px-8 lg:px-10 xl:px-20">
    <div className="mx-auto w-full max-w-page">
      <Story />
    </div>
  </div>
);

export const Desktop1440: Story = { globals: vp("desktop1440"), decorators: [(S) => frame(S)] };
export const Laptop1024: Story = { globals: vp("laptop1024"), decorators: [(S) => frame(S)] };
export const Tablet768: Story = { globals: vp("tablet768"), decorators: [(S) => frame(S)] };
export const Mobile375: Story = { globals: vp("mobile375"), decorators: [(S) => frame(S)] };
