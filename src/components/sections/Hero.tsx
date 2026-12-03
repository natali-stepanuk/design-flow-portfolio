import portrait from "@/assets/portrait.png";
import { Button } from "../Button/Button";
import { Portrait } from "../Portrait/Portrait";

export function Hero() {
  return (
    <section
      id="hero"
      className="grid items-center gap-8 md:gap-columns lg:grid-cols-2 xl:gap-columns-xl"
    >
      <div className="flex flex-col items-start gap-6 lg:gap-8">
        <div className="flex flex-col gap-4 lg:gap-subtitle-lg xl:gap-6">
          <h1 className="font-heading text-h1 md:text-h1-md lg:text-h1-lg xl:text-h1-xl">
            Створюю зручні цифрові продукти для людей і бізнесу
          </h1>
          <p className="max-w-3xl text-lead text-ink-muted">
            Допомагаю малому бізнесу та стартапам створювати й удосконалювати
            сайти та застосунки, щоб користувачам було простіше досягати своїх
            цілей, а бізнесу — ефективніше взаємодіяти з клієнтами
          </p>
        </div>
        <Button size="md" href="#contacts" className="w-full md:w-auto">
          Обговорити проєкт
        </Button>
      </div>

      <Portrait
        src={portrait}
        alt="Наталія Рашевська з ноутбуком"
        mirrored
        priority
      />
    </section>
  );
}
