import { ContactForm } from "@/components/sections/ContactForm";
import { FloatingShapes } from "@/components/FloatingShapes/FloatingShapes";

/** Композиція під текстом: форми в різних кутах поля, не на тексті; на вузькому екрані компактна смуга. */
export function Composition() {
  return (
    <div aria-hidden="true" className="relative isolate h-32 w-full md:h-48 lg:h-64 xl:h-80">
      <div className="pointer-events-none absolute -left-6 top-2 size-36 rounded-full bg-brand-champagne opacity-60 blur-3xl md:size-56 xl:size-72" />
      <div className="pointer-events-none absolute bottom-0 right-4 size-28 rounded-full bg-brand-milk opacity-80 blur-3xl md:size-44" />
      <FloatingShapes
        shapes={[
          { kind: "arch", tone: "rose", size: "lg", opacity: "full", gloss: true, mobile: true, float: 1, className: "bottom-0 left-2 md:left-4 xl:left-8" },
          { kind: "circle", tone: "terracotta", size: "lg", opacity: "medium", gloss: true, mobile: true, float: 2, className: "right-4 top-0 md:right-10 xl:right-16" },
          { kind: "square", tone: "powder", size: "md", opacity: "medium", gloss: true, mobile: true, float: 4, className: "bottom-0 left-24 -rotate-12 md:bottom-2 md:left-36 xl:left-52" },
          { kind: "triangle", tone: "milk", size: "sm", opacity: "full", gloss: true, float: 3, className: "bottom-0 right-2 rotate-12 md:right-6 xl:bottom-8 xl:right-6" },
        ]}
      />
    </div>
  );
}

/** Секція заявки на скляній панелі; `composition={false}` прибирає власні форми під текстом (для спільного фону двох секцій). */
export function PearlContacts({ composition = true }: { composition?: boolean } = {}) {
  return (
    <section
      id="contacts"
      aria-labelledby="contacts-title"
      className="flex max-w-contact flex-col gap-6 md:max-w-none md:gap-8 lg:grid lg:grid-cols-5 lg:items-start lg:gap-columns xl:gap-columns-xl"
    >
      <div className="flex flex-col gap-6 md:gap-8 lg:col-span-2">
        <div className="flex flex-col gap-4">
          <h2 id="contacts-title" className="text-greeting text-ink">
            Обговорімо ваш проєкт
          </h2>
          <p className="text-lead text-brand-chestnut">
            Розкажіть про ваш проєкт або ідею, і разом знайдемо рішення для вашого бізнесу
          </p>
        </div>
        {composition ? <Composition /> : null}
      </div>

      <div className="flex w-full flex-col items-start gap-4 lg:col-span-3 xl:max-w-form">
        <div className="relative isolate w-full overflow-hidden rounded-card-lg border border-glass-edge bg-glass-fill p-4 shadow-pearl-panel md:p-6 xl:p-8">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute inset-x-0 top-0 h-1/3 bg-glass-gloss opacity-40" />
            <div className="absolute -left-10 -top-10 size-48 rounded-full bg-brand-milk opacity-80 blur-3xl md:size-72" />
            <div className="absolute -bottom-12 -right-8 size-40 rounded-full bg-brand-champagne opacity-40 blur-3xl md:size-64" />
            <div className="pearl-sheen-layer pearl-sheen-a" />
            <div className="pearl-sheen-layer pearl-sheen-b" />
          </div>
          <ContactForm />
        </div>
        <a
          href="/contact"
          className="inline-flex py-3 text-button text-ink-muted underline underline-offset-4 hover:text-ink hover:no-underline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
        >
          Інші способи зв’язку
        </a>
      </div>
    </section>
  );
}
