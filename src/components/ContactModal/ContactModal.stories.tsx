import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ContactModal } from "./ContactModal";
import { GlassButton } from "../GlassButton/GlassButton";

const meta = {
  title: "Components/ContactModal",
  component: ContactModal,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
Форма заявки в модальному вікні (Warm Pearl Glass), використана в \`/about\` → «Відкрита до нових проєктів» → «Обговорити проєкт». Механізм як у листі на \`/contact\`: нативний \`<dialog>\` + \`showModal()\`; усередині наявний \`ContactForm\` без змін (валідація, надсилання через Resend, повідомлення про успіх).

**Параметри:** \`children\` (тригер: посилання на \`/contact\`, клік по ньому відкриває вікно; Ctrl/Cmd/Shift-клік і без JS ведуть на \`/contact\`), \`title\`, \`defaultOpen\` (лише для Storybook).

**Оформлення:** панель \`bg-pearl-light\`, кромка \`glass-edge\`, \`shadow-pearl-panel\`, \`rounded-card\`, внутрішнє світло milk / terracotta; затемнення \`.glass-dialog::backdrop\` (ink 45 % + blur 6 px). Ширина \`max-w-contact\`, відступи 24 (від 768 32).

**Поведінка:** закриття хрестиком, Escape і кліком поза вікном; фокус переходить у вікно й повертається на тригер; фон недоступний (inert) і не прокручується (\`overflow: hidden\` на \`html\` на час відкриття); довге вікно прокручується всередині. Анімації немає, \`prefers-reduced-motion\` нічого не змінює (хрестик без переходу).
`,
      },
    },
  },
} satisfies Meta<typeof ContactModal>;

export default meta;
type Story = StoryObj<typeof meta>;

const trigger = (
  <GlassButton href="/contact" shape="pill" pearl>
    Обговорити проєкт
  </GlassButton>
);

/** Кнопка-тригер; клік відкриває вікно. */
export const Default: Story = {
  args: { children: trigger },
  render: (args) => (
    <div className="bg-canvas p-8">
      <ContactModal {...args} />
    </div>
  ),
};

/** Вікно відкрите з початку (для перегляду оформлення). */
export const Open: Story = {
  args: { children: trigger, defaultOpen: true },
};
