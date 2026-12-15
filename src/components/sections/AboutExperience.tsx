import { InfoTag } from "@/components/InfoTag/InfoTag";
import { GlassPiece, h2, lead, sectionBase } from "./aboutParts";

/*
  «Новий напрям, цінний досвід» (docs/about.md, #about-experience; оформлення: docs/design-system.md, 8.4).
  Перехід «управління → UX/UI»: дві картки й три скляні форми (квадрат → коло) між ними.
*/
export function AboutExperience() {
  return (
    <section id="about-experience" aria-labelledby="about-experience-title" className={sectionBase}>
      <h2 id="about-experience-title" data-fade="scroll" className={h2}>
        Новий напрям, цінний досвід
      </h2>

      {/* перехід: прямі кути (структура) → коло (творчість) */}
      <div className="relative isolate flex flex-col items-stretch gap-4 lg:flex-row lg:items-center lg:gap-6">
        <div className="flex flex-col gap-3 rounded-card border border-brand-champagne bg-glass-fill p-4 shadow-glass-card md:p-6 lg:flex-1 lg:self-stretch">
          <h3 className="font-heading text-card-title text-ink">Управлінський досвід</h3>
          <ul className="flex flex-wrap gap-2">
            <InfoTag icon="people">Люди</InfoTag>
            <InfoTag icon="process">Процеси</InfoTag>
            <InfoTag icon="shield">Відповідальність</InfoTag>
            <InfoTag icon="fork">Рішення</InfoTag>
          </ul>
        </div>

        <div aria-hidden="true" className="relative flex shrink-0 items-center justify-center gap-3 py-1 lg:px-2">
          <div className="absolute inset-x-8 top-1/2 -z-10 h-px bg-brand-champagne lg:inset-x-0" />
          <GlassPiece tone="milk" className="size-8 rounded-control md:size-10" />
          <GlassPiece tone="powder" className="size-10 rotate-12 rounded-card md:size-12" />
          <GlassPiece tone="terracotta" className="glass-float glass-float-3 size-12 rounded-full md:size-14" />
        </div>

        <div className="relative flex flex-col gap-3 overflow-hidden rounded-card border border-glass-edge bg-pearl-light p-4 shadow-contact-form md:p-6 lg:flex-1 lg:self-stretch">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div className="absolute inset-0 bg-brand-milk opacity-15" />
            <div className="absolute -left-10 -top-10 size-40 rounded-full bg-brand-milk opacity-80 blur-3xl" />
          </div>
          <h3 className="relative font-heading text-card-title text-ink">UX/UI-дизайн</h3>
          <ul className="relative flex flex-wrap gap-2">
            <InfoTag icon="analytics">Аналітичне мислення</InfoTag>
            <InfoTag icon="pen">Творчість</InfoTag>
            <InfoTag icon="palette">Естетика</InfoTag>
            <InfoTag icon="magnifier">Увага до деталей</InfoTag>
          </ul>
        </div>
      </div>

      <div className="flex flex-col gap-4 lg:grid lg:grid-cols-2 lg:items-start lg:gap-columns xl:gap-columns-xl">
        <div className="flex flex-col gap-4">
          <p className={lead}>
            Мій шлях до дизайну почався після багатьох років управлінської
            діяльності. Цей досвід навчив мене працювати з людьми,
            організовувати процеси, брати відповідальність за рішення та
            знаходити вихід із різних ситуацій.
          </p>
          <p className={lead}>
            З часом я вирішила відкрити для себе новий професійний напрям, у
            якому могла б поєднати аналітичне мислення, творчість і любов до
            естетики. Так у моєму житті з&apos;явився UX/UI-дизайн.
          </p>
        </div>
        <div className="flex flex-col gap-4">
          <p className={lead}>
            Сьогодні свій управлінський досвід я застосовую в навчальних та
            власних дизайнерських проєктах. Він допомагає мені системно
            підходити до завдань, аналізувати інформацію, знаходити рішення та
            уважно ставитися до деталей.
          </p>
          <p className={lead}>
            Я на початку свого професійного шляху в дизайні, відкрита до нового
            досвіду та готова застосовувати отримані знання в реальних
            бізнес-проєктах.
          </p>
        </div>
      </div>
    </section>
  );
}
