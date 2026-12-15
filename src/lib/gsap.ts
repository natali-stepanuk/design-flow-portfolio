"use client";

/*
  Єдина точка підключення GSAP (docs: .agents/skills/gsap-react, gsap-scrolltrigger).
  Імпортувати gsap, ScrollTrigger і useGSAP лише звідси, лише в клієнтських компонентах
  (`"use client"`), а не з пакетів напряму: так плагіни реєструються один раз.
  Файл ніде не підключено за замовчуванням: сторінки, які не імпортують його, GSAP не завантажують.
  Реєстрація лише в браузері, щоб на сервері (SSR) нічого не виконувалось.
*/
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP, ScrollTrigger);
}

export { gsap, ScrollTrigger, useGSAP };
