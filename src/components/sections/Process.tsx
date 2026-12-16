import { getDictionary, type Locale } from "@/i18n";
import { ProcessRoute } from "../ProcessRoute/ProcessRoute";

/*
  Процес роботи (docs/homepage.md, розділ 4; docs/design-system.md, 6.4). Заголовок і підзаголовок ліворуч, як у «Послуги»;
  шість етапів на одному маршруті польоту паперового літачка (ProcessRoute): літачок летить за прокручуванням.
*/
export function Process({ locale = "uk" }: { locale?: Locale }) {
  const t = getDictionary(locale).home.process;
  return (
    <section id="process" aria-labelledby="process-title" className="flex flex-col gap-8 md:gap-12">
      <header data-fade="scroll" suppressHydrationWarning className="flex flex-col gap-4 lg:gap-5 xl:gap-6">
        <h2 id="process-title" className="font-heading text-h2 text-ink md:text-h2-md lg:text-h2-lg xl:text-h2-xl">
          {t.title}
        </h2>
        <p className="max-w-text text-pretty text-lead text-brand-chestnut">{t.lead}</p>
      </header>
      <ProcessRoute steps={t.steps} />
    </section>
  );
}
