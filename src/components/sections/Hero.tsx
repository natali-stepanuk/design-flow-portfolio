import portrait from "@/assets/portrait.png";
import { Button } from "../Button/Button";
import { Portrait } from "../Portrait/Portrait";

export function Hero() {
  return (
    <section id="hero" className="grid items-center gap-8 lg:grid-cols-2">
      <div className="flex flex-col items-start gap-6">
        <p className="text-greeting text-accent-text">
          Привіт, я UX/UI дизайнерка
        </p>
        <h1 className="font-heading text-h1 md:text-h1-md lg:text-h1-lg">
          Створюю зручні цифрові продукти для людей і бізнесу
        </h1>
        <p className="max-w-3xl text-lead text-ink-muted">
          Допомагаю малому бізнесу та стартапам створювати й удосконалювати
          сайти та застосунки, щоб користувачам було простіше досягати своїх
          цілей, а бізнесу — ефективніше взаємодіяти з клієнтами.
        </p>
        <div className="flex flex-wrap gap-4">
          <Button size="lg" href="#contacts">
            Дивитися кейси
          </Button>
          <Button size="lg" variant="secondary" href="#contacts">
            Написати
          </Button>
        </div>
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
