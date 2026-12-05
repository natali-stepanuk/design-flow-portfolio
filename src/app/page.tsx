import { About } from "@/components/sections/About";
import { Contacts } from "@/components/sections/Contacts";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { Hero } from "@/components/sections/Hero";
import { Process } from "@/components/sections/Process";
import { Services } from "@/components/sections/Services";

/*
  Каркас головної за docs/homepage.md. Шапка, футер, бічні відступи й ширина
  контенту — у layout.tsx (docs/layout.md); тут лише відстані між секціями.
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
      <About />
      <Contacts />
    </main>
  );
}
