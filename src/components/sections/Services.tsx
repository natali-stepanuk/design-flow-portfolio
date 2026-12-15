import { ContactModal } from "../ContactModal/ContactModal";
import { GlassButton } from "../GlassButton/GlassButton";
import { ServiceCard } from "../ServiceCard/ServiceCard";
import { SERVICES_CTA_TEXT, SERVICES_LEAD, SERVICES_TITLE, services } from "./servicesData";

/*
  Послуги (docs/homepage.md, розділ 3; docs/design-system.md, 6.3). Заголовок і підзаголовок ліворуч, як у «Мої проєкти»;
  шість карток ServiceCard (1 / 2×3 / 3×2), відступи 24 по горизонталі й 48 по вертикалі (іконки виступають над карткою);
  нижче заклик і кнопка «Обговорити проєкт», яка відкриває ContactModal.
*/
export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="flex flex-col gap-8 md:gap-12">
      <header data-fade="scroll" className="flex flex-col gap-4 lg:gap-5 xl:gap-6">
        <h2 id="services-title" className="font-heading text-h2 text-ink md:text-h2-md lg:text-h2-lg xl:text-h2-xl">
          {SERVICES_TITLE}
        </h2>
        <p className="max-w-text text-pretty text-lead text-brand-chestnut">{SERVICES_LEAD}</p>
      </header>
      <ul className="mt-8 grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service, index) => (
          <ServiceCard key={service.title} {...service} index={index} />
        ))}
      </ul>
      <div className="flex flex-col items-center gap-4 text-center">
        <p className="font-heading text-card-title font-medium text-ink">{SERVICES_CTA_TEXT}</p>
        <ContactModal>
          <GlassButton href="/contact" shape="pill" pearl className="w-full md:w-auto">
            Обговорити проєкт
          </GlassButton>
        </ContactModal>
      </div>
    </section>
  );
}
