import { ContactForm } from "./ContactForm";

export function Contacts() {
  return (
    <section
      id="contacts"
      aria-labelledby="contacts-title"
      className="flex max-w-contact flex-col gap-6 md:gap-8 lg:grid lg:max-w-none lg:grid-cols-5 lg:items-start lg:gap-columns xl:gap-columns-xl"
    >
      <div className="flex flex-col gap-4 lg:col-span-2">
        <h2 id="contacts-title" className="text-greeting text-ink">
          Обговорімо ваш проєкт
        </h2>
        <p className="text-lead text-brand-chestnut">
          Розкажіть про ваш проєкт або ідею, і разом знайдемо рішення для вашого бізнесу
        </p>
      </div>
      <div className="w-full lg:col-span-3 xl:max-w-form">
        <ContactForm />
      </div>
    </section>
  );
}
