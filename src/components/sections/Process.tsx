import { ProcessRoute } from "../ProcessRoute/ProcessRoute";
import { PROCESS_LEAD, PROCESS_TITLE, processSteps } from "./processData";

/*
  Процес роботи (docs/homepage.md, розділ 4; docs/design-system.md, 6.4). Заголовок і підзаголовок ліворуч, як у «Послуги»;
  шість етапів на одному маршруті польоту паперового літачка (ProcessRoute): літачок летить за прокручуванням.
*/
export function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="flex flex-col gap-8 md:gap-12">
      <header data-fade="scroll" className="flex flex-col gap-4 lg:gap-5 xl:gap-6">
        <h2 id="process-title" className="font-heading text-h2 text-ink md:text-h2-md lg:text-h2-lg xl:text-h2-xl">
          {PROCESS_TITLE}
        </h2>
        <p className="max-w-text text-pretty text-lead text-brand-chestnut">{PROCESS_LEAD}</p>
      </header>
      <ProcessRoute steps={processSteps} />
    </section>
  );
}
