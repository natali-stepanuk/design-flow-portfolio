export function AboutExperience() {
  return (
    <section
      id="about-experience"
      aria-labelledby="about-experience-title"
      className="flex flex-col gap-6 md:gap-8"
    >
      <h2
        id="about-experience-title"
        className="font-heading text-h2 text-ink md:text-h2-md lg:text-h2-lg xl:text-h2-xl"
      >
        Новий напрям, цінний досвід
      </h2>
      <div className="flex flex-col gap-4 lg:grid lg:grid-cols-2 lg:items-start lg:gap-columns xl:gap-columns-xl">
        <div className="flex flex-col gap-4">
          <p className="text-lead text-brand-chestnut">
            Мій шлях до дизайну почався після багатьох років управлінської
            діяльності. Цей досвід навчив мене працювати з людьми,
            організовувати процеси, брати відповідальність за рішення та
            знаходити вихід із різних ситуацій.
          </p>
          <p className="text-lead text-brand-chestnut">
            З часом я вирішила відкрити для себе новий професійний напрям, у
            якому могла б поєднати аналітичне мислення, творчість і любов до
            естетики. Так у моєму житті з&apos;явився UX/UI-дизайн.
          </p>
        </div>
        <div className="flex flex-col gap-4">
          <p className="text-lead text-brand-chestnut">
            Сьогодні свій управлінський досвід я застосовую в навчальних та
            власних дизайнерських проєктах. Він допомагає мені системно
            підходити до завдань, аналізувати інформацію, знаходити рішення та
            уважно ставитися до деталей.
          </p>
          <p className="text-lead text-brand-chestnut">
            Я на початку свого професійного шляху в дизайні, відкрита до нового
            досвіду та готова застосовувати отримані знання в реальних
            бізнес-проєктах.
          </p>
        </div>
      </div>
    </section>
  );
}
