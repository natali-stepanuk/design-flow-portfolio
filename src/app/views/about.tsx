import { AboutIntro } from "@/components/sections/AboutIntro";
import { AboutExperience } from "@/components/sections/AboutExperience";
import { AboutCreativity } from "@/components/sections/AboutCreativity";
import { AboutEducation } from "@/components/sections/AboutEducation";
import { AboutTools } from "@/components/sections/AboutTools";
import { AboutCollaboration } from "@/components/sections/AboutCollaboration";
import type { Metadata } from "next";
import { getDictionary, type Locale } from "@/i18n";
import { pageMetadata } from "../seo";

export function aboutMetadata(locale: Locale): Metadata {
  const t = getDictionary(locale).about;
  return pageMetadata({ locale, title: t.metaTitle, description: t.metaDescription, path: "/about" });
}

/*
  Каркас сторінки «Про мене» за docs/about.md, спільний для обох мов. Шапка, футер, бічні відступи й ширина
  контенту — у SiteShell.tsx; тут лише відстані між секціями.
*/
const sectionGap =
  "flex flex-col gap-section md:gap-section-md lg:gap-section-lg xl:gap-section-xl";

export function AboutView({ locale }: { locale: Locale }) {
  return (
    <main className={sectionGap}>
      <AboutIntro locale={locale} />
      <AboutExperience locale={locale} />
      <AboutCreativity locale={locale} />
      <AboutEducation locale={locale} />
      <AboutTools locale={locale} />
      <AboutCollaboration locale={locale} />
    </main>
  );
}
