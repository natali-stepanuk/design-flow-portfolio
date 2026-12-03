import { Button } from "../Button/Button";

/*
  Співпраця (docs/about.md, #about-collaboration). Кнопка веде на головну до форми;
  після створення сторінки «Контакти» адресу змінимо на /contact.
*/
export function AboutCollaboration() {
  return (
    <section
      id="about-collaboration"
      aria-labelledby="about-collaboration-title"
      className="flex max-w-text flex-col items-start gap-6 md:gap-8"
    >
      <h2
        id="about-collaboration-title"
        className="font-heading text-h2 text-ink md:text-h2-md lg:text-h2-lg xl:text-h2-xl"
      >
        Відкрита до нових проєктів
      </h2>
      <div className="flex flex-col gap-4">
        <p className="text-lead text-ink">
          Буду рада співпраці з малим бізнесом, стартапами, досвідченими
          дизайнерами та невеликими командами.
        </p>
        <p className="text-lead text-ink">
          Віддаю перевагу дистанційній проєктній роботі, відкритому спілкуванню
          та спільному пошуку рішень. Ціную взаємну повагу, відповідальність і
          можливість створювати щось корисне разом.
        </p>
      </div>
      <Button size="md" href="/#contacts" className="w-full md:w-auto">
        Обговорити проєкт
      </Button>
    </section>
  );
}
