import { Hero } from "@/components/sections/Hero";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { Services } from "@/components/sections/Services";
import { Process } from "@/components/sections/Process";
import { AboutContacts } from "@/components/sections/AboutContacts";
import type { Metadata } from "next";
import { getDictionary, type Locale } from "@/i18n";
import { pageMetadata } from "../seo";

export function homeMetadata(locale: Locale): Metadata {
  const t = getDictionary(locale);
  return pageMetadata({ locale, title: t.siteName, description: t.home.metaDescription, path: "/" });
}

/*
  Каркас головної за docs/homepage.md, спільний для `/` і `/en`. Шапка, футер, бічні відступи й ширина
  контенту — у SiteShell.tsx (docs/layout.md); тут лише відстані між секціями.
*/
const sectionGap =
  "flex flex-col gap-section md:gap-section-md lg:gap-section-lg xl:gap-section-xl";

export function HomeView({ locale }: { locale: Locale }) {
  return (
    <main className={sectionGap}>
      <Hero locale={locale} />
      <FeaturedProjects locale={locale} />
      <Services locale={locale} />
      <Process locale={locale} />
      <AboutContacts locale={locale} />
    </main>
  );
}
