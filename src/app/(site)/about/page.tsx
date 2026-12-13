import { AboutCollaboration } from "@/components/sections/AboutCollaboration";
import { AboutCreativity } from "@/components/sections/AboutCreativity";
import { AboutEducation } from "@/components/sections/AboutEducation";
import { AboutExperience } from "@/components/sections/AboutExperience";
import { AboutIntro } from "@/components/sections/AboutIntro";
import { AboutTools } from "@/components/sections/AboutTools";
import type { Metadata } from "next";
import { pageMetadata } from "../../seo";

export const metadata: Metadata = pageMetadata({
  title: "Про мене — Наталія Рашевська",
  description:
    "Про Наталію Рашевську, UX/UI дизайнерку: досвід, навчання, творчість та робочі інструменти.",
  path: "/about",
});

/*
  Каркас сторінки «Про мене» за docs/about.md. Шапка, футер, бічні відступи й ширина
  контенту — у SiteShell.tsx; тут лише відстані між секціями.
*/
const sectionGap =
  "flex flex-col gap-section md:gap-section-md lg:gap-section-lg xl:gap-section-xl";

export default function AboutPage() {
  return (
    <main className={sectionGap}>
      <AboutIntro />
      <AboutExperience />
      <AboutCreativity />
      <AboutEducation />
      <AboutTools />
      <AboutCollaboration />
    </main>
  );
}
