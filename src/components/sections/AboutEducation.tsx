export function AboutEducation() {
  return (
    <section
      id="about-education"
      aria-labelledby="about-education-title"
      className="flex flex-col gap-6 md:gap-8"
    >
      <h2
        id="about-education-title"
        className="font-heading text-h2 text-ink md:text-h2-md lg:text-h2-lg xl:text-h2-xl"
      >
        Навчання як частина професійного шляху
      </h2>
      <div className="flex flex-col gap-4 lg:grid lg:grid-cols-2 lg:items-start lg:gap-columns xl:gap-columns-xl">
        <p className="text-lead text-brand-chestnut">
          Продовжую вдосконалювати свої знання та навички UX/UI-дизайну в GoIT.
          Опановую сучасні технології, інструменти штучного інтелекту та
          автоматизацію дизайнерських процесів.
        </p>
        <p className="text-lead text-brand-chestnut">
          Мені цікаво не лише створювати дизайн, а й розуміти, як він
          перетворюється на справжній цифровий продукт. Отримані знання
          застосовую у власних проєктах.
        </p>
      </div>
    </section>
  );
}
