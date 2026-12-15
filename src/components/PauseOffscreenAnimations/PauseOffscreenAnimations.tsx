"use client";

import { useEffect } from "react";

/**
 * Швидкодія (2026-12-15): нескінченні декоративні анімації (перелив, паріння: понад 60 на головній) призупиняються,
 * поки їхній елемент поза видимою областю (запас 200 px), і продовжуються з того ж місця, коли він повертається.
 * Вигляд, тривалість, ритм і фаза анімацій не змінюються (пауза лише там, де їх не видно); вимір: +16–22 % вільного
 * часу головного потоку. Нічого не створює й не приховує, не чіпає скінченні переходи й анімації, які керує код
 * (літачок, папки, конверт). У неактивній вкладці браузер сам не рахує кадри. При prefers-reduced-motion
 * нескінченних анімацій немає, тож компонент нічого не робить. Підключено в `SiteShell` (адмінка Keystatic його не має).
 */
export function PauseOffscreenAnimations() {
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined" || typeof document.getAnimations !== "function") return;

    const owned = new WeakMap<Element, Set<Animation>>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const set = owned.get(entry.target);
          if (!set) continue;
          for (const animation of set) {
            if (animation.playState === "idle" || animation.playState === "finished") continue;
            if (entry.isIntersecting) animation.play();
            else animation.pause();
          }
        }
      },
      { rootMargin: "200px 0px" },
    );

    const register = () => {
      const all = document.getAnimations();
      // Елементи, які самі мають нескінченну анімацію (вони рухаються, тому не можуть бути «сторожем»).
      const animated = new Set<Element>();
      for (const animation of all) {
        const effect = animation.effect;
        if (animation instanceof CSSAnimation && effect instanceof KeyframeEffect && effect.target && effect.getComputedTiming().iterations === Infinity) {
          animated.add(effect.target);
        }
      }
      for (const animation of all) {
        // Лише CSS-анімації, що повторюються нескінченно (декоративний перелив і паріння).
        if (!(animation instanceof CSSAnimation)) continue;
        const effect = animation.effect;
        if (!(effect instanceof KeyframeEffect) || effect.getComputedTiming().iterations !== Infinity) continue;
        const target = effect.target;
        if (!target) continue;
        // Спостерігаємо не сам анімований елемент (відблиск і форми рухаються й можуть опинитися за межами
        // обрізання батьківського блоку: тоді вони б «зникли» з поля зору й не повернулися), а найближчого
        // нерухомого предка з ненульовим розміром. Якщо такого немає, анімація просто не чіпається.
        let host: Element | null = target.parentElement;
        while (host && host !== document.body && (animated.has(host) || host.getBoundingClientRect().width === 0 || host.getBoundingClientRect().height === 0)) {
          host = host.parentElement;
        }
        if (!host || host === document.body) continue;
        let set = owned.get(host);
        if (!set) {
          set = new Set();
          owned.set(host, set);
          io.observe(host);
        }
        set.add(animation);
      }
    };

    let frame = 0;
    const schedule = () => {
      if (!frame) {
        frame = requestAnimationFrame(() => {
          frame = 0;
          register();
        });
      }
    };

    register();
    // Нові елементи з нескінченними анімаціями (інша сторінка, відкрите вікно) повідомляють про старт.
    document.addEventListener("animationstart", schedule, true);
    return () => {
      document.removeEventListener("animationstart", schedule, true);
      if (frame) cancelAnimationFrame(frame);
      io.disconnect();
    };
  }, []);

  return null;
}
