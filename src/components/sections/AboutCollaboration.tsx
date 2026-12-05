import { ContactModal } from "../ContactModal/ContactModal";
import { GlassButton } from "../GlassButton/GlassButton";

/*
  Співпраця (docs/about.md, #about-collaboration). Перламутрова панель з повільним переливом
  (docs/design-system.md, 8.3). Кнопка відкриває форму заявки в модальному вікні (ContactModal); без JS посилання веде на /contact.
*/
export function AboutCollaboration() {
  return (
    <section
      id="about-collaboration"
      aria-labelledby="about-collaboration-title"
      className="relative isolate flex flex-col items-start gap-6 rounded-card border border-glass-edge bg-pearl-light p-4 shadow-pearl-panel md:gap-8 md:p-6 xl:p-8"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden rounded-card"
      >
        <div className="absolute inset-0 bg-brand-milk opacity-15" />
        <div className="absolute -left-10 -top-10 size-48 rounded-full bg-brand-milk opacity-80 blur-3xl md:size-72" />
        <div className="absolute -bottom-12 -right-8 size-40 rounded-full bg-brand-terracotta opacity-15 blur-3xl md:size-64" />
        <div className="absolute inset-x-0 top-0 h-1/3 bg-glass-gloss opacity-40" />
        <div className="pearl-sheen-layer pearl-sheen-a" />
        <div className="pearl-sheen-layer pearl-sheen-b" />
      </div>
      <h2
        id="about-collaboration-title"
        className="relative font-heading text-h2 text-ink md:text-h2-md lg:text-h2-lg xl:text-h2-xl"
      >
        Відкрита до нових проєктів
      </h2>
      <div className="relative flex w-full flex-col gap-4 lg:grid lg:grid-cols-2 lg:items-start lg:gap-columns xl:gap-columns-xl">
        <p className="text-lead text-brand-chestnut">
          Буду рада співпраці з малим бізнесом, стартапами, досвідченими
          дизайнерами та невеликими командами.
        </p>
        <p className="text-lead text-brand-chestnut">
          Віддаю перевагу дистанційній проєктній роботі, відкритому спілкуванню
          та спільному пошуку рішень. Ціную взаємну повагу, відповідальність і
          можливість створювати щось корисне разом.
        </p>
      </div>
      <ContactModal>
        <GlassButton
          href="/contact"
          shape="pill"
          pearl
          className="relative w-full md:w-auto"
        >
          Обговорити проєкт
        </GlassButton>
      </ContactModal>
    </section>
  );
}
