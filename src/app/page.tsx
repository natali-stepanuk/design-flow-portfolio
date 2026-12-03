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
const sidePadding = "px-4 md:px-8 lg:px-10 xl:px-20";

export default function Home() {
  return (
    <div>
      {/* Sticky-шапка: фон canvas на всю ширину, контент у тих самих межах, що й сторінка. */}
      <div className={`sticky top-0 z-10 bg-canvas ${sidePadding}`}>
        <div className="mx-auto w-full max-w-page">
          <Header />
        </div>
      </div>
      <div className={sidePadding}>
        {/* До Hero від нижнього краю пілюлі: 24/32/40/48 (16 дає відступ самої шапки). */}
        <div className="mx-auto w-full max-w-page pt-2 pb-section md:pt-4 md:pb-section-md lg:pt-6 lg:pb-section-lg xl:pt-8 xl:pb-section-xl">
          <div className={sectionGap}>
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
    </div>
  );
}
