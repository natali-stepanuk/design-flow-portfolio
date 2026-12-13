import { AboutContacts } from "@/components/sections/AboutContacts";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { Hero } from "@/components/sections/Hero";
import { Process } from "@/components/sections/Process";
import { Services } from "@/components/sections/Services";
import type { Metadata } from "next";
import { pageMetadata, SITE_NAME } from "../seo";

export const metadata: Metadata = pageMetadata({
  title: SITE_NAME,
  description:
    "Допомагаю малому бізнесу та стартапам створювати й удосконалювати зручні сайти та застосунки.",
  path: "/",
});

/*
  Каркас головної за docs/homepage.md. Шапка, футер, бічні відступи й ширина
  контенту — у SiteShell.tsx (docs/layout.md); тут лише відстані між секціями.
*/
const sectionGap =
  "flex flex-col gap-section md:gap-section-md lg:gap-section-lg xl:gap-section-xl";

export default function Home() {
  return (
    <main className={sectionGap}>
      <Hero />
      <FeaturedProjects />
      <Services />
      <Process />
      <AboutContacts />
    </main>
  );
}
