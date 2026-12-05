import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import portrait from "@/assets/portrait.png";
import { FloatingShapes } from "@/components/FloatingShapes/FloatingShapes";
import type { FloatingShape } from "@/components/FloatingShapes/FloatingShapes";
import { FormField } from "@/components/FormField/FormField";
import { GlassButton } from "@/components/GlassButton/GlassButton";
import { GlassCard } from "@/components/GlassCard/GlassCard";
import { Logo } from "@/components/Logo/Logo";
import { Navigation } from "@/components/Navigation/Navigation";
import { PearlPanel } from "@/components/PearlPanel/PearlPanel";
import { Portrait } from "@/components/Portrait/Portrait";

const docs = `
Єдиний візуальний огляд затвердженої системи **Warm Pearl Glass**: кольори й семантичні токени, типографіка, кнопки, навігація, панелі, картки, поля, геометричні елементи, правила композиції, фото, відступи, закруглення, рух. Усе зібрано з реальних компонентів і токенів, а не з копій. Текстовий опис і перелік непогодженого: \`docs/design-system.md\`.

Обов'язкові правила: перед роботою над секцією дивитися цю сторінку; використовувати наявні токени й компоненти; не вигадувати кольори, градієнти, тіні й графіку; новий компонент спершу погодити; геометрію ставити композиційно, а не по кутах.
`;

const meta = {
  title: "Foundations/Design System",
  parameters: { layout: "fullscreen", docs: { description: { component: docs } } },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const h2 = "font-pearl text-pearl-h3 text-brand-chocolate lg:text-pearl-h3-lg";
const cap = "font-pearl text-pearl-card-caption text-brand-chestnut";
const wrap = "flex flex-col gap-12 bg-canvas p-8 font-pearl text-brand-chocolate";

const brand = [
  ["brand-milk", "#FFFAF3", "bg-brand-milk"],
  ["brand-cream = canvas", "#F5F1EC", "bg-brand-cream"],
  ["brand-champagne", "#E7C9AE", "bg-brand-champagne"],
  ["brand-powder", "#DFA58E", "bg-brand-powder"],
  ["brand-terracotta = accent", "#E57D58", "bg-brand-terracotta"],
  ["brand-clay", "#AD5B42", "bg-brand-clay"],
  ["brand-chestnut = ink-muted", "#753C30", "bg-brand-chestnut"],
  ["brand-chocolate = ink", "#30221E", "bg-brand-chocolate"],
] as const;

const semantic = [
  ["canvas", "фон сторінки", "bg-canvas"],
  ["surface", "великі блоки, вимкнене", "bg-surface"],
  ["line", "лише декор і межа вимкненого", "bg-line"],
  ["accent", "заливка кнопок, декор", "bg-accent"],
  ["accent-text", "акцентний текст", "bg-accent-text"],
  ["border-interactive", "рамки елементів", "bg-border-interactive"],
  ["focus-ring", "контур фокуса", "bg-focus-ring"],
  ["danger", "помилка", "bg-danger"],
  ["success", "успіх", "bg-success"],
] as const;

const glass = [
  ["glass-fill (milk 70 %)", "bg-glass-fill"],
  ["glass-fill-strong (milk 85 %)", "bg-glass-fill-strong"],
  ["glass-scrim (chocolate 50 %)", "bg-glass-scrim"],
  ["glass-edge (milk 80 %)", "bg-glass-edge"],
] as const;

export const ColorsAndSurfaces: Story = {
  name: "Кольори, градієнти, скло, тіні",
  render: () => (
    <div className={wrap}>
      <section className="flex flex-col gap-4">
        <h2 className={h2}>Бренд-палітра</h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {brand.map(([name, hex, cls]) => (
            <div key={name} className="flex flex-col gap-2">
              <div className={`${cls} h-20 rounded-card border border-line`} />
              <p className={cap}>{name} {hex}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="flex flex-col gap-4">
        <h2 className={h2}>Семантичні токени</h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {semantic.map(([name, note, cls]) => (
            <div key={name} className="flex items-center gap-3">
              <div className={`${cls} size-10 shrink-0 rounded-control border border-line`} />
              <p className={cap}>{name}: {note}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="flex flex-col gap-4">
        <h2 className={h2}>Градієнти 135°</h2>
        <div className="grid gap-4 md:grid-cols-4">
          {[
            ["pearl-light", "bg-pearl-light", "text-brand-chocolate"],
            ["rose-champagne (без тексту)", "bg-rose-champagne", "text-brand-chocolate"],
            ["terracotta-glass + glass-scrim", "bg-terracotta-glass", "text-brand-milk"],
            ["deep-luxury", "bg-deep-luxury", "text-brand-milk"],
          ].map(([name, cls, text]) => (
            <div key={name} className={`${cls} ${text} flex h-28 items-end rounded-card p-4 text-pearl-card-caption`}>
              {name}
            </div>
          ))}
        </div>
      </section>
      <section className="flex flex-col gap-4">
        <h2 className={h2}>Прозорість, контури, скло</h2>
        <div className="grid gap-4 rounded-card bg-rose-champagne p-6 md:grid-cols-4">
          {glass.map(([name, cls]) => (
            <div key={name} className={`${cls} rounded-control border border-glass-edge p-4 text-pearl-card-caption text-brand-chocolate`}>
              {name}
            </div>
          ))}
        </div>
        <div className="grid gap-6 md:grid-cols-4">
          {["shadow-glass-primary", "shadow-glass-secondary", "shadow-pearl-panel", "shadow-glass-card"].map((s) => (
            <div key={s} className={`${s} rounded-card bg-brand-milk p-4 text-pearl-card-caption`}>
              {s}
            </div>
          ))}
        </div>
      </section>
    </div>
  ),
};

export const TypographyAndColors: Story = {
  name: "Типографіка Golos Text",
  render: () => (
    <div className={wrap}>
      <section className="flex flex-col gap-4 rounded-card border border-line p-6">
        <div>
          <p className="font-pearl text-pearl-h1 md:text-pearl-h1-md lg:text-pearl-h1-lg xl:text-pearl-h1-xl">
            Створюю зручні <span className="text-brand-clay">цифрові продукти</span> для людей і бізнесу
          </p>
          <p className={cap}>H1 · 700 · 28/34, 32/38, 36/43, 40/48 · chocolate; акцентні слова Clay (великий текст)</p>
        </div>
        <div>
          <p className="font-pearl text-pearl-h2 md:text-pearl-h2-md lg:text-pearl-h2-lg xl:text-pearl-h2-xl">Заголовок секції</p>
          <p className={cap}>H2 · 600 · 24/29, 28/34, 30/36, 32/38 · chocolate</p>
        </div>
        <div>
          <p className="font-pearl text-pearl-h3 lg:text-pearl-h3-lg">Підзаголовок</p>
          <p className={cap}>H3 · 600 · 20/24, від 1024 24/29 · chocolate</p>
        </div>
        <div>
          <p className="font-pearl text-pearl-lead text-brand-chestnut">Основний текст: UX/UI-дизайнерка, що веде продукт від дослідження до готового інтерфейсу.</p>
          <p className={cap}>lead · 400 · 18/28 · chestnut</p>
        </div>
        <div>
          <p className="font-pearl text-pearl-card-caption text-brand-chestnut">Допоміжний текст і підказки під полем.</p>
          <p className={cap}>card-caption · 400 · 14/20 · chestnut</p>
        </div>
        <div>
          <p className="font-pearl text-pearl-menu">Про мене · Проєкти · Контакти</p>
          <p className={cap}>menu · 500 · 16/24 · chocolate</p>
        </div>
        <div>
          <p className="font-pearl text-pearl-button">Обговорити проєкт</p>
          <p className={cap}>button · 600 · 16/24</p>
        </div>
      </section>
      <p className={cap}>Чистого чорного в типографіці немає. Clay не для малого тексту і не на темніших за champagne поверхнях.</p>
    </div>
  ),
};

export const ControlsAndPanels: Story = {
  name: "Кнопки, навігація, панелі, картки, поля",
  render: () => (
    <div className={wrap}>
      <section className="flex flex-col gap-4">
        <h2 className={h2}>Кнопки: усі варіанти й стани</h2>
        <div className="flex flex-wrap items-start gap-6">
          <GlassButton shape="pill" pearl>Pearl (Hero, форма)</GlassButton>
          <GlassButton>Primary</GlassButton>
          <GlassButton variant="secondary">Secondary</GlassButton>
          <GlassButton loading>Loading</GlassButton>
          <GlassButton disabled disabledReason="Заповніть форму.">Disabled</GlassButton>
        </div>
        <p className={cap}>Hover: підйом, прохід світла. Focus: контур `focus-ring`. Active: притиснення. Disabled: пласка, з поясненням. Усі стани по черзі: Components/GlassButton.</p>
      </section>
      <section className="flex flex-col gap-4">
        <h2 className={h2}>Навігація з перламутровим переливом</h2>
        <Navigation
          brand={<Logo href="#" />}
          items={[
            { id: "services", label: "Послуги", href: "#services" },
            { id: "process", label: "Процес", href: "#process" },
            { id: "about", label: "Про мене", href: "#about" },
            { id: "contacts", label: "Контакти", href: "#contacts" },
          ]}
          activeId="about"
        />
        <p className={cap}>Пілюля `.pearl-shimmer` рухається без наведення; активний пункт і hover мають крапку Clay. На вужчому за 1024 меню в бургері.</p>
      </section>
      <section className="flex flex-col gap-4">
        <h2 className={h2}>Панелі й картки</h2>
        <div className="grid gap-6 md:grid-cols-2">
          <PearlPanel variant="pearl">
            <p className="text-pearl-card-title">Pearl Light</p>
            <p className="text-pearl-card-caption">Світла панель, текст chocolate.</p>
          </PearlPanel>
          <PearlPanel variant="deep">
            <p className="text-pearl-card-title">Deep Luxury</p>
            <p className="text-pearl-card-caption">Глибока панель, текст milk.</p>
          </PearlPanel>
          <div className="rounded-card border border-glass-edge bg-contact-panel p-6 shadow-contact-panel">
            <p className="text-pearl-card-title">bg-contact-panel</p>
            <p className="text-pearl-card-caption text-brand-chestnut">Верхня плашка /contact, насиченіша.</p>
          </div>
          <div className="rounded-card border border-glass-edge bg-contact-form p-6 shadow-contact-form">
            <p className="text-pearl-card-title">bg-contact-form</p>
            <p className="text-pearl-card-caption text-brand-chestnut">Нижня плашка /contact, спокійніша.</p>
          </div>
        </div>
        <div className="grid gap-6 rounded-card bg-pearl-light p-6 md:grid-cols-2">
          <GlassCard title="Alerio" description="Скляна картка на градієнті" href="#" />
          <GlassCard title="Real Estate" description="Без посилання" />
        </div>
      </section>
      <section className="flex flex-col gap-4">
        <h2 className={h2}>Поля форм</h2>
        <div className="grid gap-6 md:grid-cols-2">
          <FormField label="Ім'я" placeholder="Як до вас звертатися" hint="Підказка під полем" />
          <FormField label="Пошта" defaultValue="name@" error="Вкажіть повну адресу" />
          <FormField label="Вимкнене" disabled defaultValue="Недоступно" />
          <FormField label="Повідомлення" multiline />
        </div>
        <p className={cap}>Стани поля: default, hover, focus, заповнене, помилка, disabled. Докладно: Components/FormField.</p>
      </section>
    </div>
  ),
};

/* Затверджена композиція першого екрана: те саме, що фон Hero (src/components/sections/Hero.tsx). */
function HeroBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <div className="absolute -inset-4 rounded-full bg-brand-powder opacity-30 blur-3xl" />
      <div className="glass-shape glass-shape-rose absolute inset-x-4 bottom-0 top-8 rounded-t-full" />
      <div className="glass-shape glass-shape-terracotta glass-float glass-float-1 absolute -right-6 top-4 size-40 rounded-full md:size-48" />
      <div className="glass-shape glass-shape-milk glass-float glass-float-4 absolute -left-6 bottom-1/4 size-32 -rotate-12 rounded-card md:size-40" />
      <div className="glass-shape glass-shape-powder glass-float glass-float-2 absolute -right-2 bottom-8 size-20 rounded-full md:size-24" />
    </div>
  );
}

const kinds: FloatingShape["kind"][] = ["circle", "square", "triangle", "arch"];
const tones: NonNullable<FloatingShape["tone"]>[] = ["rose", "terracotta", "milk", "powder"];

export const GeometryAndComposition: Story = {
  name: "Геометрія, композиція, фото",
  render: () => (
    <div className={wrap}>
      <section className="flex flex-col gap-4">
        <h2 className={h2}>Чотири форми × чотири тони</h2>
        <div className="grid gap-4">
          {tones.map((tone) => (
            <div key={tone} className="relative isolate flex h-36 items-center gap-6 overflow-clip rounded-card bg-pearl-light px-6">
              <p className={`${cap} z-10`}>{tone}</p>
              <FloatingShapes
                shapes={kinds.map((kind, i) => ({
                  kind,
                  tone,
                  size: "md",
                  opacity: "full",
                  mobile: true,
                  className: ["left-1/4", "left-1/2", "left-2/3", "left-5/6"][i] + " top-8",
                }))}
              />
            </div>
          ))}
        </div>
        <p className={cap}>Прозорість форми: soft 50 %, medium 75 %, full 100 %. Паріння 5,5–7,5 с, амплітуда 6–10 px, зупиняється при prefers-reduced-motion.</p>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className={h2}>Затверджена композиція: перший екран і фото</h2>
        <div className="relative isolate overflow-clip rounded-card bg-canvas p-8">
          <div className="relative mx-auto w-full max-w-portrait">
            <HeroBackdrop />
            <div className="relative">
              <Portrait src={portrait} alt="Портрет авторки" mirrored />
            </div>
          </div>
        </div>
        <ul className={`${cap} list-disc pl-6`}>
          <li>Один центр (фото на нерухомій арці), форми різного розміру й характеру навколо нього.</li>
          <li>Форми частково виходять за край фото, лежать за портретом, не перекривають обличчя й текст.</li>
          <li>Арка нерухома, решта паріє незалежно; під композицією розмита тепла пляма powder.</li>
          <li>Фото без картки, рамки, тіні й заокруглення, не обрізається, нижній край розчиняється.</li>
          <li>Не ставити форми механічно по кутах секцій: положення залежить від змістового акценту й порожнього поля поруч із вузьким текстом.</li>
        </ul>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className={h2}>Форми біля вузького тексту (положення не погоджене для секцій)</h2>
        <section className="relative isolate max-w-text">
          <FloatingShapes
            shapes={[
              { kind: "triangle", tone: "rose", size: "lg", className: "left-full ml-8 top-4", showFrom: "lg" },
              { kind: "circle", tone: "milk", size: "sm", className: "left-full top-48 ml-32", showFrom: "lg" },
            ]}
          />
          <p className="font-pearl text-pearl-h2 text-brand-chocolate">Форми в порожньому полі</p>
          <p className="font-pearl text-pearl-lead text-brand-chestnut">
            Від 1024 px форми стоять праворуч від вузького тексту й не перекривають його. Застосування в секціях потребує окремого погодження.
          </p>
        </section>
      </section>
    </div>
  ),
};

export const SpacingRadiiMotion: Story = {
  name: "Відступи, закруглення, рух",
  render: () => (
    <div className={wrap}>
      <section className="flex flex-col gap-4">
        <h2 className={h2}>Відступи (кроки 8, 12, 16, 24, 32 px)</h2>
        <div className="flex flex-wrap items-end gap-4">
          {[
            ["2 · 8", "size-2"],
            ["3 · 12", "size-3"],
            ["4 · 16", "size-4"],
            ["6 · 24", "size-6"],
            ["8 · 32", "size-8"],
          ].map(([name, cls]) => (
            <div key={name} className="flex flex-col items-center gap-2">
              <div className={`${cls} bg-brand-clay`} />
              <p className={cap}>{name}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="flex flex-col gap-4">
        <h2 className={h2}>Закруглення й пропорції</h2>
        <div className="flex flex-wrap items-end gap-6">
          {[
            ["rounded-control 8", "rounded-control"],
            ["rounded-card 12", "rounded-card"],
            ["rounded-pill", "rounded-pill"],
          ].map(([name, cls]) => (
            <div key={name} className="flex flex-col gap-2">
              <div className={`${cls} h-16 w-32 border border-brand-clay bg-pearl-light`} />
              <p className={cap}>{name}</p>
            </div>
          ))}
          <div className="flex w-32 flex-col gap-2">
            <div className="aspect-cover w-full rounded-card bg-card-inner-1" />
            <p className={cap}>aspect-cover 2/1</p>
          </div>
          <div className="flex w-24 flex-col gap-2">
            <div className="aspect-portrait w-full rounded-card bg-card-inner-1" />
            <p className={cap}>aspect-portrait 4/5</p>
          </div>
        </div>
      </section>
      <section className="flex flex-col gap-4">
        <h2 className={h2}>Рух</h2>
        <ul className={`${cap} list-disc pl-6`}>
          <li>Кнопка: підйом 240 мс, прохід світла 900 мс (pearl 1100 мс), спінер 800 мс.</li>
          <li>Навігація: перелив 16 с, смуги 9 с і 13 с.</li>
          <li>Паріння форм: 5,5–7,5 с, амплітуда 6–10 px.</li>
          <li>prefers-reduced-motion: усе зупиняється, стан читається без руху.</li>
        </ul>
        <div className="flex gap-6">
          <div className="glass-shape glass-shape-rose glass-float glass-float-1 size-16 rounded-full" />
          <div className="glass-shape glass-shape-terracotta glass-float glass-float-2 size-16 rounded-card" />
          <div className="glass-shape glass-shape-milk glass-float glass-float-3 size-16 rounded-t-full" />
        </div>
      </section>
    </div>
  ),
};
