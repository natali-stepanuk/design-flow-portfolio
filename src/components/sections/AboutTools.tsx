import { Icon, Logo, type IconName, type LogoName } from "@/components/InfoTag/infoIcons";
import { IconBadge, h2, lead, sectionBase } from "./aboutParts";

/*
  «Чим можу бути корисною» (docs/about.md, #about-tools; docs/design-system.md, 8.4): картки можливостей,
  панель «Мої робочі інструменти» (плитки з монохромними логотипами) і «Мови».
*/
const capabilities: { icon: IconName; text: string }[] = [
  { icon: "monitor", text: "Розробити дизайн сайту для презентації вашого бізнесу, товарів або послуг." },
  { icon: "page", text: "Створити дизайн сторінки для реклами окремого продукту чи послуги." },
  { icon: "phone", text: "Розробити зручний і зрозумілий інтерфейс мобільного застосунку." },
  { icon: "refresh", text: "Оновити дизайн наявного сайту, зробити його сучаснішим і зручнішим." },
  { icon: "devices", text: "Адаптувати дизайн для телефонів, планшетів і комп'ютерів." },
  { icon: "megaphone", text: "Створити рекламні банери та візуальні матеріали." },
];

/** Логотипи (монохромні, currentColor) або лінійна іконка; span — розкладка по колонках сітки (див. нижче). */
const tools: { logo?: LogoName; icon?: IconName; label: string; span: string }[] = [
  { logo: "figma", label: "Figma", span: "md:col-span-2 lg:col-span-1 xl:col-span-2" },
  { logo: "photoshop", label: "Photoshop Elements", span: "md:col-span-2 lg:col-span-1 xl:col-span-2" },
  { logo: "canva", label: "Canva", span: "md:col-span-2 lg:col-span-1 xl:col-span-2" },
  { logo: "claudeCode", label: "Claude Code", span: "md:col-span-3 lg:col-span-1 xl:col-span-3" },
  { icon: "sparkle", label: "Інструменти штучного інтелекту", span: "md:col-span-3 lg:col-span-2 xl:col-span-3" },
];

const languages = [
  { code: "UA", name: "Українська", level: "вільно" },
  { code: "EN", name: "Англійська", level: "початковий рівень, продовжую навчання" },
];

export function AboutTools() {
  return (
    <section id="about-tools" aria-labelledby="about-tools-title" className={sectionBase}>
      <h2 id="about-tools-title" data-fade="scroll" className={h2}>
        Чим можу бути корисною
      </h2>

      <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {capabilities.map(({ icon, text }) => (
          <li
            key={text}
            className="flex items-start gap-3 rounded-card border border-brand-champagne bg-glass-fill p-4 shadow-glass-card"
          >
            <IconBadge name={icon} />
            <span className={lead}>{text}</span>
          </li>
        ))}
      </ul>

      <div className="relative isolate grid grid-cols-1 gap-6 overflow-hidden rounded-card border border-glass-edge bg-pearl-light p-4 shadow-contact-form md:p-6 lg:grid-cols-5 lg:gap-8">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-brand-milk opacity-15" />
          <div className="absolute -right-10 -top-10 size-48 rounded-full bg-brand-milk opacity-80 blur-3xl" />
        </div>
        <div className="flex flex-col gap-4 lg:col-span-3">
          <h3 className="font-heading text-h3 text-ink lg:text-h3-lg">Мої робочі інструменти</h3>
          <ul className="grid grid-cols-1 gap-3 md:grid-cols-6 lg:grid-cols-2 xl:grid-cols-6">
            {tools.map(({ logo, icon, label, span }) => (
              <li
                key={label}
                className={`flex items-center gap-3 rounded-card border border-glass-edge bg-glass-fill-strong p-3 ${span}`}
              >
                <span
                  aria-hidden="true"
                  className="flex size-14 shrink-0 items-center justify-center rounded-card border border-glass-edge bg-pearl-light text-brand-chocolate"
                >
                  {logo ? <Logo name={logo} className="size-8" /> : <Icon name={icon!} className="size-8" />}
                </span>
                <span className="font-heading text-card-title text-ink">{label}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-4 border-t border-glass-edge pt-6 lg:col-span-2 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
          <h3 className="font-heading text-h3 text-ink lg:text-h3-lg">Мови</h3>
          <ul className="flex flex-col gap-3">
            {languages.map(({ code, name, level }) => (
              <li key={code} className="flex items-center gap-3 rounded-card border border-glass-edge bg-glass-fill-strong p-3">
                <span
                  aria-hidden="true"
                  className="flex size-10 shrink-0 items-center justify-center rounded-full border border-glass-edge bg-pearl-light font-heading text-card-caption text-brand-chocolate"
                >
                  {code}
                </span>
                <span className="flex flex-col">
                  <span className="font-heading text-card-title text-ink">{name}</span>
                  <span className="text-card-caption text-brand-chestnut">{level}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
