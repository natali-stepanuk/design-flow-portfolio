import portrait from "@/assets/portrait.png";
import { ContactModal } from "../ContactModal/ContactModal";
import { GlassButton } from "../GlassButton/GlassButton";
import { Portrait } from "../Portrait/Portrait";

/*
  Перший екран у Warm Pearl Glass (docs/design-decisions.md, розділ 10): фон B за портретом
  (нерухома арка + круг, малий круг і закруглений квадрат з незалежним парінням), скляна кнопка.
  Лише токени палітри; усі декоративні шари aria-hidden, анімації з prefers-reduced-motion.
*/
function Backdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <div className="absolute -inset-4 rounded-full bg-brand-powder opacity-30 blur-3xl" />
      <div className="glass-shape glass-shape-rose absolute inset-x-4 bottom-0 top-8 rounded-t-full" />
      <div className="glass-shape glass-shape-terracotta glass-float glass-float-1 absolute -right-6 top-4 size-40 rounded-full md:size-48" />
      <div className="glass-shape glass-shape-milk glass-float glass-float-4 absolute -left-6 bottom-1/4 size-32 -rotate-12 rounded-card md:size-40" />
      <div className="glass-shape glass-shape-powder glass-float glass-float-2 absolute -right-2 bottom-8 size-20 rounded-full md:size-24" />
    </div>
  );
}

export function Hero() {
  return (
    <section
      id="hero"
      className="relative grid items-center gap-8 md:gap-columns lg:grid-cols-2 xl:gap-columns-xl"
    >
      {/* теплі розмиті плями за першим екраном, лише від 768 */}
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 top-0 hidden size-96 rounded-full bg-brand-powder opacity-40 blur-3xl md:block" />
      <div aria-hidden="true" className="pointer-events-none absolute -left-32 top-1/2 hidden size-96 rounded-full bg-brand-champagne opacity-60 blur-3xl md:block" />

      <div className="relative flex flex-col items-start gap-6 lg:gap-8">
        <div className="flex flex-col gap-4 lg:gap-subtitle-lg xl:gap-6">
          <h1 className="font-pearl text-h1 md:text-h1-md lg:text-h1-lg xl:text-h1-xl">
            Створюю зручні{" "}
            <span className="text-brand-clay">
              цифрові продукти
            </span>{" "}
            для людей і бізнесу
          </h1>
          <p data-fade="intro" className="max-w-3xl font-pearl text-lead text-brand-chestnut">
            Допомагаю малому бізнесу та стартапам створювати й удосконалювати
            сайти та застосунки, щоб користувачам було простіше досягати своїх
            цілей, а бізнесу — ефективніше взаємодіяти з клієнтами
          </p>
        </div>
        <ContactModal>
          <GlassButton href="/contact" shape="pill" pearl fade="intro" className="w-full md:w-auto">
            Обговорити проєкт
          </GlassButton>
        </ContactModal>
      </div>

      <div className="relative mx-auto w-full max-w-portrait lg:ml-auto lg:max-w-portrait-lg xl:max-w-portrait">
        <Backdrop />
        <div className="relative">
          <Portrait
            src={portrait}
            alt="Наталія Рашевська з ноутбуком"
            mirrored
            priority
          />
        </div>
      </div>
    </section>
  );
}
