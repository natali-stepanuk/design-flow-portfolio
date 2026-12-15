import Image from "next/image";
import intro from "@/assets/about-intro.webp";

/*
  Знайомство (docs/about.md, #about-intro). Порядок у розмітці: заголовок, текст, фото.
  Від md фото візуально ліворуч, текст праворуч, по центру вертикально; на 375 фото під текстом по центру.
  Фото 3:4 без обрізання, ширини 240 / 260 / 280 / 340 (токени photo-*).
  Декор: погоджений варіант B «багатошарова скляна композиція» (docs/design-system.md, розділ 8.1).
*/
export function AboutIntro() {
  return (
    <section
      id="about-intro"
      aria-labelledby="about-intro-title"
      className="flex flex-col items-center gap-6 md:flex-row md:gap-columns xl:gap-columns-xl"
    >
      <div className="flex w-full flex-col gap-4 md:flex-1 lg:gap-subtitle-lg xl:gap-6">
        <h1
          id="about-intro-title"
          className="font-heading text-h1 text-ink md:text-h1-md lg:text-h1-lg xl:text-h1-xl"
        >
          Давайте познайомимося ближче
        </h1>
        <div data-fade="intro" className="flex flex-col gap-4">
          <p className="text-lead text-brand-chestnut">
            Мене звати Наталія, я UX/UI дизайнерка. Люблю поєднувати творчість,
            естетику та логіку, створюючи зручні й зрозумілі цифрові продукти.
          </p>
          <p className="text-lead text-brand-chestnut">
            Мені важливо не просто зробити красиво, а зрозуміти потреби людей і
            завдання бізнесу. Вірю, що хороший дизайн починається з уміння
            слухати, спостерігати та ставити правильні запитання.
          </p>
        </div>
      </div>

      {/* Затверджена композиція B: два нахилені скляні аркуші за фото, скляні форми у нижніх кутах поверх фото */}
      <div className="relative isolate w-photo-sm shrink-0 md:order-first md:w-photo lg:w-photo-lg xl:w-photo-xl">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -inset-6 rounded-full bg-brand-champagne opacity-60 blur-3xl" />
          <div className="glass-shape glass-shape-rose absolute inset-0 -rotate-6 scale-105 rounded-card" />
          <div className="glass-shape glass-shape-milk absolute inset-0 translate-x-3 translate-y-3 rotate-3 rounded-card" />
          <div className="glass-shape glass-shape-terracotta glass-float glass-float-2 absolute -left-6 -top-6 size-12 rounded-full md:-left-8 md:-top-8 md:size-16" />
        </div>
        <div className="relative aspect-3/4 overflow-hidden rounded-card">
          <Image
            src={intro}
            alt="Наталія в білій вишиванці з вишивкою на осінній лісовій алеї, усміхається й тримає жовтий кленовий лист"
            fill
            priority
            sizes="(min-width: 1280px) 340px, (min-width: 1024px) 280px, (min-width: 768px) 260px, 240px"
            className="object-cover"
          />
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20">
          <div className="glass-shape glass-shape-milk glass-float glass-float-3 absolute -bottom-4 -right-4 size-16 rotate-6 rounded-card md:-bottom-6 md:-right-6 md:size-24" />
          <div className="glass-shape glass-shape-powder glass-float glass-float-1 absolute -bottom-6 left-6 size-10 rounded-full md:size-14" />
        </div>
      </div>
    </section>
  );
}
