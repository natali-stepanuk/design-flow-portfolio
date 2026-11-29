import { About } from "@/components/sections/About";
import { Contacts } from "@/components/sections/Contacts";
import { Footer } from "@/components/sections/Footer";
import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { Process } from "@/components/sections/Process";
import { Services } from "@/components/sections/Services";

/*
  Каркас головної за docs/homepage.md. Бічні відступи, ширину контенту
  й відстані між секціями задає лише ця сторінка.
*/
const sectionGap =
  "flex flex-col gap-section md:gap-section-md lg:gap-section-lg xl:gap-section-xl";

export default function Home() {
  return (
    <div className="px-4 md:px-8 lg:px-10 xl:px-20">
      <div className="mx-auto w-full max-w-page pb-section md:pb-section-md lg:pb-section-lg xl:pb-section-xl">
        <Header />
        <div className={`${sectionGap} pt-8 lg:pt-24`}>
          <main className={sectionGap}>
            <Hero />
            <Services />
            <Process />
            <About />
            <Contacts />
          </main>
          <Footer />
        </div>
      </div>
    </div>
  );
}
