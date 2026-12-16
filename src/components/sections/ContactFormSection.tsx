import { getDictionary, type Locale } from "@/i18n";
import { ContactForm } from "./ContactForm";

/*
  Форма заявки на сторінці «Контакти» (docs/contact.md, #contact-form). Той самий
  ContactForm, що в секції «Контакти» головної; розкладка така сама. Оформлена окремою спокійною
  плашкою тієї ж ширини, радіуса й відступів, що й верхня (ContactHero).
*/
export function ContactFormSection({ locale = "uk" }: { locale?: Locale }) {
  const t = getDictionary(locale).contact;
  return (
    <section
      id="contact-form"
      aria-labelledby="contact-form-title"
      className="flex flex-col gap-6 rounded-card border border-glass-edge bg-contact-form p-6 shadow-contact-form md:gap-8 md:p-8 lg:grid lg:grid-cols-5 lg:items-start lg:gap-columns xl:gap-columns-xl"
    >
      <div className="flex flex-col gap-4 lg:col-span-2">
        <h2
          id="contact-form-title"
          className="font-heading text-h2 text-ink md:text-h2-md lg:text-h2-lg xl:text-h2-xl"
        >
          {t.formTitle}
        </h2>
        <p className="text-lead text-brand-chestnut">
          {t.formLead}
        </p>
      </div>
      <div className="w-full lg:col-span-3 xl:max-w-form">
        <ContactForm />
      </div>
    </section>
  );
}
