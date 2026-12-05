import Image from "next/image";
import icon from "@/assets/about-icon.webp";
import embroidery from "@/assets/about-embroidery.webp";

/*
  Творчість (docs/about.md, #about-creativity): секція на фоні surface.
  Фото робіт 3:4 (кадри вертикальні; 4:3 обрізало б процес).
*/
const works = [
  {
    caption: "Іконопис",
    src: icon,
    alt: "Процес написання ікони: рука з пензлем працює над образом на золотому тлі, на авторці вишиванка",
    position: "object-center",
  },
  {
    caption: "Вишивання",
    src: embroidery,
    alt: "Процес вишивання хрестиком картини з конями на рамці, поруч схема, авторка в окулярах",
    position: "object-center",
  },
];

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
      <div className="flex flex-col gap-6 md:gap-8 lg:grid lg:grid-cols-5 lg:items-start lg:gap-columns xl:gap-columns-xl">
        <div className="flex flex-col gap-4 lg:col-span-2">
          <p className="text-lead text-brand-chestnut">
            Моя любов до творчості почалася задовго до знайомства з
            UX/UI-дизайном. Захоплююся іконописом, вишивкою, українською
            культурою та історією.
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
        <div className="grid grid-cols-1 justify-items-center gap-4 md:grid-cols-2 md:justify-items-stretch md:gap-5 lg:col-span-3 lg:gap-6">
          {works.map(({ caption, src, alt, position }) => (
            <figure
              key={caption}
              className="flex w-full max-w-work flex-col gap-2 md:max-w-none"
            >
              <div className="relative aspect-3/4 w-full overflow-hidden rounded-card">
                <Image
                  src={src}
                  alt={alt}
                  fill
                  sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 280px"
                  className={`object-cover ${position}`}
                />
              </div>
              <figcaption className="text-card-caption text-ink-muted">
                {caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
