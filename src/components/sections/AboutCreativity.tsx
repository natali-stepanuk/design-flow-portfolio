/*
  Творчість (docs/about.md, #about-creativity): секція на фоні surface.
  Фото робіт 4:3 поки заглушки; справжні фото авторка надасть окремо.
*/
const works = ["Іконопис", "Українська вишивка"];

export function AboutCreativity() {
  return (
    <section
      id="about-creativity"
      aria-labelledby="about-creativity-title"
      className="flex flex-col gap-6 rounded-card bg-surface p-4 md:gap-8 md:p-6"
    >
      <h2
        id="about-creativity-title"
        className="font-heading text-h2 text-ink md:text-h2-md lg:text-h2-lg xl:text-h2-xl"
      >
        Творчість — частина мого життя
      </h2>
      <div className="flex max-w-text flex-col gap-4">
        <p className="text-lead text-brand-chestnut">
          Моя любов до творчості почалася задовго до знайомства з
          UX/UI-дизайном. Захоплююся іконописом, вишивкою, українською культурою
          та історією.
        </p>
        <p className="text-lead text-brand-chestnut">
          Мені подобається спостерігати, як із кольорів, ліній і маленьких
          деталей народжується щось цілісне й красиве. Творчість навчила мене
          терпіння, уважності та вміння бачити красу в деталях.
        </p>
        <p className="text-lead text-brand-chestnut">
          Сьогодні я відкриваю для себе нові можливості цифрового дизайну, у
          якому можу поєднувати естетику, логіку та користь для людей.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5 lg:gap-6">
        {works.map((caption) => (
          <figure key={caption} className="flex flex-col gap-2">
            <div
              aria-hidden="true"
              className="aspect-4/3 w-full rounded-card bg-canvas"
            />
            <figcaption className="text-card-caption text-ink-muted">
              {caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
