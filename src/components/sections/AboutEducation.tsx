import { InfoTag } from "@/components/InfoTag/InfoTag";
import { Icon } from "@/components/InfoTag/infoIcons";
import { GlassPiece, h2, lead, sectionBase } from "./aboutParts";

/*
  «Навчання як частина професійного шляху» (docs/about.md, #about-education; docs/design-system.md, 8.4).
  Графіка «зростання» без панелі; розміри 80 % від першої версії (реальні, без transform); від 1024 (`lg:`) ще +30 % від розмірів 768.
*/
/** Сходинки зростання: чотири скляні стовпчики, зверху позначка з шапкою випускника й дрібний блиск. */
function GrowthSteps() {
  return (
    /* 375: 80 % від першої версії (166×179); 768: 192×205; від 1024: ×1.3 від розмірів 768 (250×266). Усі розміри реальні, не transform. */
    <div aria-hidden="true" className="relative isolate mx-auto flex h-41.5 w-44.75 items-end justify-center gap-2.5 md:h-48 md:w-51.25 lg:h-62.5 lg:w-66.5 lg:gap-3.25">
      <div className="absolute inset-x-0 bottom-0 -z-10 h-25.5 rounded-full lg:h-33.25 bg-brand-powder opacity-30 blur-3xl" />
      <GlassPiece tone="milk" className="h-9.5 w-8.75 rounded-card md:w-9.5 lg:h-12.25 lg:w-12.25" />
      <GlassPiece tone="powder" className="h-16 w-8.75 rounded-card md:w-9.5 lg:h-20.75 lg:w-12.25" />
      <GlassPiece tone="rose" className="h-22.5 w-8.75 rounded-card md:w-9.5 lg:h-29.25 lg:w-12.25" />
      <div className="relative flex flex-col items-center gap-2.5 lg:gap-3.25">
        <span className="glass-float glass-float-2 flex size-9.5 items-center justify-center rounded-full border border-glass-edge bg-pearl-light text-brand-chestnut shadow-pearl-panel md:size-11.5 lg:size-15">
          <Icon name="cap" className="size-5 lg:size-6.5" />
        </span>
        <GlassPiece tone="terracotta" className="h-29 w-8.75 rounded-card md:h-32 md:w-9.5 lg:h-41.5 lg:w-12.25" />
      </div>
      <Icon name="sparkle" className="glass-float glass-float-3 absolute left-5 top-13 size-5 text-brand-clay md:size-5.5 lg:left-6.5 lg:top-17 lg:size-7.25" />
    </div>
  );
}

export function AboutEducation() {
  return (
    <section id="about-education" aria-labelledby="about-education-title" className={sectionBase}>
      <h2 id="about-education-title" data-fade="scroll" className={h2}>
        Навчання як частина професійного шляху
      </h2>
      <div className="flex flex-col gap-2 md:gap-4 lg:grid lg:grid-cols-5 lg:items-center lg:gap-columns xl:gap-columns-xl">
        <div className="flex flex-col gap-4 lg:col-span-3">
          <p className={lead}>
            Продовжую вдосконалювати свої знання та навички UX/UI-дизайну в
            GoIT. Опановую сучасні технології, інструменти штучного інтелекту та
            автоматизацію дизайнерських процесів.
          </p>
          <p className={lead}>
            Мені цікаво не лише створювати дизайн, а й розуміти, як він
            перетворюється на справжній цифровий продукт. Отримані знання
            застосовую у власних проєктах.
          </p>
          <ul className="flex flex-wrap gap-2">
            <InfoTag icon="cap">GoIT</InfoTag>
            <InfoTag icon="chip">Сучасні технології</InfoTag>
            <InfoTag icon="sparkle">Штучний інтелект</InfoTag>
            <InfoTag icon="gear">Автоматизація</InfoTag>
            <InfoTag icon="box">Цифровий продукт</InfoTag>
          </ul>
        </div>
        <div className="lg:col-span-2 lg:flex lg:justify-center">
          <GrowthSteps />
        </div>
      </div>
    </section>
  );
}
