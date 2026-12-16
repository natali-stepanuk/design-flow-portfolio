import { type Locale } from "@/i18n";
import { FloatingShapes } from "../FloatingShapes/FloatingShapes";
import { About } from "./About";
import { Contacts } from "./Contacts";

/*
  «Про мене» + «Обговорімо ваш проєкт»: спільний фон зі скляних форм (погоджено 2026-12-06,
  docs/design-system.md, 8.1). Великі напівпрозорі форми з gloss і незалежним парінням лежать позаду
  обох секцій у вільних полях; квадрат заходить через межу секцій. Відстані між секціями ті самі, що на сторінці.
*/
export function AboutContacts({ locale = "uk" }: { locale?: Locale }) {
  return (
    <div className="relative isolate flex flex-col gap-section md:gap-section-md lg:gap-section-lg xl:gap-section-xl">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-10 top-1/3 size-48 rounded-full bg-brand-champagne opacity-50 blur-3xl md:size-80" />
        <div className="absolute -right-10 top-0 size-48 rounded-full bg-brand-milk opacity-90 blur-3xl md:size-80" />
      </div>
      <FloatingShapes
        shapes={[
          { kind: "triangle", tone: "rose", size: "lg", opacity: "medium", gloss: true, mobile: true, float: 1, className: "-bottom-14 right-2 lg:bottom-auto lg:right-auto lg:-left-10 lg:top-2/3 lg:scale-110 xl:left-0 xl:top-3/5 xl:scale-150" },
          { kind: "circle", tone: "terracotta", size: "lg", opacity: "soft", gloss: true, mobile: true, float: 2, className: "-right-14 top-0 md:-right-20 md:-top-32 lg:-right-24 xl:-right-24 xl:top-0 xl:scale-150" },
          { kind: "square", tone: "powder", size: "md", opacity: "medium", gloss: true, float: 4, showFrom: "lg", className: "-right-8 top-3/10 -rotate-12 scale-110 xl:right-2 xl:scale-125" },
          { kind: "triangle", tone: "milk", size: "lg", opacity: "full", gloss: true, float: 3, showFrom: "lg", className: "left-1/6 top-9/10 rotate-12 xl:left-1/4 xl:top-4/5 xl:scale-110" },
        ]}
      />
      <About locale={locale} />
      <Contacts locale={locale} />
    </div>
  );
}
