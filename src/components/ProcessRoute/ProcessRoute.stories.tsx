import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { PROCESS_LEAD, PROCESS_TITLE, processSteps } from "../sections/processData";
import { ProcessRoute } from "./ProcessRoute";

const docs = `
**Маршрут польоту** — секція «Процес роботи» (\`#process\`, погоджено 2026-12-06; \`docs/design-system.md\`, 6.4; \`docs/homepage.md\`, розділ 4). Шість етапів уздовж однієї білої пунктирної траєкторії; паперовий літачок летить по ній залежно від прокручування: вниз уперед, угору назад, при зупинці завмирає; кут плавно слідує за напрямком (петлі проходить повністю). Рух згладжено (2026-12-08): пружинна інтерполяція між поточним і цільовим положенням (≈0,9 с; сповільнено на 25 % за відгуком авторки), обмеження швидкості 1050 px/с без стрибків, згладжений поворот і розворот. Маркер підсвічується, коли літачок його досягає. Автоматичного польоту й перехоплення прокручування немає. Без бібліотек (\`getPointAtLength\`, \`requestAnimationFrame\`).

**Траєкторія.** Повторює характер наданого прикладу: одна крива з великими округлими петлями, що перетинають себе. Етапи розставляються автоматично вздовж маршруту: маркер на лінії, плашка в вільному куті, без накладання на лінію й одна на одну; маркери не ближче 64 px до краю панелі (перший не обрізається). Висоти плашок вимірюються в браузері, сторона плашки відносно маркера підбирається автоматично; висота панелі заради розкладки не збільшується.

**Оформлення.** Світлий Pearl Light (\`bg-pearl-light\`) із теплими плямами powder і champagne. Плашки: \`rounded-card-lg\` (24 px), \`glass-fill\` із розмиттям, кромка \`glass-edge\`, внутрішній відблиск, \`shadow-glass-card\`; назви Golos Text 500 (18/28), описи 400 (16/24). Маркери: напівпрозорі перламутрово-скляні кола 64 px; активний стан: терракотове кільце, світіння, перелив \`.pearl-sheen-*\`, без затемнення; номер Chocolate (контраст ≥7:1). Літачок 72 px: грані milk, champagne, powder, акцент terracotta, кромка clay.

**Фігури на тлі.** Три напівпрозорі форми \`FloatingShapes\` (трикутник powder завжди ліворуч, круг rose, закруглений квадрат milk), збільшені в 1,5 раза й прозоріші (≈40 %), у найвільніших місцях панелі: подалі від лінії, плашок, маркерів і одна від одної; пошук місця на кожній ширині. На десктопі форми з об'ємом (\`gloss\`). Паріння \`glass-float\` повільне й незалежне від літачка, зупиняється при \`prefers-reduced-motion\`.

**Адаптивність** (за шириною панелі). ≥1200: плашки 300 px, панель 1300–1500 px. 900–1199: плашки 240 px, панель вища (2400–2700 px), бо поле вужче. 640–899 (768): вертикальна траєкторія по центру, плашки чергуються, петлі в проміжках. Нижче 640 (375): лінія ліворуч, плашки праворуч, петлі в проміжках.

**SSR.** Сервер не знає ширини, тому розмітка (усі тексти) рендериться завжди, а розкладка й траєкторія з'являються після вимірювання в браузері. До цього панель прихована (\`opacity: 0\`, лише при \`scripting: enabled\`) і має зарезервовану медіазапитами висоту, тож стрибка немає. Без JS усі тексти видно простим списком.

**Reduced-motion:** літачок стоїть у кінці шляху, усі маркери підсвічені, переходи вимкнені, форми не парять.

Перегляд: Viewport 375, 768, 1024, 1440; прокручуйте сторінку вниз і вгору.
`;

const meta = {
  title: "Components/ProcessRoute",
  component: ProcessRoute,
  parameters: { layout: "fullscreen", docs: { description: { component: docs } } },
} satisfies Meta<typeof ProcessRoute>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Секція «Процес роботи»: прокручуйте сторінку, літачок летить за прокручуванням. Етапи можна змінити в Controls. */
export const Default: Story = {
  args: { steps: processSteps },
  render: (args) => (
    <div className="bg-canvas px-4 font-body text-ink md:px-8 lg:px-10 xl:px-20">
      <div className="mx-auto flex w-full max-w-page flex-col">
        <p className="grid h-48 place-items-center text-center text-card-caption text-brand-chestnut">
          Прокрутіть сторінку: літачок летить за прокручуванням, маркери підсвічуються
        </p>
        <section id="process" aria-labelledby="process-title" className="flex flex-col gap-8 md:gap-12">
          <header className="flex flex-col gap-4 lg:gap-5 xl:gap-6">
            <h2 id="process-title" className="font-heading text-h2 text-ink md:text-h2-md lg:text-h2-lg xl:text-h2-xl">
              {PROCESS_TITLE}
            </h2>
            <p className="max-w-text text-pretty text-lead text-brand-chestnut">{PROCESS_LEAD}</p>
          </header>
          <ProcessRoute {...args} />
        </section>
        <div className="h-screen" aria-hidden="true" />
      </div>
    </div>
  ),
};
