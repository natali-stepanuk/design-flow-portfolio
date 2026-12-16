import { getDictionary, type Locale } from "@/i18n";
import { CopyButton } from "../CopyButton/CopyButton";
import { ContactEnvelope } from "./ContactEnvelope";
import { SocialLinks } from "../SiteFooter/SocialLinks";
import { EMAIL, PHONE_DISPLAY, PHONE_HREF, linkClass } from "./contactLinks";

/*
  Єдиний візуальний блок «Контакти» (docs/contact.md): вступ (#contact-intro) і канали
  зв'язку (#contact-channels) ліворуч, декоративний конверт праворуч (від 1024); нижче 1024
  конверт під контактами. Контакти доступні без взаємодії з конвертом.
*/
export function ContactHero({ locale = "uk" }: { locale?: Locale }) {
  const t = getDictionary(locale).contact;
  return (
    <section
      id="contact-intro"
      aria-labelledby="contact-intro-title"
      className="relative flex flex-col gap-8 overflow-clip rounded-card border border-glass-edge bg-contact-panel p-6 shadow-contact-panel md:p-8 lg:grid lg:grid-cols-2 lg:items-center lg:gap-columns xl:gap-columns-xl"
    >
      {/* Декоративні м'які плями для глибини */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 -right-16 size-64 rounded-pill bg-accent/15 blur-3xl"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 -left-16 size-64 rounded-pill bg-envelope-champagne blur-3xl"
      />

      <div className="relative flex flex-col gap-6">
        <div className="flex max-w-text flex-col gap-4">
          <h1
            id="contact-intro-title"
            tabIndex={-1}
            className="font-heading text-h1 text-ink md:text-h1-md lg:text-h1-lg xl:text-h1-xl"
          >
            {t.title}
          </h1>
          <p data-fade="intro" suppressHydrationWarning className="text-lead text-brand-chestnut">
            {t.lead}
          </p>
        </div>

        <div
          id="contact-channels" data-fade="intro" suppressHydrationWarning
          role="group"
          aria-labelledby="contact-channels-title"
          className="flex flex-col gap-2"
        >
          <h2
            id="contact-channels-title"
            className="font-heading text-h2 text-ink md:text-h2-md lg:text-h2-lg xl:text-h2-xl"
          >
            {t.channelsTitle}
          </h2>
          <ul className="flex flex-col gap-2 md:flex-row md:flex-wrap md:items-center md:gap-x-6">
            <li>
              <a href={PHONE_HREF} className={linkClass}>
                {PHONE_DISPLAY}
              </a>
            </li>
            <li className="flex flex-wrap items-center gap-2">
              <a href={`mailto:${EMAIL}`} className={linkClass}>
                {EMAIL}
              </a>
              <CopyButton value={EMAIL} />
            </li>
          </ul>
          <SocialLinks className="pt-2" locale={locale} />
        </div>
      </div>

      <div className="relative -mt-6 flex justify-center lg:mt-0 lg:justify-end">
        <ContactEnvelope />
      </div>
    </section>
  );
}
