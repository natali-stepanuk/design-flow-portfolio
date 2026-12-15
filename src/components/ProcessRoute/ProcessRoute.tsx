"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { FloatingShapes } from "../FloatingShapes/FloatingShapes";
import type { FloatingShape } from "../FloatingShapes/FloatingShapes";
import "./ProcessRoute.css";

/*
  Маршрут польоту (docs/design-system.md, 6.4): шість етапів уздовж однієї пунктирної траєкторії; паперовий літачок
  летить по ній залежно від прокручування (вниз уперед, угору назад, при зупинці завмирає), маркер підсвічується,
  коли літачок його досягає. Без бібліотек: getPointAtLength і requestAnimationFrame.
  Траєкторія повторює характер наданого прикладу: одна крива з великими округлими петлями, що перетинають себе.
*/

export interface ProcessRouteStep {
  title: string;
  text: string;
}

interface Pt {
  x: number;
  y: number;
}
type Dir = 1 | -1;
type Vert = 1 | -1;

/*
  Швидкодія (2026-12-15): getPointAtLength у Chromium коштує ≈0,7 мс на кривій цього маршруту (довжини сегментів
  перераховуються щоразу), а розкладка форм і пошук зупинок викликають його тисячі разів (4490 викликів ≈ 2,8 с
  на 412 px при монтуванні). Тому результати для однакових (шлях, довжина) кешуються: ті самі числа, траєкторія й
  розкладка не змінюються. Кешуються лише дискретні кроки (форми й зупинки), не безперервний політ.
*/
const pointCache = new WeakMap<SVGPathElement, { d: string; points: Map<number, DOMPoint> }>();
function pointAt(path: SVGPathElement, s: number): DOMPoint {
  const d = path.getAttribute("d") ?? "";
  let entry = pointCache.get(path);
  if (!entry || entry.d !== d) {
    entry = { d, points: new Map() };
    pointCache.set(path, entry);
  }
  let p = entry.points.get(s);
  if (!p) {
    p = path.getPointAtLength(s);
    entry.points.set(s, p);
  }
  return p;
}

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));
const tau = Math.PI * 2;
const wrapAngle = (a: number) => ((((a + Math.PI) % tau) + tau) % tau) - Math.PI;

/* ---------- Геометрія ---------- */

/** Плавна крива через точки: Catmull-Rom → кубічні криві Безьє. */
function smoothPath(pts: Pt[]): string {
  if (pts.length < 2) return "";
  let d = `M${pts[0].x.toFixed(1)},${pts[0].y.toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(pts.length - 1, i + 2)];
    const c1 = { x: p1.x + (p2.x - p0.x) / 6, y: p1.y + (p2.y - p0.y) / 6 };
    const c2 = { x: p2.x - (p3.x - p1.x) / 6, y: p2.y - (p3.y - p1.y) / 6 };
    d += ` C${c1.x.toFixed(1)},${c1.y.toFixed(1)} ${c2.x.toFixed(1)},${c2.y.toFixed(1)} ${p2.x.toFixed(1)},${p2.y.toFixed(1)}`;
  }
  return d;
}

/**
 * Повітряна петля (подовжена трохоїда) для планшета й мобільного: вхід і вихід на лінії руху, між ними петля.
 * `ang` — напрямок руху в градусах, `a` — крок уздовж руху, `R` — розмах (R > a дає петлю), `side` — бік петлі.
 */
function loopPts(x: number, y: number, ang: number, a: number, R: number, side: 1 | -1, n = 32): Pt[] {
  const phi = (ang * Math.PI) / 180;
  const hx = Math.cos(phi);
  const hy = Math.sin(phi);
  const out: Pt[] = [];
  for (let i = 0; i <= n; i++) {
    const th = -Math.PI + (2 * Math.PI * i) / n;
    const u = a * th - R * Math.sin(th) + a * Math.PI;
    const w = side * R * (1 + Math.cos(th));
    out.push({ x: x + hx * u - hy * w, y: y + hy * u + hx * w });
  }
  return out;
}

type Seg = [Pt, Pt, Pt, Pt];

/**
 * Траєкторія десктопа: вузли Безьє наданого прикладу в системі 340 × 280 (початок, далі трійки
 * «контрольна, контрольна, кінець»); під панель масштабуються з полями.
 */
const REF_ROUTE: number[] = [
  30, 28, 125, -5, 175, 125, 104, 101, 35, 77, 148, -15, 240, 45, 335, 105, 287, 166, 218, 138, 145, 108, 232, 62, 268, 132,
  310, 217, 120, 252, 105, 179, 87, 105, 8, 187, 45, 231, 92, 286, 218, 232, 305, 254,
];
function routeSegs(W: number, H: number): Seg[] {
  const m = 44;
  const f = (i: number): Pt => ({ x: m + (REF_ROUTE[i] / 340) * (W - 2 * m), y: m + (REF_ROUTE[i + 1] / 280) * (H - 2 * m) });
  const segs: Seg[] = [];
  for (let i = 0; i + 7 < REF_ROUTE.length; i += 6) segs.push([f(i), f(i + 2), f(i + 4), f(i + 6)]);
  return segs;
}
interface Sample extends Pt {
  s: number;
}
function sampleSegs(segs: Seg[], per = 12): Sample[] {
  const out: Sample[] = [{ ...segs[0][0], s: 0 }];
  let s = 0;
  segs.forEach(([p1, c1, c2, p2]) => {
    let prev = p1;
    for (let k = 1; k <= per; k++) {
      const t = k / per;
      const m = 1 - t;
      const q = {
        x: m * m * m * p1.x + 3 * m * m * t * c1.x + 3 * m * t * t * c2.x + t * t * t * p2.x,
        y: m * m * m * p1.y + 3 * m * m * t * c1.y + 3 * m * t * t * c2.y + t * t * t * p2.y,
      };
      s += Math.hypot(q.x - prev.x, q.y - prev.y);
      out.push({ ...q, s });
      prev = q;
    }
  });
  return out;
}

interface AbsItem {
  x: number;
  y: number;
  dir: Dir;
  v: Vert;
}

/** Відступ маркера від краю панелі: радіус 32 + світіння, щоб маркер (зокрема перший) не обрізався. */
const EDGE = 64;

/**
 * Органічна розстановка етапів: маркер на траєкторії, плашка в тому кутку, де поруч немає лінії,
 * інших плашок і краю панелі. Етапи йдуть зверху вниз (кожен нижче попереднього), висоти плашок реальні (виміряні).
 * Якщо місця не знайшлося, повертає null: тоді панель стає вищою (петлі лишаються).
 */
function placeStages(samples: Sample[], W: number, H: number, pw: number, hs: number[]): AbsItem[] | null {
  /* Спершу плашки не торкаються лінії (відступ pad) і йдуть зверху вниз; далі послаблення: порядок читання лише загалом,
     потім плашка може перекрити невелику частину пунктиру (скло напівпрозоре). Накладань плашок одна на одну немає ніколи. */
  const passes: number[][] = [
    [14, 160, 70, 90, 0], [10, 120, 200, 70, 0], [8, 90, 500, 55, 0], [6, 160, 70, -1e6, 0], [6, 90, 500, -1e6, 0],
    [6, 90, 500, -150, 6], [6, 90, 500, -600, 14], [6, 70, 800, -1e6, 30], [4, 60, 800, -1e6, 80], [4, 60, 800, -1e6, 8, 1], [4, 60, 800, -1e6, 14, 1], [4, 60, 1000, -1e6, 24, 1], [4, 40, 1000, -1e6, 1e9, 1],
  ];
  for (const [pad, gap, top, ystep, cross, free] of passes) {
    const found = placeWith(samples, W, H, pw, hs, pad, gap, top, ystep, cross, free === 1);
    if (found) return found;
  }
  return null;
}

function placeWith(samples: Sample[], W: number, H: number, pw: number, hs: number[], pad: number, gap: number, top: number, ystep: number, cross: number, free = false): AbsItem[] | null {
  type R = { l: number; t: number; r: number; b: number };
  const L = samples[samples.length - 1].s;
  const fr = [0.07, 0.24, 0.4, 0.57, 0.74, 0.92];
  const quads: [Dir, Vert][] = [[1, 1], [-1, 1], [1, -1], [-1, -1]];
  const inside = (x: number, y: number, r: R, p: number) => x > r.l - p && x < r.r + p && y > r.t - p && y < r.b + p;

  /* Кандидати: точки траєкторії не біля краю й не поруч з іншою частиною лінії */
  const base: Sample[] = [];
  for (let idx = 0; idx < samples.length; idx += 1) {
    const m = samples[idx];
    if (m.s < L * 0.02 || m.s > L * 0.98 || m.x < EDGE || m.x > W - EDGE || m.y < EDGE || m.y > H - EDGE) continue;
    if (!free && samples.some((q) => Math.abs(q.s - m.s) > 260 && Math.hypot(q.x - m.x, q.y - m.y) < Math.max(pad, 8) + 36)) continue;
    base.push(m);
  }
  /* Вільні кутки для плашки висотою h у точці m (кеш за точкою й висотою) */
  const cache = new Map<string, { dir: Dir; v: Vert; rect: R }[]>();
  const optsFor = (m: Sample, h: number) => {
    const key = `${m.s}|${h}`;
    const hit = cache.get(key);
    if (hit) return hit;
    const opts: { dir: Dir; v: Vert; rect: R }[] = [];
    for (const [dir, v] of quads) {
      const rect = {
        l: dir === 1 ? m.x : m.x - pw,
        r: dir === 1 ? m.x + pw : m.x,
        t: v === 1 ? m.y : m.y - h,
        b: v === 1 ? m.y + h : m.y,
      };
      if (rect.l < 10 || rect.r > W - 10 || rect.t < 10 || rect.b > H - 10) continue;
      let hits = 0;
      for (const q of samples) if (Math.hypot(q.x - m.x, q.y - m.y) > 38 && inside(q.x, q.y, rect, pad)) hits++;
      if (hits > cross) continue;
      opts.push({ dir, v, rect });
    }
    cache.set(key, opts);
    return opts;
  };

  /* Перебір із поверненням: етапи йдуть уздовж лінії й вниз, плашки не перекриваються */
  const items: AbsItem[] = [];
  const rects: R[] = [];
  const dfs = (i: number, lastS: number, lastY: number): boolean => {
    if (i === fr.length) return true;
    const target = fr[i] * L;
    const list = base.filter((m) => m.s >= lastS + gap && m.y >= lastY + ystep && optsFor(m, hs[i]).length > 0).sort((a, b) => Math.abs(a.s - target) - Math.abs(b.s - target)).slice(0, top);
    for (const m of list) {
      const opts = optsFor(m, hs[i]);
      for (let k = 0; k < opts.length; k++) {
        const o = opts[(k + i) % opts.length];
        if (rects.some((q) => o.rect.l < q.r + pad && o.rect.r > q.l - pad && o.rect.t < q.b + pad && o.rect.b > q.t - pad)) continue;
        if (items.some((q) => inside(q.x, q.y, o.rect, 40)) || rects.some((q) => inside(m.x, m.y, q, 40))) continue;
        items.push({ x: m.x, y: m.y, dir: o.dir, v: o.v });
        rects.push(o.rect);
        if (dfs(i + 1, m.s, m.y)) return true;
        items.pop();
        rects.pop();
      }
    }
    return false;
  };
  return dfs(0, -1e9, -1e9) ? items : null;
}

/** Розкладка десктопа: положення маркерів і траєкторія в координатах контейнера (null, якщо етапи не вмістилися). */
function buildAbs(W: number, H: number, pw: number, hs: number[]): { items: AbsItem[]; d: string } | null {
  const segs = routeSegs(W, H);
  const items = placeStages(sampleSegs(segs), W, H, pw, hs);
  if (!items) return null;
  const d = segs
    .map((g, i) => (i ? "" : `M${g[0].x.toFixed(1)},${g[0].y.toFixed(1)}`) + ` C${g[1].x.toFixed(1)},${g[1].y.toFixed(1)} ${g[2].x.toFixed(1)},${g[2].y.toFixed(1)} ${g[3].x.toFixed(1)},${g[3].y.toFixed(1)}`)
    .join("");
  return { items, d };
}

/** Розкладка планшета й мобільного: вертикальна траєкторія по виміряних плашках, петлі в проміжках між ними. */
function buildFlow(route: HTMLElement, A: number, alternate: boolean): string {
  const box = route.getBoundingClientRect();
  const rows = Array.from(route.querySelectorAll<HTMLElement>("[data-step]")).map((li) => {
    const m = li.querySelector<HTMLElement>("[data-marker]")!.getBoundingClientRect();
    const p = li.querySelector<HTMLElement>("[data-plate]")!.getBoundingClientRect();
    return {
      mx: m.left + m.width / 2 - box.left,
      my: m.top + m.height / 2 - box.top,
      pb: p.bottom - box.top,
      s: Number(li.getAttribute("data-side")) as Dir, // сторона, де лежить плашка
    };
  });
  const pts: Pt[] = [];
  rows.forEach((r, i) => {
    const b = -r.s;
    if (i === 0) pts.push({ x: r.mx + r.s * A * 0.35, y: r.my - 48 });
    pts.push({ x: r.mx, y: r.my });
    pts.push({ x: r.mx + b * A, y: (r.my + r.pb) / 2 });
    if (i < rows.length - 1) {
      const room = rows[i + 1].my - 32 - r.pb;
      const a = clamp((room - 30) / 7, 8, 17) * (i % 2 ? 0.8 : 1);
      pts.push(...loopPts(r.mx + b * A * 0.15, r.pb + 8, 90, a, a * 3, alternate && i % 2 ? 1 : -1));
    } else {
      pts.push({ x: r.mx + b * A * 0.15, y: r.pb + 10 });
      pts.push({ x: r.mx + r.s * A * 0.3, y: r.pb + 50 });
    }
  });
  return smoothPath(pts);
}

/* ---------- Геометричні фігури на тлі: вільні ділянки між лінією й плашками ---------- */

interface Spot {
  x: number;
  y: number;
  r: number;
  base: number;
  shape: FloatingShape;
}

/** Розмір форм FloatingShapes (px): від 768 більші, нижче менші. */
const SHAPE_PX = { sm: [48, 64], md: [80, 112], lg: [112, 160] } as const;
/** Форми збільшено в 1,5 раза (CSS `scale` обгортки) і зроблено прозорішими (`soft` 50 % × 0,8 ≈ 40 %). */
const SHAPE_SCALE = 1.5;
const SHAPE_ORDER = ["lg", "md", "sm"] as const;
/* Трикутник завжди в лівій половині панелі (вказівка авторки), тому йому місце підбирається першим */
const SHAPES: { kind: FloatingShape["kind"]; tone: FloatingShape["tone"]; size: "sm" | "md" | "lg"; float: 1 | 2 | 3 | 4; left?: boolean }[] = [
  { kind: "triangle", tone: "powder", size: "md", float: 2, left: true },
  { kind: "circle", tone: "rose", size: "lg", float: 1 },
  { kind: "square", tone: "milk", size: "md", float: 3 },
];

/**
 * Три форми в найвільніших місцях панелі: подалі від лінії, плашок, маркерів і одна від одної.
 * Якщо для форми не знайшлося місця, пробуємо менший розмір, потім пропускаємо.
 */
function pickSpots(path: SVGPathElement, route: HTMLElement, wide: boolean, gloss: boolean): Spot[] {
  const box = route.getBoundingClientRect();
  const W = route.offsetWidth;
  const H = route.offsetHeight;
  const L = path.getTotalLength();
  const px: number[] = [];
  const py: number[] = [];
  for (let s = 0; s <= L; s += 10) {
    const p = pointAt(path, s);
    px.push(p.x);
    py.push(p.y);
  }
  const n = px.length;
  const rects = Array.from(route.querySelectorAll<HTMLElement>("[data-plate]")).map((e) => {
    const r = e.getBoundingClientRect();
    return { l: r.left - box.left, t: r.top - box.top, r: r.right - box.left, b: r.bottom - box.top };
  });
  const marks = Array.from(route.querySelectorAll<HTMLElement>("[data-marker]")).map((e) => {
    const r = e.getBoundingClientRect();
    return { x: r.left + r.width / 2 - box.left, y: r.top + r.height / 2 - box.top };
  });
  const out: Spot[] = [];
  for (const spec of SHAPES) {
    const from = SHAPE_ORDER.indexOf(spec.size);
    for (const size of SHAPE_ORDER.slice(from)) {
      const base = SHAPE_PX[size][wide ? 1 : 0] / 2;
      const r = base * SHAPE_SCALE;
      let best: { x: number; y: number; c: number } | null = null;
      for (let x = r + 20; x <= (spec.left ? W * (wide ? 0.5 : 0.62) - r : W - r - 20); x += 20) {
        for (let y = r + 20; y <= H - r - 20; y += 20) {
          /* Кандидат виграє лише коли найменша відстань мінус r більша за t. Дешеві перевірки (плашки,
             маркери, готові форми) першими: клітинки, що вже не пройдуть, відсіюються без обходу лінії. */
          const t = best ? Math.max(14, best.c) : 14;
          let c = Infinity;
          for (const q of rects) {
            const dx = Math.max(q.l - x, 0, x - q.r);
            const dy = Math.max(q.t - y, 0, y - q.b);
            c = Math.min(c, Math.hypot(dx, dy) - 8);
          }
          for (const m of marks) c = Math.min(c, Math.hypot(m.x - x, m.y - y) - 44);
          for (const o of out) c = Math.min(c, Math.hypot(o.x - x, o.y - y) - o.r - 24);
          if (c - r <= t) continue;
          /* Відстань до лінії: спершу квадрати з відсіюванням, точний hypot лише для найближчих точок
             (результат ідентичний повному обходу з Math.hypot). */
          const lim = t + r + 12;
          const lim2 = (lim - 1e-6) * (lim - 1e-6);
          let m2 = Infinity;
          let dead = false;
          for (let i = 0; i < n; i++) {
            const dx = px[i] - x;
            const dy = py[i] - y;
            const d2 = dx * dx + dy * dy;
            if (d2 < m2) {
              m2 = d2;
              if (m2 < lim2) {
                dead = true;
                break;
              }
            }
          }
          if (dead) continue;
          const tol = m2 * (1 + 1e-9) + 1e-9;
          for (let i = 0; i < n; i++) {
            const dx = px[i] - x;
            const dy = py[i] - y;
            if (dx * dx + dy * dy <= tol) c = Math.min(c, Math.hypot(dx, dy) - 12);
          }
          c -= r;
          if (c > 14 && (!best || c > best.c)) best = { x, y, c };
        }
      }
      if (best) {
        out.push({ x: best.x, y: best.y, r, base, shape: { kind: spec.kind, tone: spec.tone, size, opacity: "soft", float: spec.float, mobile: true, gloss, className: "inset-0" } });
        break;
      }
    }
  }
  return out;
}

/* ---------- Літачок ---------- */

/** Паперовий літачок Warm Pearl Glass: м'яка тінь-зсув, перламутрові грані milk → champagne → powder, акцент terracotta, кромка clay. Ніс праворуч. */
function Plane() {
  const edge = { stroke: "var(--color-brand-clay)", strokeWidth: 1.3, strokeLinejoin: "round" as const };
  return (
    <svg width="72" height="72" viewBox="0 0 40 40" x="-36" y="-36" overflow="visible" aria-hidden="true">
      <defs>
        <linearGradient id="fl-plane-up" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" style={{ stopColor: "var(--color-brand-milk)" }} />
          <stop offset="100%" style={{ stopColor: "var(--color-brand-champagne)" }} />
        </linearGradient>
        <linearGradient id="fl-plane-low" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" style={{ stopColor: "var(--color-brand-champagne)" }} />
          <stop offset="100%" style={{ stopColor: "var(--color-brand-powder)" }} />
        </linearGradient>
      </defs>
      <path d="M4 9 L36 20 L4 31 Z" transform="translate(1.5 3.5)" style={{ fill: "var(--color-brand-clay)", opacity: 0.22 }} />
      <path d="M4 31 L36 20 L14 20 Z" fill="url(#fl-plane-low)" style={edge} />
      <path d="M14 20 L10.5 30 L4 31 Z" style={{ fill: "var(--color-brand-terracotta)", ...edge }} />
      <path d="M4 9 L36 20 L14 20 Z" fill="url(#fl-plane-up)" style={edge} />
      <path d="M6.5 10.4 L31 19" fill="none" strokeLinecap="round" strokeWidth={0.9} style={{ stroke: "var(--color-brand-milk)" }} />
    </svg>
  );
}

/* ---------- Маркер: напівпрозоре перламутрове скло, активний стан світиться й переливається ---------- */

function FlightMarker({ n }: { n: string }) {
  return (
    <span data-marker className="fl-marker relative grid size-16 place-items-center rounded-full">
      <span aria-hidden="true" className="fl-halo pointer-events-none absolute -inset-3 -z-10 rounded-full bg-brand-powder blur-lg" />
      <span aria-hidden="true" className="fl-glow pointer-events-none absolute -inset-3 -z-10 rounded-full bg-brand-terracotta blur-lg" />
      <span aria-hidden="true" className="absolute inset-0 overflow-hidden rounded-full border border-glass-edge bg-glass-fill shadow-glass-card">
        <span className="absolute inset-0 bg-pearl-light opacity-60" />
        <span className="fl-sheen absolute inset-0">
          <span className="pearl-sheen-layer pearl-sheen-a" />
          <span className="pearl-sheen-layer pearl-sheen-b" />
        </span>
        <span className="absolute inset-x-1.5 top-0 h-1/2 rounded-t-full bg-glass-gloss" />
      </span>
      <span aria-hidden="true" className="fl-ring pointer-events-none absolute inset-0 rounded-full border-2 border-brand-terracotta" />
      <span aria-hidden="true" className="relative font-heading text-h3 font-semibold text-brand-chocolate lg:text-h3-lg">
        {n}
      </span>
    </span>
  );
}

/* ---------- Маршрут ---------- */

type Kind = "xl" | "lg" | "md" | "sm";
const kindOf = (w: number): Kind => (w >= 1200 ? "xl" : w >= 900 ? "lg" : w >= 640 ? "md" : "sm");
const PLATE_W: Record<Kind, number> = { xl: 300, lg: 240, md: 0, sm: 0 };

export interface ProcessRouteProps {
  /** Етапи маршруту (шість), у порядку польоту. */
  steps: ProcessRouteStep[];
}

export function ProcessRoute({ steps }: ProcessRouteProps) {
  const routeRef = useRef<HTMLOListElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const planeRef = useRef<SVGGElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [flowD, setFlowD] = useState("");
  const [spots, setSpots] = useState<Spot[]>([]);
  const [heights, setHeights] = useState<number[]>([]);

  /* SSR: сервер не знає ширини, тому до вимірювання (size.w === 0) розкладки й траєкторії немає, панель прихована
     й має зарезервовану висоту (ProcessRoute.css); тексти в розмітці є завжди. */
  const mounted = size.w > 0;
  const kind = kindOf(size.w);
  const abs = kind === "xl" || kind === "lg";
  const pw = PLATE_W[kind];
  const ready = mounted && abs && heights.length === steps.length;
  const geo = useMemo(() => (ready ? buildAbs(size.w, size.h, pw, heights) : null), [ready, size.w, size.h, pw, heights]);
  const d = abs ? (geo ? geo.d : "") : flowD;

  /* Розмір контейнера (він же полотно траєкторії) */
  useLayoutEffect(() => {
    const route = routeRef.current;
    if (!route) return;
    const measure = () => setSize({ w: route.offsetWidth, h: route.offsetHeight });
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(route);
    return () => ro.disconnect();
  }, []);

  /* Реальні висоти плашок (залежать від ширини плашки й шрифту): за ними розставляються етапи без накладань */
  useLayoutEffect(() => {
    const route = routeRef.current;
    if (!route || !abs) return;
    const measure = () => {
      const hs = Array.from(route.querySelectorAll<HTMLElement>("[data-plate]")).map((e) => Math.ceil(e.offsetHeight));
      setHeights((prev) => (prev.length === hs.length && prev.every((h, i) => h === hs[i]) ? prev : hs));
    };
    measure();
    let live = true;
    document.fonts?.ready.then(() => live && measure());
    return () => {
      live = false;
    };
  }, [abs, pw, mounted]);

  /* Траєкторія для планшета й мобільного міряється по готовій розмітці */
  useLayoutEffect(() => {
    const route = routeRef.current;
    if (!route || abs || !size.w) return;
    setFlowD(buildFlow(route, kind === "md" ? 44 : 16, kind === "md"));
  }, [abs, kind, size.w, size.h]);

  /* Фігури на тлі: у найвільніших місцях відносно готової траєкторії й плашок */
  useLayoutEffect(() => {
    const route = routeRef.current;
    const path = pathRef.current;
    if (!route || !path || !d) return;
    setSpots(pickSpots(path, route, window.matchMedia("(min-width: 768px)").matches, abs));
  }, [d, size.w, size.h, abs]);

  /* Польот: положення залежить лише від прокручування, без автоматичного руху */
  useEffect(() => {
    const route = routeRef.current;
    const path = pathRef.current;
    const plane = planeRef.current;
    if (!route || !path || !plane || !d) return;
    const markers = Array.from(route.querySelectorAll<HTMLElement>("[data-marker]"));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const L = path.getTotalLength();

    /* Довжина шляху до кожного маркера: найближча точка кривої */
    const mBox = route.getBoundingClientRect();
    const stops = markers.map((m) => {
      const b = m.getBoundingClientRect();
      const cx = b.left + b.width / 2 - mBox.left;
      const cy = b.top + b.height / 2 - mBox.top;
      let best = 0;
      let bestD = Infinity;
      for (let s = 0; s <= L; ) {
        const p = pointAt(path, s);
        const dist = (p.x - cx) ** 2 + (p.y - cy) ** 2;
        if (dist < bestD) {
          bestD = dist;
          best = s;
        }
        /* Крок 4 зміщує точку не більше ніж на ≈4,5 px, тож точки, що не можуть бути ближчими за найкращу,
           пропускаються без обчислення: результат той самий, викликів у рази менше. */
        const gap = Math.sqrt(dist) - Math.sqrt(bestD);
        s += 4 * (gap > 0 ? Math.floor(gap / 4.5) + 1 : 1);
      }
      return best;
    });

    const place = (s: number, angle: number) => {
      const p = path.getPointAtLength(s);
      plane.setAttribute("transform", `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${((angle * 180) / Math.PI).toFixed(1)})`);
    };
    /* Напрям кривої по ширшому відрізку (±12 px): кут не тремтить на петлях */
    const tangent = (s: number) => {
      const a = path.getPointAtLength(clamp(s - 12, 0, L));
      const b = path.getPointAtLength(clamp(s + 12, 0, L));
      return Math.atan2(b.y - a.y, b.x - a.x);
    };

    if (reduced) {
      /* Статичний маршрут: усі етапи підсвічені, літачок стоїть у кінці шляху */
      place(L, tangent(L));
      markers.forEach((m) => m.classList.add("is-lit"));
      route.removeAttribute("data-ready");
      return;
    }

    const target = () => {
      const r = route.getBoundingClientRect();
      return clamp((window.innerHeight * 0.65 - r.top) / r.height, 0, 1) * L;
    };
    /*
      Плавна інтерполяція (2026-12-08): літачок не стрибає до цілі, а наздоганяє її як критично
      згасаюча пружина (прискорення ω²·різниця − 2ω·швидкість): рушає й гальмує м'яко, без перельоту.
      ω = 4,9 — наздоганяє прокручування приблизно за 0,9 с (сповільнено на 25 % від 6,5 за відгуком
      авторки 2026-12-08); швидкість обмежена, тож різкий ривок
      колеса не перетворюється на стрибок. Напрям (вперед/назад) змінюється лише за помітної швидкості,
      а кут повороту згладжується окремо, тому розворот при зміні напряму плавний.
    */
    const OMEGA = 4.9;
    const MAX_SPEED = 1050; /* px шляху за секунду (було 1400, −25 %) */
    const TURN_RATE = 6; /* згладжування кута, 1/с */
    let cur = target();
    let vel = 0;
    let dir: 1 | -1 = 1;
    let angle = tangent(cur);
    let raf = 0;
    let last = 0;

    const light = () => markers.forEach((m, i) => m.classList.toggle("is-lit", cur >= stops[i] - 2));

    const frame = (t: number) => {
      const dt = Math.min(1 / 30, Math.max(0, (t - last) / 1000));
      last = t;
      const diff = target() - cur;
      vel += (OMEGA * OMEGA * diff - 2 * OMEGA * vel) * dt;
      vel = clamp(vel, -MAX_SPEED, MAX_SPEED);
      cur += vel * dt;
      if (cur <= 0 || cur >= L) {
        cur = clamp(cur, 0, L);
        vel = 0;
      }
      if (Math.abs(vel) > 40) dir = vel > 0 ? 1 : -1;
      const want = tangent(cur) + (dir < 0 ? Math.PI : 0);
      const turn = wrapAngle(want - angle);
      angle += turn * (1 - Math.exp(-dt * TURN_RATE));
      place(cur, angle);
      light();
      const settled = Math.abs(target() - cur) < 0.3 && Math.abs(vel) < 2 && Math.abs(turn) < 0.003;
      raf = settled ? 0 : requestAnimationFrame(frame);
    };
    const wake = () => {
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };

    route.setAttribute("data-ready", "");
    place(cur, angle);
    light();
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake);
    return () => {
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", wake);
      if (raf) cancelAnimationFrame(raf);
      route.removeAttribute("data-ready");
    };
  }, [d]);

  return (
    <ol
      ref={routeRef}
      data-mode={abs ? "abs" : "flow"}
      data-kind={mounted ? kind : undefined}
      data-mounted={mounted ? "" : undefined}
      className="fl-route relative isolate m-0 list-none overflow-hidden rounded-card border border-glass-edge bg-pearl-light p-0 shadow-pearl-panel"
    >
      {/* Тепле світіння позаду (powder, champagne) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -right-24 top-1/4 size-96 rounded-full bg-brand-powder opacity-30 blur-3xl" />
        <div className="absolute -left-24 bottom-1/4 size-96 rounded-full bg-brand-champagne opacity-60 blur-3xl" />
      </div>

      {/* Скляні фігури FloatingShapes у вільних ділянках, під лінією й плашками; паріння незалежне від літачка */}
      {spots.map((s, i) => (
        <div key={i} aria-hidden="true" className={`pointer-events-none absolute ${abs ? "" : "opacity-80"}`} style={{ left: s.x - s.base, top: s.y - s.base, width: s.base * 2, height: s.base * 2, scale: SHAPE_SCALE }}>
          <FloatingShapes shapes={[s.shape]} />
        </div>
      ))}

      {/* Траєкторія: біла пунктирна лінія з делікатною теплою тінню (зсунута копія й м'яка підкладка clay) */}
      <svg aria-hidden="true" width={size.w} height={size.h} className="pointer-events-none absolute left-0 top-0 overflow-visible">
        <path d={d} fill="none" strokeLinecap="round" strokeWidth={10} style={{ stroke: "var(--color-brand-clay)", opacity: 0.1 }} />
        <path d={d} fill="none" strokeLinecap="round" strokeWidth={3} strokeDasharray="10 12" transform="translate(1.5 3)" style={{ stroke: "var(--color-brand-clay)", opacity: 0.45 }} />
        <path ref={pathRef} d={d} fill="none" strokeLinecap="round" strokeWidth={3} strokeDasharray="10 12" style={{ stroke: "var(--color-brand-milk)" }} />
      </svg>

      {steps.map((step, i) => {
        const item = geo?.items[i];
        const side: Dir = item ? item.dir : kind === "md" ? (i % 2 === 0 ? 1 : -1) : 1;
        const v: Vert = item ? item.v : 1;
        const style = item ? { left: item.x, top: item.y, width: 0 } : undefined;
        const wrap = abs ? "absolute" : kind === "md" ? "relative flex" : "relative";
        const outer = !abs && kind === "md" ? `w-1/2 ${side === 1 ? "ml-auto" : ""}` : !abs ? "ml-8" : "";
        const plateStyle = abs
          ? { width: pw, ...(side === 1 ? { left: 0 } : { right: 0 }), ...(v === 1 ? { top: 0 } : { bottom: 0 }) }
          : undefined;
        return (
          <li
            key={step.title}
            data-step
            data-side={side}
            style={style}
            className={`fl-item group ${wrap} ${abs ? (geo ? "" : "invisible") : "mb-12 first-of-type:mt-16 mx-4 md:mx-8"}`}
          >
            <div className={`${outer} ${abs ? "absolute" : "relative"}`} style={plateStyle}>
              <div
                data-plate
                className={`fl-plate relative rounded-card-lg border border-glass-edge bg-glass-fill px-6 shadow-glass-card ${v === 1 ? "pb-6 pt-8" : "pb-8 pt-6"}`}
              >
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-card-lg">
                  <div className="absolute inset-x-0 top-0 h-1/2 bg-glass-gloss" />
                  <div className="absolute -left-8 -top-8 size-32 rounded-full bg-brand-milk opacity-60 blur-3xl" />
                  <div className="absolute -bottom-10 -right-8 size-32 rounded-full bg-brand-terracotta opacity-15 blur-3xl" />
                </div>
                <span className={`absolute z-10 ${v === 1 ? "-top-8" : "-bottom-8"} ${side === 1 ? "-left-8" : "-right-8"}`}>
                  <FlightMarker n={String(i + 1).padStart(2, "0")} />
                </span>
                <div className="relative flex flex-col gap-2">
                  <h3 className="font-heading text-card-title font-medium text-ink">{step.title}</h3>
                  <p className="text-menu font-normal text-brand-chestnut">{step.text}</p>
                </div>
              </div>
            </div>
          </li>
        );
      })}

      <svg aria-hidden="true" width={size.w} height={size.h} className="pointer-events-none absolute left-0 top-0 z-20 overflow-visible">
        <g ref={planeRef} className="fl-plane">
          <Plane />
        </g>
      </svg>
    </ol>
  );
}
