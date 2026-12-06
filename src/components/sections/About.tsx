import Image from "next/image";
import intro from "@/assets/about-intro.webp";
import { FloatingShapes } from "../FloatingShapes/FloatingShapes";
import { GlassButton } from "../GlassButton/GlassButton";

/*
  Про мене (docs/homepage.md, розділ 5, #about; docs/design-system.md, 8.5). Погоджено 2026-12-06.
  Порядок у розмітці: фото, заголовок, текст, кнопка. Фото ліворуч (3:4, токени photo-*), текст праворуч;
  на 375 фото зверху. Обрамлення: великий скляний трикутник rose за фото (знизу ліворуч, замість арки, 2026-12-06),
  скляна рамка milk зі зсувом, два невеликі кола; усе aria-hidden, лише box-shadow.
*/
const deco = "pointer-events-none absolute inset-0";

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative flex flex-col items-center gap-8 md:flex-row md:gap-8 lg:gap-columns xl:gap-columns-xl"
    >
      <div className="relative isolate w-photo-sm shrink-0 md:w-photo lg:w-photo-lg xl:w-photo-xl">
        <div aria-hidden="true" className={deco}>
          <div className="absolute -inset-6 rounded-full bg-brand-champagne opacity-60 blur-3xl" />
          <div className="glass-shape glass-shape-milk absolute inset-0 translate-x-3 translate-y-3 rounded-card md:translate-x-4 md:translate-y-4" />
        </div>
        <FloatingShapes
          shapes={[{ kind: "triangle", tone: "rose", size: "lg", opacity: "medium", gloss: true, mobile: true, float: 1, className: "-left-10 top-1/2 scale-125 md:-left-14 md:top-1/2 md:scale-150 xl:-left-20 xl:top-3/4 xl:scale-200 xl:-rotate-12" }]}
        />
        <div className="relative aspect-3/4 overflow-hidden rounded-card shadow-glass-card">
          <Image
            src={intro}
            alt="Наталія в білій вишиванці з вишивкою на осінній лісовій алеї, усміхається й тримає жовтий кленовий лист"
            fill
            sizes="(min-width: 1280px) 340px, (min-width: 1024px) 280px, (min-width: 768px) 260px, 240px"
            className="object-cover"
          />
        </div>
        <div aria-hidden="true" className={`${deco} z-20`}>
          <div className="glass-shape glass-shape-terracotta glass-float glass-float-2 absolute -right-3 -top-3 size-10 rounded-full md:-right-5 md:-top-4 md:size-14" />
          <div className="glass-shape glass-shape-powder glass-float glass-float-1 absolute -bottom-3 -left-3 size-6 rounded-full md:-bottom-4 md:-left-4 md:size-8" />
        </div>
      </div>

      <div className="flex w-full flex-col items-start gap-6 md:flex-1 xl:max-w-text">
        <div className="flex flex-col gap-4 lg:gap-subtitle-lg xl:gap-6">
          <h2
            id="about-title"
            className="font-heading text-h2 text-ink md:text-h2-md lg:text-h2-lg xl:text-h2-xl"
          >
            Давайте познайомимося
          </h2>
          <div className="flex flex-col gap-3 text-lead text-brand-chestnut">
            <p>
              Я Наталія Рашевська — UX/UI дизайнерка, яка поєднує аналітичне
              мислення, творчість та увагу до деталей.
            </p>
            <p>
              Мій управлінський досвід допомагає розуміти потреби бізнесу, а
              захоплення мистецтвом — створювати естетичні та продумані цифрові
              продукти.
            </p>
            <p>Вірю, що хороший дизайн починається з розуміння людей.</p>
          </div>
        </div>
        <GlassButton href="/about" shape="pill" pearl className="w-full md:w-auto">
          Більше про мене
        </GlassButton>
      </div>
    </section>
  );
}
