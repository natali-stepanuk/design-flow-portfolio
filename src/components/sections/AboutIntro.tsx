/*
  Знайомство (docs/about.md, #about-intro). Порядок у розмітці: заголовок, текст, фото.
  На lg фото візуально ліворуч (40%), текст праворуч (60%), по центру вертикально.
  Поки фото немає, на його місці нейтральна заглушка 4:5.
*/
export function AboutIntro() {
  return (
    <section
      id="about-intro"
      aria-labelledby="about-intro-title"
      className="flex flex-col gap-6 md:gap-8 lg:grid lg:grid-cols-5 lg:items-center lg:gap-columns xl:gap-columns-xl"
    >
      <div className="flex flex-col gap-4 lg:col-span-3 lg:col-start-3 lg:row-start-1 lg:gap-subtitle-lg xl:gap-6">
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

      <div
        aria-hidden="true"
        className="aspect-portrait w-full rounded-card bg-surface md:max-w-photo lg:col-span-2 lg:col-start-1 lg:row-start-1 lg:max-w-photo-lg"
      />
    </section>
  );
}
