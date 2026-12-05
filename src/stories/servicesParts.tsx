"use client";

import { useEffect, useRef, type PointerEvent, type ReactNode } from "react";
import { ContactModal } from "@/components/ContactModal/ContactModal";
import { GlassButton } from "@/components/GlassButton/GlassButton";
import "./services-variants.css";

/* Спільні частини прототипів A–C секції «Послуги» (історія пошуку); тексти й іконки тепер із компонентів. */

export { ServiceIcon } from "@/components/ServiceCard/serviceIcons";
export {
  SERVICES_CTA_TEXT,
  SERVICES_LEAD,
  SERVICES_TITLE,
  services,
  type Service,
} from "@/components/sections/servicesData";

/* ---------- Поведінка ---------- */

/** Картки з'являються по черзі, коли секція потрапляє в екран. Без JS або з prefers-reduced-motion видно одразу. */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    root.setAttribute("data-svc-ready", "");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.15 },
    );
    root.querySelectorAll(".svc-reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return ref;
}

/** Координати курсора для світлової плями (варіант C). */
export function trackPointer(e: PointerEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
}

/** Кнопка «Обговорити проєкт» відкриває наявний ContactModal. */
export function DiscussButton({ className = "" }: { className?: string }) {
  return (
    <ContactModal>
      <GlassButton href="/contact" shape="pill" pearl className={className}>
        Обговорити проєкт
      </GlassButton>
    </ContactModal>
  );
}

export function SectionTitle({ id, children, className = "" }: { id: string; children: ReactNode; className?: string }) {
  return (
    <h2
      id={id}
      className={`font-heading text-h2 text-ink md:text-h2-md lg:text-h2-lg xl:text-h2-xl ${className}`}
    >
      {children}
    </h2>
  );
}

/** Рамка історії: бічні відступи й ширина як у layout сайту. */
export function Page({ children }: { children: ReactNode }) {
  return (
    <div className="relative overflow-x-clip bg-canvas px-4 py-12 font-body text-ink md:px-8 md:py-16 lg:px-10 xl:px-20">
      <div className="mx-auto w-full max-w-page">{children}</div>
    </div>
  );
}
