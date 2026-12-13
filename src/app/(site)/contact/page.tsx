import type { Metadata } from "next";
import { ContactFormSection } from "@/components/sections/ContactFormSection";
import { ContactHero } from "@/components/sections/ContactHero";
import { pageMetadata } from "../../seo";

export const metadata: Metadata = pageMetadata({
  title: "Контакти — Наталія Рашевська",
  description:
    "Обговорімо ваш проєкт: форма заявки, телефон, email і соцмережі UX/UI дизайнерки Наталії Рашевської.",
  path: "/contact",
});

/*
  Каркас сторінки «Контакти» за docs/contact.md. Шапка, футер, бічні відступи й ширина
  контенту — у SiteShell.tsx; тут лише відстані між секціями.
*/
const sectionGap =
  "flex flex-col gap-section md:gap-section-md lg:gap-section-lg xl:gap-section-xl";

export default function ContactPage() {
  return (
    <main className={sectionGap}>
      <ContactHero />
      <ContactFormSection />
    </main>
  );
}
