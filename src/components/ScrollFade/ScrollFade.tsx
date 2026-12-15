"use client";

import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

/*
  Делікатна поява елементів (ДЗ7, погоджено ментором; docs/design-system.md, розділ про рух; скіл warm-pearl-glass-motion).
  Лише `opacity`, 400 мс, між елементами 60 мс, без зсуву, масштабу й паралаксу. Спрацьовує один раз.

  Розмітка (атрибут `data-fade`):
  - `intro` — елемент першого екрана. Сховано в CSS (`fade-in.css`) до гідратації, потім з'являється по черзі.
    Не став на LCP-елемент (H1, фото, обкладинку).
  - `scroll` — елемент нижче першого екрана. Видимий у розмітці (без JS і до гідратації контент на місці);
    контролер ховає лише ті, що нижче екрана, і показує, коли вони підходять (ScrollTrigger.batch, once).
    Елемент, який уже в зоні видимості або вище неї, не чіпається (без мерехтіння, LCP не гіршає).
  Один контролер стежить за DOM (MutationObserver), тому нова сторінка після навігації підхоплюється сама.
  Атрибут ставити на сам елемент із `backdrop-filter` (а не на предка), щоб скло не «стрибало» в кінці.
  При prefers-reduced-motion нічого не ховається й не рухається (CSS не ховає `intro`, JS не запускається).
*/

const DURATION = 0.4;
const STAGGER = 0.06;
const EASE = "power1.out";
const START = "top 92%";

export function ScrollFade() {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const seen = new WeakSet<Element>();
      const show = (targets: gsap.TweenTarget) =>
        gsap.to(targets, {
          opacity: 1,
          duration: DURATION,
          stagger: STAGGER,
          ease: EASE,
          overwrite: true,
        });

      const scan = () => {
        const fresh = Array.from(document.querySelectorAll<HTMLElement>("[data-fade]")).filter(
          (el) => !seen.has(el),
        );
        if (fresh.length === 0) return;
        fresh.forEach((el) => seen.add(el));

        const intro = fresh.filter((el) => el.dataset.fade === "intro");
        if (intro.length > 0) {
          // Запобіжник з CSS (animation) перекриває інлайн-opacity, тому знімаємо його перед появою.
          intro.forEach((el) => {
            el.style.animation = "none";
          });
          show(intro);
        }

        // Лише те, що нижче видимої зони (запас як у `START`), ховаємо й показуємо при прокручуванні.
        const edge = window.innerHeight * 0.92;
        const below = fresh.filter(
          (el) => el.dataset.fade === "scroll" && el.getBoundingClientRect().top > edge,
        );
        if (below.length > 0) {
          gsap.set(below, { opacity: 0 });
          ScrollTrigger.batch(below, {
            start: START,
            once: true,
            onEnter: (batch) => show(batch),
            // Якщо сторінку прокрутили різко повз елемент (якір, «назад»), він теж має з'явитися.
            onLeave: (batch) => show(batch),
          });
        }
      };

      scan();

      let frame = 0;
      const observer = new MutationObserver(() => {
        if (frame) return;
        frame = requestAnimationFrame(() => {
          frame = 0;
          scan();
        });
      });
      observer.observe(document.body, { childList: true, subtree: true });

      // Висоти змінюються після завантаження шрифтів і зображень.
      const refresh = () => ScrollTrigger.refresh();
      window.addEventListener("load", refresh, { once: true });

      return () => {
        observer.disconnect();
        if (frame) cancelAnimationFrame(frame);
        window.removeEventListener("load", refresh);
      };
    });
    return () => mm.revert();
  });

  return null;
}
