"use client";

import { useDictionary } from "@/i18n/LocaleProvider";
import { fill } from "@/i18n";
import Image from "next/image";
import type { StaticImageData } from "next/image";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import { GlassButton } from "../GlassButton/GlassButton";
import "./PresentationFolder.css";

export interface PresentationSlide {
  /** Справжній екран проєкту з теки `assets`. */
  src: StaticImageData;
  /** Короткий підпис слайда (видимий і для скрінрідера). */
  caption: string;
  /** Опис екрана для скрінрідера. */
  alt: string;
}

export type PresentationFolderTone = "peach" | "sage" | "gold" | "champagne";

export interface PresentationFolderProps {
  /** Назва проєкту. */
  title: string;
  /** Підпис під назвою на кришечці папки (один рядок). */
  caption: string;
  /** Короткий опис проєкту в презентації. */
  description: string;
  /** `mobile`: екрани застосунку (композиція з трьох); `browser`: знімки сайту у вікні браузера. */
  kind?: "mobile" | "browser";
  /** Колір папки (експериментальний, лише в CSS компонента): `peach` #EBC9BB, `sage` #D6DED2, `gold` #E7D9C3, `champagne` — токен brand-champagne. */
  tone?: PresentationFolderTone;
  /** Слайди презентації (справжні екрани). */
  slides: PresentationSlide[];
  /** Посилання на кейс у Behance: окреме від відкривання презентації, у новій вкладці. Без нього посилань немає. */
  behanceUrl?: string;
  /** Адреса сторінки повного кейсу на сайті: кнопка лише в презентації. Без неї кнопки немає (чернетка). */
  caseHref?: string;
  /** Лише для документації: презентація відкрита одразу. */
  defaultOpen?: boolean;
}

const EASE = "cubic-bezier(0.2, 0.8, 0.2, 1)";
const SWIPE_DISTANCE = 48;

type Phase = "closed" | "rising" | "open" | "closing";

const reducedMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));
const finish = (a: Animation) => a.finished.catch(() => undefined);

/**
 * Інтерактивна папка з мініпрезентацією проєкту (Warm Pearl Glass), прототип.
 *
 * Папка: hover/фокус плавно відкриває скляну кришечку, макет трохи піднімається. Клік або дотик: макет
 * виїжджає з папки й розгортається (FLIP на Web Animations API, без бібліотек) у модальну презентацію;
 * фон затемнюється й розмивається. Закриття: презентація зменшується назад у папку, кришечка закривається.
 * Behance на папці — окреме посилання, не відкриває презентацію.
 *
 * Презентація: нативний `<dialog>` + `showModal()` (фокус усередині, фон недоступний), три слайди,
 * стрілки, індикатор, свайп, клавіші ←/→, Escape, повернення фокуса на макет у папці.
 * `prefers-reduced-motion`: без руху, лише миттєва зміна стану.
 */
export function PresentationFolder({ title, caption, description, slides, kind = "mobile", tone = "peach", behanceUrl, caseHref, defaultOpen = false }: PresentationFolderProps) {
  const dictionary = useDictionary();
  const t = dictionary.folder;
  const [phase, setPhase] = useState<Phase>("closed");
  const [index, setIndex] = useState(0);
  const [dragX, setDragX] = useState(0);
  const [dragging, setDragging] = useState(false);

  const dialogRef = useRef<HTMLDialogElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const morphRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLSpanElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const busy = useRef(false);
  const drag = useRef<{ id: number; x: number; y: number; axis: "x" | "y" | null } | null>(null);
  const titleId = useId();
  const descId = useId();

  const last = slides.length - 1;
  const go = useCallback((next: number) => setIndex(Math.min(last, Math.max(0, next))), [last]);

  const lock = () => {
    document.documentElement.style.overflow = "hidden";
  };
  const unlock = () => {
    document.documentElement.style.overflow = "";
  };

  const rectOf = (el: Element) => {
    const r = el.getBoundingClientRect();
    return { left: r.left, top: r.top, width: r.width, height: r.height };
  };
  const frame = (r: { left: number; top: number; width: number; height: number }, radius: number) => ({
    left: `${r.left}px`,
    top: `${r.top}px`,
    width: `${r.width}px`,
    height: `${r.height}px`,
    borderRadius: `${radius}px`,
  });

  const openPresentation = useCallback(async () => {
    const dialog = dialogRef.current;
    const panel = panelRef.current;
    const morph = morphRef.current;
    const sheet = sheetRef.current;
    if (!dialog || !panel || !morph || !sheet || busy.current || dialog.open) return;
    busy.current = true;
    const reduce = reducedMotion();

    // 1. Макет виїжджає з папки.
    setPhase("rising");
    if (!reduce) await wait(520);

    // 2. Показуємо вікно (панель ще прихована) і міряємо кінцевий розмір.
    setIndex(0);
    lock();
    const from = rectOf(sheet);
    dialog.showModal();
    closeRef.current?.focus({ preventScroll: true });
    setPhase("open");

    if (reduce) {
      busy.current = false;
      return;
    }
    const to = rectOf(panel);
    sheet.style.opacity = "0";
    morph.style.display = "block";
    panel.style.opacity = "0";
    // Фон: затемнення й розмиття наростають (`.pfolder-dialog::backdrop` у CSS).
    const morphAnim = morph.animate([frame(from, 14), frame(to, 20)], { duration: 640, easing: EASE, fill: "forwards" });
    const morphFade = morph.animate([{ opacity: 1 }, { opacity: 1, offset: 0.55 }, { opacity: 0 }], { duration: 640, easing: "linear", fill: "forwards" });
    const panelAnim = panel.animate([{ opacity: 0 }, { opacity: 0, offset: 0.35 }, { opacity: 1 }], { duration: 640, easing: "ease-out", fill: "forwards" });
    await Promise.all([finish(morphAnim), finish(morphFade), finish(panelAnim)]);
    panel.style.opacity = "";
    morph.style.display = "";
    [morphAnim, morphFade, panelAnim].forEach((a) => a.cancel());
    busy.current = false;
  }, []);

  const closePresentation = useCallback(async () => {
    const dialog = dialogRef.current;
    const panel = panelRef.current;
    const morph = morphRef.current;
    const sheet = sheetRef.current;
    if (!dialog || !panel || !morph || !sheet || !dialog.open || busy.current) return;
    busy.current = true;
    const reduce = reducedMotion();

    if (!reduce) {
      setPhase("closing");
      const from = rectOf(panel);
      const to = rectOf(sheet);
      morph.style.display = "block";
      const morphAnim = morph.animate([frame(from, 20), frame(to, 14)], { duration: 560, easing: EASE, fill: "forwards" });
      const morphFade = morph.animate([{ opacity: 0 }, { opacity: 1, offset: 0.45 }, { opacity: 1 }], { duration: 560, easing: "linear", fill: "forwards" });
      const panelAnim = panel.animate([{ opacity: 1 }, { opacity: 0, offset: 0.5 }, { opacity: 0 }], { duration: 560, easing: "ease-in", fill: "forwards" });
      await Promise.all([finish(morphAnim), finish(morphFade), finish(panelAnim)]);
      sheet.style.opacity = "";
      morph.style.display = "";
      [morphAnim, morphFade, panelAnim].forEach((a) => a.cancel());
    } else {
      sheet.style.opacity = "";
    }

    dialog.close();
    unlock();
    triggerRef.current?.focus({ preventScroll: true });
    // 3. Макет опускається, кришечка закривається.
    setPhase("closed");
    busy.current = false;
  }, []);

  useEffect(() => {
    if (defaultOpen) void openPresentation();
    return unlock;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      go(index + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      go(index - 1);
    }
  };

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY, axis: null };
  };
  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== event.pointerId) return;
    const dx = event.clientX - d.x;
    const dy = event.clientY - d.y;
    if (!d.axis && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) {
      d.axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
      if (d.axis === "x") {
        event.currentTarget.setPointerCapture(event.pointerId);
        setDragging(true);
      }
    }
    if (d.axis === "x") {
      // На краях слайдер чинить опір.
      const atEdge = (index === 0 && dx > 0) || (index === last && dx < 0);
      setDragX(atEdge ? dx / 4 : dx);
    }
  };
  const endDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== event.pointerId) return;
    drag.current = null;
    if (d.axis === "x") {
      const dx = event.clientX - d.x;
      if (dx <= -SWIPE_DISTANCE) go(index + 1);
      else if (dx >= SWIPE_DISTANCE) go(index - 1);
    }
    setDragging(false);
    setDragX(0);
  };

  const lifted = phase !== "closed";
  const mockup =
    kind === "browser" ? (
      <span className="pfolder-browser" aria-hidden="true">
        <span className="pfolder-browser-bar">
          <i />
          <i />
          <i />
        </span>
        <span className="pfolder-browser-shot">
          <Image src={slides[0].src} alt="" fill sizes="340px" className="object-cover object-top" />
        </span>
      </span>
    ) : (
      <span className="pfolder-phones" aria-hidden="true">
        {slides.slice(0, 3).map((s, i, all) => {
          const middle = all.length === 3 && i === 1;
          return (
            <span key={i} className={`pfolder-phone${middle ? " pfolder-phone-main" : ""}${i === 0 && all.length > 1 ? " pfolder-phone-left" : ""}${i === 2 ? " pfolder-phone-right" : ""}`}>
              <Image src={s.src} alt="" fill sizes="120px" className="object-cover object-top" />
            </span>
          );
        })}
      </span>
    );

  return (
    <div className={`pfolder pfolder-${tone}`} data-phase={phase} data-kind={kind}>
      <span aria-hidden="true" className="pfolder-back" />
      <span className="pfolder-window" aria-hidden="true">
        <span ref={sheetRef} className="pfolder-sheet">
          {mockup}
          {/* Стилізоване віконце в колір папки: зникає при наведенні, відкриваючи справжній макет. */}
          <span className="pfolder-veil" aria-hidden="true">
            <span className="pfolder-veil-bar">
              <i />
              <i />
              <i />
            </span>
            <span className="pfolder-veil-hero" />
            <span className="pfolder-veil-row">
              <b />
              <b />
              <b />
            </span>
          </span>
        </span>
      </span>

      {/* Єдина дія відкривання: кнопка накриває всю папку; Behance лежить над нею й працює окремо. */}
      <button
        ref={triggerRef}
        type="button"
        className="pfolder-trigger"
        aria-haspopup="dialog"
        aria-expanded={phase === "open" || phase === "closing"}
        aria-label={fill(t.open, { name: title })}
        onClick={() => void openPresentation()}
      />

      <span className="pfolder-front">
        <span className="pfolder-name">{title}</span>
        <span className="pfolder-desc">{caption}</span>
        {behanceUrl ? (
          <a
            href={behanceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="pfolder-behance"
            aria-label={fill(t.behanceLabel, { name: title })}
          >
            Behance <i aria-hidden="true">↗</i>
          </a>
        ) : null}
      </span>

      <dialog
        ref={dialogRef}
        className="pfolder-dialog"
        aria-labelledby={titleId}
        aria-describedby={descId}
        data-lifted={lifted || undefined}
        onCancel={(event) => {
          event.preventDefault();
          void closePresentation();
        }}
        onClick={(event) => {
          if (event.target === dialogRef.current) void closePresentation();
        }}
        onKeyDown={onKeyDown}
      >
        <div ref={panelRef} className="pfolder-panel" data-kind={kind}>
          <div aria-hidden="true" className="pfolder-panel-glow" />
        <button ref={closeRef} type="button" className="pfolder-close" aria-label={t.close} onClick={() => void closePresentation()}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>

          <div className="pfolder-stage">
            <div
              className="pfolder-carousel"
              role="region"
              aria-roledescription={t.carousel}
              aria-label={fill(t.carouselLabel, { name: title })}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={endDrag}
              onPointerCancel={endDrag}
            >
              <div
                className="pfolder-track"
                data-dragging={dragging || undefined}
                style={{ transform: `translateX(calc(${-index * 100}% + ${dragX}px))` }}
              >
                {slides.map((slide, i) => (
                  <div
                    key={i}
                    role="group"
                    aria-roledescription={t.slideRole}
                    aria-label={fill(t.position, { n: i + 1, total: slides.length })}
                    aria-hidden={i !== index || undefined}
                    inert={i !== index || undefined}
                    className="pfolder-slide"
                  >
                    <div className="pfolder-screen">
                      <Image src={slide.src} alt={slide.alt} sizes={kind === "browser" ? "(min-width: 1024px) 520px, 100vw" : "(min-width: 768px) 320px, 60vw"} draggable={false} className="pfolder-screen-img" priority={i === 0} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pfolder-controls" hidden={slides.length < 2}>
              <button
                type="button"
                className="pfolder-arrow"
                aria-label={t.prev}
                aria-disabled={index === 0}
                onClick={() => go(index - 1)}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M15 5l-7 7 7 7" />
                </svg>
              </button>
              <ul className="pfolder-dots">
                {slides.map((slide, i) => (
                  <li key={i}>
                    <button
                      type="button"
                      className="pfolder-dot"
                      aria-label={fill(t.dot, { n: i + 1, total: slides.length, caption: slide.caption })}
                      aria-current={i === index ? "true" : undefined}
                      onClick={() => go(i)}
                    >
                      <span aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                className="pfolder-arrow"
                aria-label={t.next}
                aria-disabled={index === last}
                onClick={() => go(index + 1)}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
            <p className="sr-only" aria-live="polite">
              {fill(t.slideStatus, { n: index + 1, total: slides.length, caption: slides[index]?.caption ?? "" })}
            </p>
          </div>

          <div className="pfolder-info">
            <p className="pfolder-count" aria-hidden="true" hidden={slides.length < 2}>
              {index + 1} / {slides.length}
            </p>
            <h2 id={titleId} className="pfolder-title">
              {title}
            </h2>
            <p id={descId} className="pfolder-text">
              {description}
            </p>
            <p className="pfolder-slide-caption" hidden={slides.length < 2}>{slides[index]?.caption}</p>
            {caseHref || behanceUrl ? (
              <div className="pfolder-actions">
                {caseHref ? (
                  <GlassButton shape="pill" pearl href={caseHref}>
                    {t.fullCase} <span aria-hidden="true">→</span>
                  </GlassButton>
                ) : null}
                {behanceUrl ? (
                  <GlassButton variant="secondary" shape="pill" pearl href={behanceUrl} target="_blank" rel="noopener noreferrer" className="pfolder-behance-btn">
                    {t.behanceButton} <span aria-hidden="true">↗</span>
                    <span className="sr-only"> {dictionary.social.newTab}</span>
                  </GlassButton>
                ) : null}
              </div>
            ) : null}
          </div>
        </div>

        {/* Шар-«макет», що розгортається з папки й назад. */}
        <div ref={morphRef} aria-hidden="true" className="pfolder-morph">
          {mockup}
        </div>
      </dialog>
    </div>
  );
}
