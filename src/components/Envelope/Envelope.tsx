"use client";

import { useDictionary } from "@/i18n/LocaleProvider";
import { fill } from "@/i18n";
import Image from "next/image";
import type { StaticImageData } from "next/image";
import { useEffect, useId, useImperativeHandle, useRef, useState } from "react";
import type { KeyboardEvent, MouseEvent, PointerEvent, Ref } from "react";
import { createGhost } from "./stampGhost";
import type { StampGhost, StampPoint } from "./stampGhost";

export type EnvelopeFace = "front" | "back";

/** Марка, наклеєна на конверт. `x`, `y` — центр у частках ширини й висоти грані (0–1). */
export interface EnvelopeStamp {
  uid: number;
  /** Лічильник «приклеювань»: зміна перемонтує марку й програє анімацію притискання. */
  v: number;
  stampId: string;
  title: string;
  src: StaticImageData;
  face: EnvelopeFace;
  x: number;
  y: number;
  /** Кут повороту марки, градуси. */
  rotation: number;
  /** Звідки марка летіла (екранні координати): політ до місця наклеювання. */
  from?: StampPoint;
}

export interface EnvelopeHit {
  face: EnvelopeFace;
  /** Положення на грані, частки 0–1 (може виходити за межі, якщо `inside` — false). */
  x: number;
  y: number;
  /** Чи потрапляє точка на грань конверта. */
  inside: boolean;
}

export interface EnvelopeHandle {
  /** Перетворює екранну точку на координати грані, що дивиться на глядача, з урахуванням нахилу, повороту й перспективи. */
  locate: (clientX: number, clientY: number) => EnvelopeHit | null;
  facing: () => EnvelopeFace;
  /** Перевертає конверт на 180°. */
  flip: () => void;
  /** Повертає конверт у початкове положення найкоротшим шляхом. */
  resetSpin: () => void;
}

export interface EnvelopeProps {
  /** Текст на листівці, що виїжджає з конверта. */
  message?: string;
  /** Видимий заклик на листівці під текстом, напр. «Написати мені». Лише коли листівка є кнопкою (`onLetterClick`). */
  action?: string;
  /** Підпис дії, коли конверт закритий (для скрінрідера). */
  openLabel?: string;
  /** Підпис дії, коли конверт відкритий. */
  closeLabel?: string;
  /** Додатковий клас обгортки (ширина, вирівнювання). */
  className?: string;
  /**
   * Якщо задано, листівка стає кнопкою (видно, коли конверт відкритий). Отримує елемент листівки,
   * щоб батько міг анімувати з нього модальне вікно.
   */
  onLetterClick?: (card: HTMLElement) => void;
  /** Ховає листівку (поки вона «перетворена» на модальне вікно). */
  letterHidden?: boolean;
  /** Тримає конверт відкритим, поки лист відкрито поверх нього. */
  forceOpen?: boolean;
  /** Примусово закриває конверт і ігнорує наведення (під час відкритого листа й відправлення). */
  locked?: boolean;
  /** Підтверджене відправлення: на печатці з'являється галочка. */
  sealed?: boolean;
  /** Викликається лише коли людина натисненням (клік, дотик, Enter) відкриває конверт; не на hover. */
  onPressOpen?: () => void;
  /** Марки на обох сторонах конверта; порядок масиву — порядок накладання (остання зверху). */
  stamps?: EnvelopeStamp[];
  /** Момент притискання марки (звук «ляп»). */
  onStampImpact?: () => void;
  /** Марку перенесли в інше місце конверта (перетягування, клавіатура). */
  onStampMove?: (uid: number, face: EnvelopeFace, x: number, y: number, from?: StampPoint) => void;
  /** Положення марки змінено клавішами (без повторної анімації). */
  onStampNudge?: (uid: number, x: number, y: number) => void;
  /** Марку знято: її викинули за межі конверта або натиснули Delete. Батько прибирає її зі списку й грає звук. */
  onStampPeel?: (uid: number) => void;
  /** Де лежить оригінал марки (центр і ширина на екрані): туди летить знята марка. */
  getStampHome?: (stampId: string) => StampPoint | null;
  /** Режим наклеювання обраної марки: торкання конверта наклеює, а не відкриває клапан. */
  placing?: boolean;
  /** Місце, де буде наклеєно марку (клавіатура, наведення) у режимі наклеювання. */
  marker?: { x: number; y: number } | null;
  /** Торкання конверта в режимі наклеювання. */
  onPlaceAt?: (clientX: number, clientY: number) => void;
  /** Рух курсора по конверту в режимі наклеювання. */
  onHoverPoint?: (clientX: number, clientY: number) => void;
  /** Підсвітка грані під час перетягування марки з ряду. */
  stampSlot?: false | "ready" | "over";
  /** Зміна боку або «повернутості» конверта. */
  onSpinChange?: (state: { facing: EnvelopeFace; turned: boolean }) => void;
  /** Керування обертанням і перетворенням координат ззовні. */
  apiRef?: Ref<EnvelopeHandle>;
  /** Ref елемента листівки, щоб повернути на неї фокус після закриття вікна. */
  cardRef?: React.Ref<HTMLElement>;
}

/* Приклеювання: політ із місця, де взяли марку, зависання, притискання, пружний відскок.
   Звук «ляп» у момент притискання (STAMP_IMPACT — частка тривалості --stamp-duration). */
const STAMP_IMPACT = 0.5;
const CLAMP_MIN = 0.03;
const CLAMP_MAX = 0.97;
const NUDGE = 0.02;
const NUDGE_BIG = 0.1;
const SPIN_THRESHOLD = 8;
const STAMP_DRAG_THRESHOLD = 6;

const clamp = (value: number) => Math.min(CLAMP_MAX, Math.max(CLAMP_MIN, value));
const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Екранна точка → координати грані (0..1)². Грань відома чотирма кутами на екрані (перспектива,
   нахил, поворот): проєктивне перетворення «квадрат → чотирикутник» за Хекбертом і зворотне. */
function inverseQuad(points: number[][], x: number, y: number): [number, number] | null {
  const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = points;
  const dx1 = x1 - x2;
  const dx2 = x3 - x2;
  const dy1 = y1 - y2;
  const dy2 = y3 - y2;
  const sx = x0 - x1 + x2 - x3;
  const sy = y0 - y1 + y2 - y3;
  let a: number;
  let b: number;
  let d: number;
  let e: number;
  let g = 0;
  let h = 0;
  if (Math.abs(sx) < 1e-6 && Math.abs(sy) < 1e-6) {
    a = x1 - x0;
    b = x2 - x1;
    d = y1 - y0;
    e = y2 - y1;
  } else {
    const den = dx1 * dy2 - dx2 * dy1;
    if (Math.abs(den) < 1e-9) return null;
    g = (sx * dy2 - dx2 * sy) / den;
    h = (dx1 * sy - sx * dy1) / den;
    a = x1 - x0 + g * x1;
    b = x3 - x0 + h * x3;
    d = y1 - y0 + g * y1;
    e = y3 - y0 + h * y3;
  }
  const c = x0;
  const f = y0;
  // Матриця M = [[a, b, c], [d, e, f], [g, h, 1]]; обернена через алгебраїчні доповнення.
  const A = e - f * h;
  const B = c * h - b;
  const C = b * f - c * e;
  const D = f * g - d;
  const E = a - c * g;
  const F = c * d - a * f;
  const G = d * h - e * g;
  const H = b * g - a * h;
  const I = a * e - b * d;
  const w = G * x + H * y + I;
  if (Math.abs(w) < 1e-9) return null;
  return [(A * x + B * y + C) / w, (D * x + E * y + F) / w];
}

interface StampCtx {
  placing: boolean;
  tabbable: boolean;
  grabbed: boolean;
  /** Повертає `true`, якщо після перемонтування фокус має повернутися на цю марку. */
  consumeRefocus: (uid: number) => boolean;
  locate: EnvelopeHandle["locate"];
  getHome?: (stampId: string) => StampPoint | null;
  onImpact?: () => void;
  onMove?: EnvelopeProps["onStampMove"];
  onPeel: (uid: number) => void;
  onPlaceAt?: (x: number, y: number) => void;
  setSlot: (state: false | "ready" | "over") => void;
  onKey: (event: KeyboardEvent<HTMLButtonElement>, stamp: EnvelopeStamp) => void;
  onFocus: (uid: number) => void;
}

/** Марка на конверті: анімація наклеювання при появі, перетягування (перенос чи зняття), клавіатура. */
function PlacedStamp({ stamp, ctx }: { stamp: EnvelopeStamp; ctx: StampCtx }) {
  const t = useDictionary().stamps;
  const ref = useRef<HTMLButtonElement>(null);
  const drag = useRef<{
    id: number;
    x: number;
    y: number;
    cx: number;
    cy: number;
    moved: boolean;
    ghost: StampGhost | null;
  } | null>(null);
  const mirror = stamp.face === "back" ? -1 : 1; // зворотна грань дзеркальна відносно екрана

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (ctx.consumeRefocus(stamp.uid)) el.focus();
    if (reducedMotion()) return;
    const raw = getComputedStyle(document.documentElement)
      .getPropertyValue("--stamp-duration")
      .trim();
    const parsed = parseFloat(raw);
    const ms = Number.isFinite(parsed) ? (raw.endsWith("ms") ? parsed : parsed * 1000) : 720;
    const to = el.getBoundingClientRect();
    const from = stamp.from;
    const dx = from ? (from.x - (to.left + to.width / 2)) * mirror : 0;
    const dy = from ? from.y - (to.top + to.height / 2) : -24;
    const scale = from ? from.width / Math.max(to.width, 1) : 1.4;
    const r = stamp.rotation;
    const press = "cubic-bezier(0.5, 0, 0.9, 0.6)";
    const animation = el.animate(
      [
        { transform: `translate(${dx}px, ${dy}px) scale(${scale})`, rotate: `${r - 8 * mirror}deg`, offset: 0, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)" },
        { transform: "translate(0, -6%) scale(1.25)", rotate: `${r + 8 * mirror}deg`, offset: 0.4, easing: press },
        { transform: "translate(0, 0) scale(0.88)", rotate: `${r}deg`, offset: STAMP_IMPACT, easing: "cubic-bezier(0.2, 0.9, 0.3, 1.4)" },
        { transform: "scale(1.06)", offset: 0.68, easing: "ease-in-out" },
        { transform: "scale(0.985)", offset: 0.84, easing: "ease-in-out" },
        { transform: "scale(1)", rotate: `${r}deg`, offset: 1 },
      ],
      { duration: ms },
    );
    const timer = window.setTimeout(() => ctx.onImpact?.(), ms * STAMP_IMPACT);
    return () => {
      window.clearTimeout(timer);
      animation.cancel();
    };
    // Анімація стартує лише при появі (key = uid + v); решта пропсів її не перезапускає.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Якщо марку прибрали під час перетягування (очищення), привид не лишається.
  useEffect(
    () => () => {
      drag.current?.ghost?.remove();
    },
    [],
  );

  const handleDown = (event: PointerEvent<HTMLButtonElement>) => {
    if (event.button !== 0) return;
    // Жест належить марці: конверт при цьому не обертається й не відкривається.
    event.stopPropagation();
    const rect = event.currentTarget.getBoundingClientRect();
    drag.current = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      cx: rect.left + rect.width / 2,
      cy: rect.top + rect.height / 2,
      moved: false,
      ghost: null,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handleMove = (event: PointerEvent<HTMLButtonElement>) => {
    const state = drag.current;
    if (!state || state.id !== event.pointerId) return;
    const dx = event.clientX - state.x;
    const dy = event.clientY - state.y;
    if (!state.moved) {
      if (Math.hypot(dx, dy) < STAMP_DRAG_THRESHOLD) return;
      const img = event.currentTarget.querySelector("img");
      if (!img) return;
      state.moved = true;
      state.ghost = createGhost(img, { x: state.cx, y: state.cy }, stamp.rotation * mirror);
      event.currentTarget.dataset.lifted = "true";
      ctx.setSlot("ready");
    }
    state.ghost?.move(dx, dy);
    const point = state.ghost?.point();
    const hit = point ? ctx.locate(point.x, point.y) : null;
    ctx.setSlot(hit?.inside ? "over" : "ready");
  };

  const finish = (
    element: HTMLButtonElement,
    event: PointerEvent<HTMLButtonElement>,
    cancelled: boolean,
  ) => {
    const state = drag.current;
    drag.current = null;
    if (!state) return;
    if (!state.moved || !state.ghost) {
      // Без перетягування: у режимі наклеювання це торкання конверта.
      if (!cancelled && ctx.placing) ctx.onPlaceAt?.(event.clientX, event.clientY);
      return;
    }
    ctx.setSlot(false);
    const ghost = state.ghost;
    const point = ghost.point();
    const hit = cancelled ? null : ctx.locate(point.x, point.y);
    if (hit?.inside) {
      // Нове місце: марка приклеюється знову (звук і притискання), зверху всіх інших.
      ctx.onMove?.(stamp.uid, hit.face, clamp(hit.x), clamp(hit.y), point);
      ghost.remove();
    } else if (hit) {
      // За межі конверта: марка знімається й плавно відлітає до своєї стопочки.
      ctx.onPeel(stamp.uid);
      const home = ctx.getHome?.(stamp.stampId);
      if (home && !reducedMotion()) void ghost.flyTo(home, 650);
      else ghost.remove();
    } else {
      // Конверт на ребрі або жест скасовано: марка лишається на місці.
      element.removeAttribute("data-lifted");
      void ghost.flyTo({ x: state.cx, y: state.cy, width: point.width }, 250);
    }
  };

  return (
    <button
      ref={ref}
      type="button"
      data-uid={stamp.uid}
      className="envelope-stamp focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
      style={{
        left: `${stamp.x * 100}%`,
        top: `${stamp.y * 100}%`,
        rotate: `${stamp.rotation}deg`,
      }}
      tabIndex={ctx.tabbable ? 0 : -1}
      aria-pressed={ctx.grabbed}
      aria-label={fill(stamp.face === "front" ? t.placedFront : t.placedBack, { name: stamp.title })}
      onPointerDown={handleDown}
      onPointerMove={handleMove}
      onPointerUp={(event) => finish(event.currentTarget, event, false)}
      onPointerCancel={(event) => finish(event.currentTarget, event, true)}
      onClick={(event) => event.stopPropagation()}
      onFocus={() => ctx.onFocus(stamp.uid)}
      onKeyDown={(event) => ctx.onKey(event, stamp)}
    >
      <Image src={stamp.src} alt="" sizes="96px" draggable={false} />
    </button>
  );
}

const PROBES = [
  { left: "0%", top: "0%" },
  { left: "100%", top: "0%" },
  { left: "100%", top: "100%" },
  { left: "0%", top: "100%" },
];

/**
 * Декоративний об'ємний конверт, зроблений на основі анімованих папок першої чернетки
 * (docs/contact.md, «Походження конверта»). Миша: відкривається при наведенні й нахиляється за
 * курсором. Дотик і клавіатура: кнопка конверта (Enter, Пробіл), Escape закриває.
 * З `onLetterClick` листівка стає кнопкою.
 *
 * Конверт можна обертати на 360° (перетягування по горизонталі) і прикрашати марками з обох
 * боків: марки живуть у координатах грані, тож рухаються разом із нею. Жести розмежовані:
 * перетягування марки переносить або знімає її; перетягування по конверту обертає;
 * торкання відкриває клапан (або наклеює обрану марку в режимі `placing`).
 */
export function Envelope({
  message: messageProp,
  action,
  openLabel: openLabelProp,
  closeLabel: closeLabelProp,
  className = "",
  onLetterClick,
  letterHidden = false,
  forceOpen = false,
  locked = false,
  sealed = false,
  onPressOpen,
  stamps = [],
  onStampImpact,
  onStampMove,
  onStampNudge,
  onStampPeel,
  getStampHome,
  placing = false,
  marker = null,
  onPlaceAt,
  onHoverPoint,
  stampSlot = false,
  onSpinChange,
  apiRef,
  cardRef,
}: EnvelopeProps) {
  const dictionary = useDictionary();
  const { announce, stamps: stampTexts } = dictionary;
  const message = messageProp ?? dictionary.envelope.message;
  const openLabel = openLabelProp ?? dictionary.envelope.open;
  const closeLabel = closeLabelProp ?? dictionary.envelope.close;
  const [hovered, setHovered] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [facing, setFacing] = useState<EnvelopeFace>("front");
  const [slot, setSlot] = useState<false | "ready" | "over">(false);
  const [roving, setRoving] = useState<number | null>(null);
  const [grabbed, setGrabbed] = useState<number | null>(null);
  const [announcement, setAnnouncement] = useState("");
  const ref = useRef<HTMLDivElement>(null);
  const spinRef = useRef<HTMLSpanElement>(null);
  const frontRef = useRef<HTMLSpanElement>(null);
  const backRef = useRef<HTMLSpanElement>(null);
  const angle = useRef(0);
  const facingRef = useRef<EnvelopeFace>("front");
  const turnedRef = useRef(false);
  const raf = useRef(0);
  const gesture = useRef<{
    id: number;
    x: number;
    y: number;
    angle: number;
    moved: boolean;
    samples: { x: number; t: number }[];
  } | null>(null);
  const suppressClick = useRef(false);
  const lastScroll = useRef(-Infinity); // event.timeStamp останнього прокручування сторінки
  const refocus = useRef<number | null>(null);
  const grabOrigin = useRef<{ x: number; y: number } | null>(null);
  const messageId = useId();
  const bodyId = useId();
  const open = !locked && (forceOpen || hovered || pinned);

  /* ---------- Обертання ---------- */
  const applyAngle = (value: number) => {
    angle.current = value;
    spinRef.current?.style.setProperty("--spin", `${value}deg`);
    const side: EnvelopeFace = Math.cos((value * Math.PI) / 180) >= 0 ? "front" : "back";
    const norm = ((value % 360) + 360) % 360;
    const turned = norm > 0.5 && norm < 359.5;
    if (side !== facingRef.current || turned !== turnedRef.current) {
      facingRef.current = side;
      turnedRef.current = turned;
      setFacing(side);
      onSpinChange?.({ facing: side, turned });
    }
  };

  const stopMotion = () => cancelAnimationFrame(raf.current);

  const animateTo = (target: number, ms = 700) => {
    stopMotion();
    if (reducedMotion()) {
      applyAngle(target);
      return;
    }
    const from = angle.current;
    const start = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / ms);
      const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      applyAngle(from + (target - from) * eased);
      if (t < 1) raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
  };

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  // Поки сторінка прокручується, контент їде під нерухомим курсором: браузер сам шле pointermove/
  // pointerenter. Без цього конверт на ходу нахилявся й відкривався, а марки «повзали».
  useEffect(() => {
    const onScroll = (event: Event) => {
      lastScroll.current = event.timeStamp;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrolling = (event: { timeStamp: number }) => event.timeStamp - lastScroll.current < 250;

  /* ---------- Координати під курсором ---------- */
  const locate: EnvelopeHandle["locate"] = (clientX, clientY) => {
    const cos = Math.cos((angle.current * Math.PI) / 180);
    if (Math.abs(cos) < 0.3) return null; // конверт на ребрі: куди клеїти, незрозуміло
    const face: EnvelopeFace = cos > 0 ? "front" : "back";
    const el = face === "front" ? frontRef.current : backRef.current;
    if (!el) return null;
    const points = Array.from(el.querySelectorAll(":scope > .envelope-probe")).map((probe) => {
      const rect = probe.getBoundingClientRect();
      return [rect.left, rect.top];
    });
    if (points.length !== 4) return null;
    const uv = inverseQuad(points, clientX, clientY);
    if (!uv) return null;
    const [x, y] = uv;
    return { face, x, y, inside: x >= 0 && x <= 1 && y >= 0 && y <= 1 };
  };

  useImperativeHandle(apiRef, () => ({
    locate,
    facing: () => facingRef.current,
    flip: () => animateTo(Math.round(angle.current / 180) * 180 + 180),
    resetSpin: () => animateTo(Math.round(angle.current / 360) * 360),
  }));

  /* ---------- Нахил за курсором ---------- */
  const tilt = (event: PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || locked || event.pointerType === "touch" || gesture.current?.moved) return;
    if (scrolling(event)) return;
    const rect = el.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    el.style.setProperty("--tilt-x", `${(0.5 - y) * 2 * 0.8 * 10}deg`);
    el.style.setProperty("--tilt-y", `${(x - 0.5) * 2 * 10}deg`);
    el.style.setProperty("--glare-x", `${x * 100}%`);
    el.style.setProperty("--glare-y", `${y * 100}%`);
  };

  const resetTilt = () => {
    const el = ref.current;
    if (!el) return;
    ["--tilt-x", "--tilt-y", "--glare-x", "--glare-y"].forEach((name) =>
      el.style.removeProperty(name),
    );
  };

  useEffect(() => resetTilt, []);

  // Коли конверт блокують (лист відкрито або відправлено), скидаємо наведення й натискання.
  const [wasLocked, setWasLocked] = useState(locked);
  if (locked !== wasLocked) {
    setWasLocked(locked);
    if (locked) {
      setHovered(false);
      setPinned(false);
    }
  }

  useEffect(() => {
    if (locked) resetTilt();
  }, [locked]);

  /* ---------- Жести на конверті: обертання (перетягування) і торкання ---------- */
  const degPerPx = () => 180 / ((ref.current?.getBoundingClientRect().width ?? 400) * 0.8);

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0 || locked) return;
    stopMotion();
    gesture.current = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      angle: angle.current,
      moved: false,
      samples: [{ x: event.clientX, t: event.timeStamp }],
    };
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    tilt(event);
    if (placing) onHoverPoint?.(event.clientX, event.clientY);
    const g = gesture.current;
    if (!g || g.id !== event.pointerId) return;
    const dx = event.clientX - g.x;
    const dy = event.clientY - g.y;
    if (!g.moved) {
      if (Math.abs(dx) < SPIN_THRESHOLD || Math.abs(dx) < Math.abs(dy)) return;
      g.moved = true;
      ref.current?.setPointerCapture(event.pointerId);
      resetTilt();
    }
    applyAngle(g.angle + dx * degPerPx());
    g.samples.push({ x: event.clientX, t: event.timeStamp });
    if (g.samples.length > 6) g.samples.shift();
  };

  const endGesture = (event: PointerEvent<HTMLDivElement>, cancelled: boolean) => {
    const g = gesture.current;
    gesture.current = null;
    if (!g || g.id !== event.pointerId) return;
    if (g.moved) {
      suppressClick.current = true;
      setTimeout(() => {
        suppressClick.current = false;
      }, 0);
      const first = g.samples[0];
      const last = g.samples[g.samples.length - 1];
      const dt = Math.max(last.t - first.t, 1);
      const velocity = ((last.x - first.x) / dt) * degPerPx();
      // Інерція, потім м'яко «приземляється» на найближчу грань: конверт не зависає на ребрі.
      const projected = angle.current + velocity * 180;
      animateTo(Math.round(projected / 180) * 180, 650);
    } else if (!cancelled && placing) {
      onPlaceAt?.(event.clientX, event.clientY);
    }
  };

  const handleClickCapture = (event: MouseEvent<HTMLDivElement>) => {
    // Після обертання або торкання в режимі наклеювання клік не відкриває клапан чи лист.
    if (suppressClick.current || (placing && event.detail !== 0)) {
      event.stopPropagation();
      event.preventDefault();
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      setPinned(false);
      setHovered(false);
    }
  };

  /* ---------- Клавіатура на марках ---------- */
  const faceStamps = (face: EnvelopeFace) => stamps.filter((stamp) => stamp.face === face);

  const stampNeighbor = (stamp: EnvelopeStamp, step: number) => {
    const list = faceStamps(stamp.face);
    const index = list.findIndex((item) => item.uid === stamp.uid);
    return list[(index + step + list.length) % list.length];
  };

  const focusStamp = (uid: number) => {
    setRoving(uid);
    requestAnimationFrame(() => {
      ref.current?.querySelector<HTMLElement>(`[data-uid="${uid}"]`)?.focus();
    });
  };

  const handleStampKey = (event: KeyboardEvent<HTMLButtonElement>, stamp: EnvelopeStamp) => {
    if (grabbed === stamp.uid) {
      const step = event.shiftKey ? NUDGE_BIG : NUDGE;
      const moves: Record<string, [number, number]> = {
        ArrowLeft: [-step, 0],
        ArrowRight: [step, 0],
        ArrowUp: [0, -step],
        ArrowDown: [0, step],
      };
      if (moves[event.key]) {
        event.preventDefault();
        const [mx, my] = moves[event.key];
        // На зворотній грані вісь X дзеркальна: стрілка рухає марку в той бік, куди вказує.
        const nx = clamp(stamp.x + mx * (stamp.face === "back" ? -1 : 1));
        const ny = clamp(stamp.y + my);
        onStampNudge?.(stamp.uid, nx, ny);
        setAnnouncement(fill(announce.position, { x: Math.round(nx * 100), y: Math.round(ny * 100) }));
      } else if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        refocus.current = stamp.uid;
        setGrabbed(null);
        onStampMove?.(stamp.uid, stamp.face, stamp.x, stamp.y);
        setAnnouncement(announce.glued);
      } else if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        const origin = grabOrigin.current;
        if (origin) onStampNudge?.(stamp.uid, origin.x, origin.y);
        setGrabbed(null);
        setAnnouncement(announce.moveCancelled);
      }
      return;
    }
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      grabOrigin.current = { x: stamp.x, y: stamp.y };
      setGrabbed(stamp.uid);
      setAnnouncement(announce.lifted);
    } else if (event.key === "Delete" || event.key === "Backspace") {
      event.preventDefault();
      const el = event.currentTarget;
      const next = faceStamps(stamp.face).filter((item) => item.uid !== stamp.uid).pop();
      const home = getStampHome?.(stamp.stampId);
      const img = el.querySelector("img");
      if (home && img && !reducedMotion()) {
        const rect = el.getBoundingClientRect();
        const ghost = createGhost(
          img,
          { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 },
          stamp.rotation * (stamp.face === "back" ? -1 : 1),
        );
        void ghost.flyTo(home, 650);
      }
      onStampPeel?.(stamp.uid);
      setAnnouncement(fill(announce.removedNamed, { name: stamp.title }));
      if (next) focusStamp(next.uid);
      else ref.current?.querySelector<HTMLElement>(".envelope-toggle")?.focus();
    } else if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      focusStamp(stampNeighbor(stamp, 1).uid);
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      focusStamp(stampNeighbor(stamp, -1).uid);
    }
  };

  /* ---------- Розмітка ---------- */
  const Card = onLetterClick ? "button" : "span";
  const cardProps = onLetterClick
    ? {
        type: "button" as const,
        ref: cardRef as React.Ref<HTMLButtonElement>,
        "aria-haspopup": "dialog" as const,
        inert: !open,
        onClick: (event: React.MouseEvent<HTMLButtonElement>) =>
          onLetterClick(event.currentTarget),
      }
    : {};

  const renderLayer = (face: EnvelopeFace) => {
    const list = faceStamps(face);
    const tabbableUid =
      roving !== null && list.some((item) => item.uid === roving)
        ? roving
        : list[list.length - 1]?.uid;
    return (
      <span
        className="envelope-stamps"
        role="group"
        aria-label={face === "front" ? stampTexts.groupFront : stampTexts.groupBack}
      >
        {list.map((stamp) => (
          <PlacedStamp
            key={`${stamp.uid}-${stamp.v}`}
            stamp={stamp}
            ctx={{
              placing,
              tabbable: stamp.uid === tabbableUid,
              grabbed: grabbed === stamp.uid,
              consumeRefocus: (uid) => {
                if (refocus.current !== uid) return false;
                refocus.current = null;
                return true;
              },
              locate,
              getHome: getStampHome,
              onImpact: onStampImpact,
              onMove: onStampMove,
              onPeel: (uid) => {
                onStampPeel?.(uid);
                setGrabbed(null);
              },
              onPlaceAt,
              setSlot,
              onKey: handleStampKey,
              onFocus: setRoving,
            }}
          />
        ))}
        {marker && placing && facing === face ? (
          <span
            className="envelope-stamp-marker"
            aria-hidden="true"
            style={{ left: `${marker.x * 100}%`, top: `${marker.y * 100}%` }}
          />
        ) : null}
      </span>
    );
  };

  const probes = PROBES.map((position) => (
    <span
      key={position.left + position.top}
      className="envelope-probe"
      style={position}
      aria-hidden="true"
    />
  ));

  const slotState = stampSlot || slot;

  return (
    <div
      ref={ref}
      data-open={open}
      data-letter={letterHidden ? "open" : "closed"}
      data-locked={locked}
      data-sealed={sealed}
      data-placing={placing || undefined}
      data-facing={facing}
      data-stamp-slot={slotState || undefined}
      onKeyDown={handleKeyDown}
      onPointerEnter={(event) =>
        event.pointerType === "mouse" && !locked && !scrolling(event) && setHovered(true)
      }
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={(event) => endGesture(event, false)}
      onPointerCancel={(event) => endGesture(event, true)}
      onClickCapture={handleClickCapture}
      onPointerLeave={() => {
        setHovered(false);
        resetTilt();
      }}
      className={`envelope aspect-envelope w-full max-w-envelope ${className}`.trim()}
    >
      <span className="envelope-tilt">
        <span className="envelope-shadow" aria-hidden="true" />
        <span ref={spinRef} className="envelope-spin">
          <span ref={frontRef} id={bodyId} className="envelope-body" inert={facing === "back"}>
            {probes}
            <button
              type="button"
              aria-expanded={open}
              aria-controls={bodyId}
              aria-label={open ? closeLabel : openLabel}
              aria-describedby={onLetterClick ? undefined : messageId}
              disabled={locked}
              onClick={() => {
                if (!open) onPressOpen?.();
                setPinned(!open);
              }}
              className="envelope-toggle rounded-card focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
            />
            <span className="envelope-layer envelope-back envelope-pearl" aria-hidden="true" />
            <Card
              className={`envelope-card ${onLetterClick ? "envelope-card-button" : ""}`.trim()}
              {...cardProps}
            >
              <span id={messageId} className="font-heading text-h3 text-ink lg:text-h3-lg">
                {message}
              </span>
              {onLetterClick && action ? (
                <span className="text-button text-accent-text">
                  {action} <span aria-hidden="true">↗</span>
                </span>
              ) : null}
            </Card>
            <span className="envelope-layer envelope-front" aria-hidden="true" />
            <span
              className="envelope-layer envelope-front-tint envelope-pearl"
              aria-hidden="true"
            />
            <span className="envelope-layer envelope-front-edge" aria-hidden="true" />
            <span className="envelope-sheen" aria-hidden="true" />
            <span className="envelope-flap" aria-hidden="true">
              <span className="envelope-flap-face envelope-flap-outer envelope-pearl" />
              <span className="envelope-flap-face envelope-flap-inner" />
              <span className="envelope-seal">
                <svg
                  className="envelope-seal-check"
                  viewBox="0 0 24 24"
                  fill="none"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M6 12.5l4 4 8-9" pathLength="1" />
                </svg>
              </span>
            </span>
            <span className="envelope-glare" aria-hidden="true" />
            <span className="envelope-face-slot" aria-hidden="true" />
            {renderLayer("front")}
          </span>
          <span ref={backRef} className="envelope-back-face envelope-pearl" inert={facing === "front"}>
            {probes}
            <span className="envelope-face-slot" aria-hidden="true" />
            {renderLayer("back")}
          </span>
        </span>
      </span>
      <span role="status" className="sr-only">
        {announcement}
      </span>
    </div>
  );
}
