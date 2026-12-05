import Image from "next/image";
import intro from "@/assets/about-intro.webp";

/*
  Знайомство (docs/about.md, #about-intro). Порядок у розмітці: заголовок, текст, фото.
  Від md фото візуально ліворуч, текст праворуч, по центру вертикально; на 375 фото під текстом по центру.
  Фото 3:4 без обрізання, ширини 240 / 260 / 280 / 340 (токени photo-*).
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
        <div className="flex flex-col gap-4">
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

      <div className="relative aspect-3/4 w-photo-sm shrink-0 overflow-hidden rounded-card md:order-first md:w-photo lg:w-photo-lg xl:w-photo-xl">
        <Image
          src={intro}
          alt="Наталія в білій вишиванці з вишивкою на осінній лісовій алеї, усміхається й тримає жовтий кленовий лист"
          fill
          priority
          sizes="(min-width: 1280px) 340px, (min-width: 1024px) 280px, (min-width: 768px) 260px, 240px"
          className="object-cover"
        />
      </div>
    </section>
  );
}
