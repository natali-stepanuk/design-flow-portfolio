/*
  Навички та інструменти (docs/about.md, #about-tools). H2 належить усій секції.
  375: усе вертикально; від 768: можливості ліворуч, праворуч інструменти й під ними мови.
  Іконок у системі немає, тож інструменти лише текстом.
*/
const capabilities = [
  "Розробити дизайн сайту для презентації вашого бізнесу, товарів або послуг.",
  "Створити дизайн сторінки для реклами окремого продукту чи послуги.",
  "Розробити зручний і зрозумілий інтерфейс мобільного застосунку.",
  "Оновити дизайн наявного сайту, зробити його сучаснішим і зручнішим.",
  "Адаптувати дизайн для телефонів, планшетів і комп'ютерів.",
  "Створити рекламні банери та візуальні матеріали.",
];

const tools = [
  "Figma.",
  "Photoshop Elements.",
  "Canva.",
  "Claude Code.",
  "Інструменти штучного інтелекту.",
];

const languages = [
  "Українська — вільно.",
  "Англійська — початковий рівень, продовжую навчання.",
];

const h3 = "font-heading text-h3 text-ink lg:text-h3-lg";
const list =
  "flex list-disc flex-col gap-2 pl-6 text-lead text-brand-chestnut marker:text-accent-text";

export function AboutTools() {
  return (
    <section
      id="about-tools"
      aria-labelledby="about-tools-title"
      className="flex flex-col gap-6 md:gap-8"
    >
      <h2
        id="about-tools-title"
        className="font-heading text-h2 text-ink md:text-h2-md lg:text-h2-lg xl:text-h2-xl"
      >
        Чим можу бути корисною
      </h2>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:items-start md:gap-8 lg:gap-columns xl:gap-columns-xl">
        <ul className={list}>
          {capabilities.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <div className="flex flex-col gap-6 md:gap-8">
          <div className="flex flex-col gap-4">
            <h3 className={h3}>Мої робочі інструменти</h3>
            <ul className={list}>
              {tools.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-4">
            <h3 className={h3}>Мови</h3>
            <ul className={list}>
              {languages.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
