import { ContactHero } from "@/components/sections/ContactHero";
import { ContactFormSection } from "@/components/sections/ContactFormSection";
import type { Metadata } from "next";
import { getDictionary, type Locale } from "@/i18n";
import { pageMetadata } from "../seo";

export function contactMetadata(locale: Locale): Metadata {
  const t = getDictionary(locale).contact;
  return pageMetadata({ locale, title: t.metaTitle, description: t.metaDescription, path: "/contact" });
}

/*
  Каркас сторінки «Контакти» за docs/contact.md, спільний для обох мов. Шапка, футер, бічні відступи й ширина
  контенту — у SiteShell.tsx; тут лише відстані між секціями.
*/
const sectionGap =
  "flex flex-col gap-section md:gap-section-md lg:gap-section-lg xl:gap-section-xl";

export function ContactView({ locale }: { locale: Locale }) {
  return (
    <main className={sectionGap}>
      <ContactHero locale={locale} />
      <ContactFormSection locale={locale} />
    </main>
  );
}
