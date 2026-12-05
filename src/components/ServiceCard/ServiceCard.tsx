"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { ServiceIcon, type ServiceIconName } from "./serviceIcons";

/*
  Картка послуги (погоджено 2026-12-05, docs/design-system.md, 6.3): перламутрова скляна картка з великою об'ємною іконкою,
  що на третину виступає над верхньою кромкою. Інформаційна (не посилання й не кнопка). Лежить у <ul> секції «Послуги».
  Розміщувати з вертикальним відступом між рядками 48 px (gap-y-12), щоб іконки не торкалися карток вище.
*/

export type ServiceCardProps = {
  title: string;
  text: string;
  icon: ServiceIconName;
  /** Порядковий номер у сітці: зсуває фази паріння, переливу й появи, щоб картки не були синхронні. */
  index?: number;
};

export function ServiceCard({ title, text, icon, index = 0 }: ServiceCardProps) {
  const ref = useRef<HTMLLIElement>(null);

  // Поява при прокрутці: до гідратації картка видна, потім ховається й з'являється, коли потрапляє в екран.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (el.getBoundingClientRect().top < window.innerHeight) {
      el.dataset.reveal = "shown";
      return;
    }
    el.dataset.reveal = "pending";
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.dataset.reveal = "shown";
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <li
      ref={ref}
      style={{ "--i": index } as CSSProperties}
      className="service-card relative isolate rounded-card-lg border border-brand-champagne bg-glass-fill p-6 shadow-glass-card"
    >
      <div
        aria-hidden="true"
        className="service-card-clip pointer-events-none absolute inset-0 overflow-hidden rounded-card-lg"
      >
        <div className="absolute inset-x-0 top-0 h-1/3 bg-glass-gloss opacity-40" />
        <div className="absolute -bottom-10 -right-8 size-32 rounded-full bg-brand-powder opacity-30 blur-3xl" />
        <div className="pearl-sheen-layer pearl-sheen-a" style={{ animationDelay: `${-index * 5}s` }} />
        <div className="pearl-sheen-layer pearl-sheen-b" style={{ animationDelay: `${-index * 7}s` }} />
        <div className="service-glare" />
      </div>
      <ServiceIcon depth name={icon} className="service-icon-bob relative z-10 -mt-14 size-24" />
      <div className="relative z-10 mt-4 flex flex-col gap-2">
        <h3 className="font-heading text-card-title font-medium text-ink">{title}</h3>
        <p className="text-menu font-normal text-brand-chestnut">{text}</p>
      </div>
    </li>
  );
}
