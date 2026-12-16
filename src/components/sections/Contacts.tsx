import { getDictionary, localePath, type Locale } from "@/i18n";
import Link from "next/link";
import { ContactForm } from "./ContactForm";

/*
  Форма заявки на головній (#contacts), погоджено 2026-12-06: форма на світлій напівпрозорій
  перламутровій панелі (rounded-card-lg, кромка glass-edge, shadow-pearl-panel, перелив pearl-sheen-*),
  під нею посилання на /contact. Фонові скляні форми спільні з «Про мене» (AboutContacts.tsx).
*/
export function Contacts({ locale = "uk" }: { locale?: Locale }) {
  const t = getDictionary(locale).home.contacts;
  return (
    <section
      id="contacts"
      aria-labelledby="contacts-title"
      className="flex max-w-contact flex-col gap-6 md:max-w-none md:gap-8 lg:grid lg:grid-cols-5 lg:items-start lg:gap-columns xl:gap-columns-xl"
    >
      <div data-fade="scroll" suppressHydrationWarning className="flex flex-col gap-4 lg:col-span-2">
        <h2 id="contacts-title" className="text-greeting text-ink">
          {t.title}
        </h2>
        <p className="text-lead text-brand-chestnut">
          {t.lead}
        </p>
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
        <Link
          href={localePath(locale, "/contact")}
          className="inline-flex py-3 text-button text-ink-muted underline underline-offset-4 hover:text-ink hover:no-underline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
        >
          {t.more}
        </Link>
      </div>
    </section>
  );
}
