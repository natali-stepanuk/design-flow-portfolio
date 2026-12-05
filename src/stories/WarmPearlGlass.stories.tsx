import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { GlassButton } from "@/components/GlassButton/GlassButton";
import { GlassCard } from "@/components/GlassCard/GlassCard";
import { PearlPanel } from "@/components/PearlPanel/PearlPanel";
import { SectionTransition } from "@/components/SectionTransition/SectionTransition";

const docs = `
Затверджений візуальний напрям **Warm Pearl Glass**: палітра, градієнти, прозорість і тіні, кнопки, панелі, картки, переходи. На сайті застосовано шрифт, навігацію, перший екран і кнопку форми; \`PearlPanel\`, \`GlassCard\`, \`SectionTransition\` поки лише тут. Повний огляд системи: \`Foundations/Design System\`; текст і перелік непогодженого: \`docs/design-system.md\`; значення: \`docs/tokens.md\`, розділ 10.
`;

const meta = {
  title: "Foundations/Warm Pearl Glass",
  parameters: { layout: "fullscreen", docs: { description: { component: docs } } },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const palette = [
  { name: "Milk", token: "brand-milk", hex: "#FFFAF3", bg: "bg-brand-milk", note: "≈ envelope-highlight (#FFFAF2, різниця 1)" },
  { name: "Cream", token: "brand-cream", hex: "#F5F1EC", bg: "bg-brand-cream", note: "= canvas (збігається)" },
  { name: "Champagne", token: "brand-champagne", hex: "#E7C9AE", bg: "bg-brand-champagne", note: "відрізняється від envelope-champagne (#ECD5B8)" },
  { name: "Powder", token: "brand-powder", hex: "#DFA58E", bg: "bg-brand-powder", note: "темніший за envelope-powder (#F0D6CC)" },
  { name: "Terracotta", token: "brand-terracotta", hex: "#E57D58", bg: "bg-brand-terracotta", note: "= accent (збігається)" },
  { name: "Clay", token: "brand-clay", hex: "#AD5B42", bg: "bg-brand-clay", note: "новий; envelope-terracotta #C9623F, accent-text #A6381C" },
  { name: "Chestnut", token: "brand-chestnut", hex: "#753C30", bg: "bg-brand-chestnut", note: "новий" },
  { name: "Chocolate", token: "brand-chocolate", hex: "#30221E", bg: "bg-brand-chocolate", note: "ink (#24211F) відрізняється, контраст між ними 1,05:1" },
];

const gradients = [
  { name: "Pearl Light", cls: "bg-pearl-light", css: "135deg, #FFFAF3 0%, #E7C9AE 50%, #DFA58E 100%", chocolate: "7,26", milk: "1,00" },
  { name: "Rose Champagne", cls: "bg-rose-champagne", css: "135deg, #E7C9AE 0%, #DFA58E 50%, #AD5B42 100%", chocolate: "3,23", milk: "1,51" },
  { name: "Terracotta Glass", cls: "bg-terracotta-glass", css: "135deg, #E57D58 0%, #AD5B42 50%, #753C30 100%", chocolate: "1,80", milk: "2,73" },
  { name: "Deep Luxury", cls: "bg-deep-luxury", css: "135deg, #AD5B42 0%, #753C30 50%, #30221E 100%", chocolate: "1,01", milk: "4,65" },
];

const functional = [
  { name: "danger", cls: "bg-danger", note: "помилка (без змін)" },
  { name: "success", cls: "bg-success", note: "успіх, #1F6B45, 5,75:1 на canvas" },
  { name: "focus-ring", cls: "bg-focus-ring", note: "фокус (без змін)" },
];

const h2 = "font-pearl text-pearl-h3 lg:text-pearl-h3-lg";
const cap = "font-pearl text-pearl-card-caption text-ink-muted";

export const Overview: Story = {
  render: () => (
    <div className="flex flex-col gap-12 bg-canvas p-8 font-pearl text-ink">
      <section className="flex flex-col gap-4">
        <h2 className={h2}>1. Бренд-палітра</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {palette.map((c) => (
            <div key={c.token} className="flex flex-col gap-2">
              <div className={`${c.bg} h-24 rounded-card border border-line`} />
              <p className="text-pearl-card-title">{c.name} <span className={cap}>{c.hex}</span></p>
              <p className={cap}>{c.token}. {c.note}</p>
            </div>
          ))}
        </div>
        <h3 className="text-pearl-card-title">Функціональні кольори (збережені)</h3>
        <div className="flex flex-wrap gap-6">
          {functional.map((c) => (
            <div key={c.name} className="flex items-center gap-3">
              <div className={`${c.cls} h-10 w-10 rounded-control`} />
              <p className={cap}>{c.name}: {c.note}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className={h2}>2. Градієнти</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {gradients.map((g) => (
            <div key={g.name} className="flex flex-col gap-2">
              <div className={`${g.cls} h-28 rounded-card border border-line`} />
              <p className="text-pearl-card-title">{g.name} <span className={cap}>{g.cls}</span></p>
              <p className={cap}>linear-gradient({g.css})</p>
              <p className={cap}>Мінімальний контраст по поверхні: milk {g.milk}:1, chocolate {g.chocolate}:1 (потрібно 4,5:1)</p>
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className={h2}>3. Типографіка (Golos Text)</h2>
        <p className={cap}>Шрифт Golos Text, кирилиця включно. Розміри ті самі, що в поточній системі; змінено лише шрифт і жирність.</p>
        <div className="flex flex-col gap-6 rounded-card border border-line p-6">
          <div>
            <p className="font-pearl text-pearl-h1 md:text-pearl-h1-md lg:text-pearl-h1-lg xl:text-pearl-h1-xl">Ґанок, єдність, їжак, Київ</p>
            <p className={cap}>H1 · 700 · 28/34, 32/38, 36/43, 40/48</p>
          </div>
          <div>
            <p className="font-pearl text-pearl-h2 md:text-pearl-h2-md lg:text-pearl-h2-lg xl:text-pearl-h2-xl">Дизайн, який відчувається</p>
            <p className={cap}>H2 · 600 · 24/29, 28/34, 30/36, 32/38</p>
          </div>
          <div>
            <p className="font-pearl text-pearl-h3 lg:text-pearl-h3-lg">Досвід, творчість, співпраця</p>
            <p className={cap}>H3 · 600 · 20/24, від 1024 24/29</p>
          </div>
          <div>
            <p className="font-pearl text-pearl-lead">Основний текст: UX/UI-дизайнерка, яка працює над продуктами від дослідження до готового інтерфейсу.</p>
            <p className={cap}>Основний (lead) · 400 · 18/28</p>
          </div>
          <div>
            <p className="font-pearl text-pearl-card-caption">Допоміжний текст: підписи, описи карток, пояснення до полів.</p>
            <p className={cap}>Допоміжний · 400 · 14/20</p>
          </div>
          <div>
            <p className="font-pearl text-pearl-menu">Про мене · Проєкти · Контакти</p>
            <p className={cap}>Навігація · 500 · 16/24</p>
          </div>
          <div>
            <p className="font-pearl text-pearl-button">Написати мені</p>
            <p className={cap}>Кнопки · 600 · 16/24</p>
          </div>
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className={h2}>4. Кнопки</h2>
        <div className="flex flex-wrap items-start gap-6">
          <GlassButton>Написати мені</GlassButton>
          <GlassButton variant="secondary">Дивитись проєкти</GlassButton>
          <GlassButton loading>Надсилаю</GlassButton>
          <GlassButton disabled disabledReason="Заповніть форму.">Надіслати</GlassButton>
        </div>
        <p className={cap}>Усі стани й контраст: Components/GlassButton.</p>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className={h2}>5. Панелі</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {(["pearl", "rose", "terracotta", "deep"] as const).map((v) => (
            <PearlPanel key={v} variant={v}>
              <p className="text-pearl-card-title">{v}</p>
              <p className="text-pearl-card-caption">Текст на всій поверхні панелі.</p>
            </PearlPanel>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className={h2}>6. Скляні картки</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {(["bg-pearl-light", "bg-rose-champagne", "bg-deep-luxury"] as const).map((bg) => (
            <div key={bg} className={`${bg} rounded-card p-6`}>
              <GlassCard title="Alerio" description="Мобільний застосунок" href="#" />
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className={h2}>7. Переходи між секціями</h2>
        <div className="flex flex-col">
          <div className="p-4 text-pearl-card-caption text-ink-muted">Секція canvas</div>
          <SectionTransition shape="curve" tone="pearl" />
          <div className="bg-pearl-light p-4 text-pearl-card-caption">Секція pearl</div>
          <SectionTransition shape="fade" tone="rose" direction="down" />
          <div className="p-4 text-pearl-card-caption text-ink-muted">Секція canvas</div>
          <SectionTransition shape="curve" tone="deep" direction="up" />
          <div className="bg-deep-luxury p-4 text-pearl-card-caption text-brand-milk">Секція deep</div>
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className={h2}>8. Прозорість, відблиски, тіні</h2>
        <div className="bg-rose-champagne grid gap-4 rounded-card p-6 md:grid-cols-3">
          {[
            ["glass-fill", "bg-glass-fill"],
            ["glass-fill-strong", "bg-glass-fill-strong"],
            ["glass-scrim", "bg-glass-scrim"],
          ].map(([n, c]) => (
            <div key={n} className={`${c} rounded-control p-4 text-pearl-card-caption`}>{n}</div>
          ))}
        </div>
        <div className="grid gap-6 md:grid-cols-4">
          {["shadow-glass-primary", "shadow-glass-secondary", "shadow-pearl-panel", "shadow-glass-card"].map((s) => (
            <div key={s} className={`${s} rounded-card bg-brand-milk p-4 text-pearl-card-caption`}>{s}</div>
          ))}
        </div>
      </section>
    </div>
  ),
};
