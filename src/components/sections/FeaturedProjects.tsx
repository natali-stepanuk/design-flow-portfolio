import { PresentationFolder } from "../PresentationFolder/PresentationFolder";
import { featuredProjects } from "./projectsData";

/**
 * «Мої проєкти» (`#projects`): три інтерактивні папки з мініпрезентацією (затверджено 2026-12-05,
 * `docs/design-system.md`, 6.2). Дані: `projectsData.ts`. Сітка: 375 одна колонка, 768 дві
 * (третя по центру), від 1024 три. Ширину контенту й відстані між секціями задає сторінка.
 */
export function FeaturedProjects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="flex flex-col gap-6 md:gap-8 lg:gap-10">
      <div className="flex flex-col gap-4 lg:gap-5 xl:gap-6">
        <h2 id="projects-title" className="font-heading text-h2 text-ink md:text-h2-md lg:text-h2-lg xl:text-h2-xl">
          Мої проєкти
        </h2>
        <p className="max-w-text text-lead text-brand-chestnut">
          Тут представлені мої роботи з дизайну мобільного застосунку, вебсайту та інтернет-магазину. Кожен проєкт демонструє мій підхід до вирішення дизайнерських завдань
        </p>
        <p className="max-w-text text-card-caption text-ink-muted">Відкрийте папку, щоб познайомитися з проєктом ближче</p>
      </div>
      <ul className="grid grid-cols-1 gap-8 pt-8 md:grid-cols-4 md:gap-6 lg:grid-cols-3 xl:gap-8">
        <li className="md:col-span-2 lg:col-span-1">
          <PresentationFolder {...featuredProjects.alerio} />
        </li>
        <li className="md:col-span-2 lg:col-span-1">
          <PresentationFolder {...featuredProjects.realEstate} />
        </li>
        <li className="md:col-span-2 md:col-start-2 lg:col-span-1 lg:col-start-auto">
          <PresentationFolder {...featuredProjects.prestige} />
        </li>
      </ul>
    </section>
  );
}
