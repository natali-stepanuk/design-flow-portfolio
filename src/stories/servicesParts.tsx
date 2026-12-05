"use client";

import { useEffect, useId, useRef, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import { ContactModal } from "@/components/ContactModal/ContactModal";
import { GlassButton } from "@/components/GlassButton/GlassButton";
import "./services-variants.css";

/*
  Спільні частини трьох прототипів секції «Послуги» (чекає погодження; на головну не перенесено):
  тексти, об'ємні іконки в єдиному стилі, поява карток при прокрутці, блок із закликом.
  Лише токени Warm Pearl Glass.
*/

export type ServiceIconName = "landing" | "site" | "mobile" | "redesign" | "social" | "slides";

export type Service = { title: string; text: string; icon: ServiceIconName };

export const SERVICES_TITLE = "Чим можу допомогти вашому бізнесу";
export const SERVICES_LEAD =
  "Створюю дизайн, який поєднує естетику, зручність та потреби вашого бізнесу";
export const SERVICES_CTA_TEXT = "Маєте ідею? Давайте обговоримо її!";

export const services: Service[] = [
  { icon: "landing", title: "Лендінги", text: "Дизайн односторінкових сайтів для презентації продуктів, послуг і брендів." },
  { icon: "site", title: "Дизайн сайтів", text: "Сучасні адаптивні інтерфейси з продуманою структурою та зручною навігацією." },
  { icon: "mobile", title: "Мобільні застосунки", text: "Зручні мобільні інтерфейси, орієнтовані на потреби користувачів." },
  { icon: "redesign", title: "Редизайн", text: "Оновлення дизайну, структури та зручності наявних сайтів і застосунків." },
  { icon: "social", title: "Дизайн для соцмереж", text: "Рекламні банери, дописи, каруселі та Stories у стилі вашого бренду." },
  { icon: "slides", title: "Дизайн презентацій", text: "Візуальне оформлення презентацій для бізнесу, продуктів та послуг." },
];

/* ---------- Об'ємні іконки ----------
   Єдина конструкція: ґрунтова тінь, задня площина (powder → clay), скляне тіло (milk → champagne, кромка milk,
   верхній відблиск), акцентний шар (terracotta → clay), який «виступає» вперед. Шари розходяться при hover картки. */

const stop = (token: string, opacity = 1): CSSProperties => ({
  stopColor: `var(--color-brand-${token})`,
  stopOpacity: opacity,
});

function Defs({ id }: { id: string }) {
  return (
    <defs>
      <linearGradient id={`${id}-glass`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" style={stop("milk", 0.98)} />
        <stop offset="1" style={stop("champagne", 0.9)} />
      </linearGradient>
      <linearGradient id={`${id}-back`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" style={stop("powder", 0.95)} />
        <stop offset="1" style={stop("clay", 0.6)} />
      </linearGradient>
      <linearGradient id={`${id}-acc`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" style={stop("terracotta")} />
        <stop offset="1" style={stop("clay")} />
      </linearGradient>
      <linearGradient id={`${id}-gloss`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" style={stop("milk", 0.95)} />
        <stop offset="1" style={stop("milk", 0)} />
      </linearGradient>
      <radialGradient id={`${id}-floor`}>
        <stop offset="0" style={stop("chestnut", 0.28)} />
        <stop offset="1" style={stop("chestnut", 0)} />
      </radialGradient>
    </defs>
  );
}

type Box = { x: number; y: number; w: number; h: number; r: number };

/** Скляне тіло з кромкою й верхнім відблиском. */
function GlassBody({ id, x, y, w, h, r }: Box & { id: string }) {
  return (
    <g className="svc-layer-front">
      <rect x={x} y={y} width={w} height={h} rx={r} fill={`url(#${id}-glass)`} stroke="var(--color-brand-milk)" strokeWidth="1" />
      <rect x={x} y={y} width={w} height={h * 0.55} rx={r} fill={`url(#${id}-gloss)`} opacity="0.7" />
    </g>
  );
}

const clay = "var(--color-brand-clay)";

const plates: Record<ServiceIconName, [number, number, number, number, number, string]> = {"landing":[12,9,32,44,7,"rotate(-9 28 31)"],"site":[5,14,42,30,7,"rotate(-6 26 29)"],"mobile":[25,7,26,46,8,"rotate(11 38 30)"],"redesign":[7,14,34,34,9,"rotate(-8 24 31)"],"social":[19,13,36,36,10,"rotate(9 37 31)"],"slides":[5,13,46,30,7,"rotate(-7 28 28)"]};

/** Задня площина іконки; у варіанті D є ще її копія попереду (front), яка при hover «виходить» наперед. */
function Plate({ id, name, front = false }: { id: string; name: ServiceIconName; front?: boolean }) {
  const [x, y, w, h, r, rot] = plates[name];
  return (
    <g transform={rot}>
      <rect className={front ? "svc-plate-front" : "svc-layer-back"} x={x} y={y} width={w} height={h} rx={r} fill={`url(#${id}-back)`} />
    </g>
  );
}


export function ServiceIcon({ name, className = "", depth = false }: { name: ServiceIconName; className?: string; depth?: boolean }) {
  const id = useId().replace(/:/g, "");
  const acc = `url(#${id}-acc)`;
  const back = `url(#${id}-back)`;
  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      focusable="false"
      className={`svc-icon ${depth ? "svc-icon-d" : ""} overflow-visible ${className}`}
    >
      <Defs id={id} />
      <ellipse cx="32" cy="58" rx="20" ry="3.5" fill={`url(#${id}-floor)`} />
      <Plate id={id} name={name} />

      {name === "landing" && (
        <>
          <GlassBody id={id} x={19} y={6} w={34} h={47} r={7} />
          <g className="svc-layer-top">
            <rect x="24" y="12" width="24" height="14" rx="4" fill={acc} />
            <rect x="24" y="30" width="24" height="3.5" rx="1.75" fill={clay} opacity="0.5" />
            <rect x="24" y="36.5" width="16" height="3.5" rx="1.75" fill={clay} opacity="0.35" />
            <rect x="24" y="43" width="16" height="6" rx="3" fill={acc} />
          </g>
        </>
      )}

      {name === "site" && (
        <>
          <rect x="22" y="43" width="20" height="6" rx="2" fill={back} opacity="0.7" />
          <rect x="17" y="49" width="30" height="5" rx="2.5" fill={`url(#${id}-glass)`} stroke="var(--color-brand-milk)" />
          <GlassBody id={id} x={9} y={8} w={46} h={36} r={7} />
          <g className="svc-layer-top">
            <circle cx="15" cy="14" r="1.6" fill={clay} opacity="0.55" />
            <circle cx="20" cy="14" r="1.6" fill={clay} opacity="0.4" />
            <rect x="14" y="20" width="11" height="18" rx="3" fill={acc} />
            <rect x="28" y="20" width="21" height="7" rx="3" fill={clay} opacity="0.4" />
            <rect x="28" y="30" width="9.5" height="8" rx="3" fill={acc} opacity="0.85" />
            <rect x="39.5" y="30" width="9.5" height="8" rx="3" fill={clay} opacity="0.3" />
          </g>
        </>
      )}

      {name === "mobile" && (
        <>
          <GlassBody id={id} x={15} y={5} w={28} h={49} r={9} />
          <rect x="19" y="10" width="20" height="39" rx="5" fill="var(--color-brand-milk)" opacity="0.55" />
          <g className="svc-layer-top">
            <rect x="25" y="7.2" width="8" height="2" rx="1" fill={clay} opacity="0.4" />
            <circle cx="29" cy="22" r="5.5" fill={acc} />
            <rect x="23" y="32" width="12" height="3.2" rx="1.6" fill={clay} opacity="0.5" />
            <rect x="23" y="38" width="12" height="6" rx="3" fill={acc} />
            <rect x="38" y="16" width="16" height="11" rx="5" fill={acc} />
            <circle cx="43" cy="21.5" r="1.8" fill="var(--color-brand-milk)" />
            <rect x="46" y="20" width="5" height="3" rx="1.5" fill="var(--color-brand-milk)" opacity="0.9" />
          </g>
        </>
      )}

      {name === "redesign" && (
        <>
          <GlassBody id={id} x={15} y={8} w={36} h={36} r={9} />
          <rect x="20" y="14" width="26" height="7" rx="3" fill={clay} opacity="0.4" />
          <rect x="20" y="25" width="12" height="13" rx="3" fill={acc} opacity="0.9" />
          <rect x="35" y="25" width="11" height="5" rx="2.5" fill={clay} opacity="0.3" />
          <g className="svc-layer-top">
            <circle cx="44" cy="44" r="14.5" fill={`url(#${id}-glass)`} stroke="var(--color-brand-milk)" />
            <path d="M33.7 40.2A11 11 0 0 1 49.5 34.5" fill="none" stroke={acc} strokeWidth="3.6" strokeLinecap="round" />
            <path d="M53 36.5L51.25 31.5L47.75 37.5Z" fill={acc} stroke={acc} strokeWidth="1.5" strokeLinejoin="round" />
            <path d="M54.3 47.8A11 11 0 0 1 38.5 53.5" fill="none" stroke={acc} strokeWidth="3.6" strokeLinecap="round" />
            <path d="M35 51.5L36.75 56.5L40.25 50.5Z" fill={acc} stroke={acc} strokeWidth="1.5" strokeLinejoin="round" />
          </g>
        </>
      )}

      {name === "social" && (
        <>
          <GlassBody id={id} x={8} y={7} w={38} h={38} r={10} />
          <circle cx="19" cy="18" r="4.5" fill={clay} opacity="0.5" />
          <rect x="26" y="15" width="14" height="3.2" rx="1.6" fill={clay} opacity="0.4" />
          <rect x="13" y="26" width="28" height="14" rx="5" fill={acc} opacity="0.9" />
          <g className="svc-layer-top">
            <circle cx="46" cy="45" r="12" fill={acc} stroke="var(--color-brand-milk)" strokeWidth="1.5" />
            <path
              d="M46 51.5c-5.5-3.8-7.6-6.6-7.6-9.3a3.9 3.9 0 0 1 7.6-1.2 3.9 3.9 0 0 1 7.6 1.2c0 2.7-2.1 5.5-7.6 9.3z"
              fill="var(--color-brand-milk)"
            />
          </g>
        </>
      )}

      {name === "slides" && (
        <>
          <path d="M33 40L26 55M33 40L40 55" stroke={clay} strokeOpacity="0.5" strokeWidth="3" strokeLinecap="round" fill="none" />
          <GlassBody id={id} x={9} y={8} w={47} h={32} r={7} />
          <g className="svc-layer-top">
            <rect x="15" y="14" width="16" height="3.4" rx="1.7" fill={clay} opacity="0.5" />
            <rect x="15" y="29" width="6" height="7" rx="1.8" fill={acc} opacity="0.7" />
            <rect x="24" y="23" width="6" height="13" rx="1.8" fill={acc} opacity="0.85" />
            <rect x="33" y="18" width="6" height="18" rx="1.8" fill={acc} />
            <circle cx="47" cy="25" r="6.5" fill={acc} stroke="var(--color-brand-milk)" strokeWidth="1.2" />
            <path d="M45.2 21.8L50.4 25L45.2 28.2Z" fill="var(--color-brand-milk)" />
          </g>
        </>
      )}
      {depth && <Plate id={id} name={name} front />}
    </svg>
  );
}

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
