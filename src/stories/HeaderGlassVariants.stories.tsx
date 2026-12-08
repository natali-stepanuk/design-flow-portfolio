import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import alerio from "@/assets/projects/alerio-screen-1.webp";
import realEstate from "@/assets/projects/real-estate-site.webp";
import prestige from "@/assets/projects/prestige-time-site.webp";
import portrait from "@/assets/portrait.png";
import { Logo } from "@/components/Logo/Logo";
import { Navigation } from "@/components/Navigation/Navigation";

const docs = `
> **Погоджено варіант B (2026-12-08)** і доопрацьовано: заливка milk 40 % (замість 12 %) і нейтральні молочні лінзи читабельності під текстом (60 % під логотипом, 30 % під меню й бургером), текст ≥4,5:1 навіть над темними фото (\`docs/design-system.md\`, розділ 5). A і C відхилені, лишилися як історія пошуку. Таблиця нижче — значення на момент порівняння.

**Три варіанти скла шапки** (2026-12-08, друга ітерація за відгуком викладача). Справжні \`Navigation\` і \`Logo\` над реальним контентом сайту (макети проєктів, портрет, заголовок), щоб було видно прозорість і розмиття. Скло статичне, без анімації; лише токени Warm Pearl Glass (milk, champagne, powder, chestnut).

Орієнтир — референс авторки (товсте прозоре скло з яскравою кромкою), кольори лише з системи. Спільне для всіх: майже прозоре тіло (тонка заливка milk, теплий тон champagne → powder по діагоналі), розмиття контенту, товста яскрава кромка milk (внутрішнє кільце), світла фаска по всіх краях (товщина скла), яскраві лінії зверху й знизу, легке затемнення chestnut усередині біля нижньої кромки (заломлення), тепле powder знизу, нерухомий верхній блиск і два діагональні відблиски, тонкий зовнішній ореол milk, м'яка об'ємна тінь \`shadow-pearl-nav-glass\`. Клас \`.pearl-glass-nav\`, виразність задають змінні \`--nav-*\`; варіант обирає атрибут \`data-header-glass\` на предку.

| | A — легке | B — об'ємне (погоджено) | C — виразне |
|---|---|---|---|
| Заливка milk | 30 % | 12 % | 5 % |
| Розмиття | 16 px | 20 px | 24 px |
| Кромка: товщина / яскравість | 1 px / 80 % | 2 px / 95 % | 3 px / 100 % |
| Фаска (товщина скла) | 30 % | 50 % | 65 % |
| Затемнення біля нижньої кромки | 8 % | 14 % | 20 % |
| Верхній блиск / відблиски | 40 / 16 % | 45 / 22 % | 55 / 30 % |
| Тінь chestnut | 24 % | 30 % | 36 % |

Підпис «UX/UI Designer»: Golos Text 500, Chestnut #753C30, 13/16 до 768 і 14/20 від 768.

Контраст: над світлим контентом сторінки (canvas, milk) Chocolate і Chestnut ≥7:1 в усіх варіантах. Що прозоріше скло, то більше залежить від того, що під ним: над темними ділянками фото (портрет, макети) контраст на мить падає, найменше в A, найбільше в C.

Перегляд: Desktop 1440, Tablet 768, Mobile 375.
`;

const meta = {
  title: "Prototypes/Header Glass Variants",
  parameters: { layout: "fullscreen", docs: { description: { component: docs } } },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const items = [
  { id: "projects", label: "Проєкти", href: "#projects" },
  { id: "services", label: "Послуги", href: "#services" },
  { id: "process", label: "Процес роботи", href: "#process" },
  { id: "about", label: "Про мене", href: "#about" },
  { id: "contacts", label: "Контакти", href: "#contacts" },
];

/** Сцена: справжній контент сайту, частково під шапкою, і скляна шапка поверх нього. */
function Stage({ variant, title, note }: { variant: "a" | "b" | "c"; title: string; note: string }) {
  return (
    <section className="flex flex-col gap-3">
      <div>
        <h2 className="font-heading text-h3">{title}</h2>
        <p className="text-card-caption">{note}</p>
      </div>
      <div className="relative isolate h-64 overflow-hidden rounded-card bg-canvas">
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <img src={alerio.src} alt="" className="absolute left-0 top-0 h-48 w-1/3 object-cover" />
          <p className="absolute left-1/3 top-2 w-1/3 px-4 font-heading text-h1 md:text-h1-md">
            Створюю <span className="text-brand-clay">дизайн</span>, що працює
          </p>
          <img src={portrait.src} alt="" className="absolute right-1/4 top-0 h-64 object-contain" />
          <img src={realEstate.src} alt="" className="absolute right-0 top-4 h-40 w-1/4 object-cover" />
          <img src={prestige.src} alt="" className="absolute bottom-0 left-1/4 h-24 w-1/3 object-cover" />
        </div>
        <div data-header-glass={variant} className="absolute inset-x-4 top-8 md:inset-x-8">
          <Navigation brand={<Logo href="#" />} items={items} activeId="services" />
        </div>
      </div>
    </section>
  );
}

/** Три варіанти один під одним над тим самим контентом. */
export const Compare: Story = {
  render: () => (
    <div className="flex flex-col gap-8 bg-canvas p-4 font-body text-brand-chestnut md:p-8">
      <Stage variant="a" title="A — легке скло" note="Щільніше, тонка кромка, м'які відблиски; найстабільніший контраст." />
      <Stage variant="b" title="B — об'ємне скло (погоджено, на сайті з заливкою 40 % і лінзами)" note="Прозоре, товста яскрава кромка й фаска, як у референсі." />
      <Stage variant="c" title="C — виразне скло" note="Майже прозоре, найтовща кромка, найсильніші фаска й заломлення." />
    </div>
  ),
};
