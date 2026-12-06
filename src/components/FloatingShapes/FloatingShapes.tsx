import { useId } from "react";

export type FloatingShapeKind = "circle" | "square" | "triangle" | "arch";
export type FloatingShapeTone = "rose" | "terracotta" | "milk" | "powder";
export type FloatingShapeSize = "sm" | "md" | "lg";
export type FloatingShapeOpacity = "soft" | "medium" | "full";

export interface FloatingShape {
  /** Форма: круг, закруглений квадрат, трикутник із м'якими кутами, арка. */
  kind: FloatingShapeKind;
  /** Колір: `rose` (champagne → powder), `terracotta`, `milk`, `powder` (градієнти палітри Warm Pearl Glass). */
  tone?: FloatingShapeTone;
  /** Розмір: на вузькому екрані менший, від 768 більший. */
  size?: FloatingShapeSize;
  /** Прозорість усієї форми: `soft` 50 %, `medium` 75 %, `full` 100 %. */
  opacity?: FloatingShapeOpacity;
  /** Тип паріння 1–4: різні амплітуда, цикл і фаза. За замовчуванням за порядковим номером. */
  float?: 1 | 2 | 3 | 4;
  /** Положення та нахил класами Tailwind (`absolute` додається автоматично), наприклад `-right-6 top-8 -rotate-12`. */
  className?: string;
  /** Показувати й на екрані вужчому за 768 px. За замовчуванням форма там прихована. */
  mobile?: boolean;
  /** З якої ширини показувати: `md` (768, за замовчуванням) або `lg` (1024) — для країв секцій із вузьким текстом. */
  showFrom?: "md" | "lg";
  /** Об'ємний вигляд: верхній відблиск `glass-gloss` і повільний перламутровий перелив (`pearl-sheen-*`) усередині форми. За замовчуванням вимкнено. */
  gloss?: boolean;
}

export interface FloatingShapesProps {
  /** Форми секції: не більше 2–3 на велику секцію. */
  shapes: FloatingShape[];
  /** Додаткові класи контейнера. */
  className?: string;
}

const sizes: Record<FloatingShapeKind, Record<FloatingShapeSize, string>> = {
  circle: { sm: "size-12 md:size-16", md: "size-20 md:size-28", lg: "size-28 md:size-40" },
  square: { sm: "size-12 md:size-16", md: "size-20 md:size-28", lg: "size-28 md:size-40" },
  triangle: { sm: "size-12 md:size-16", md: "size-20 md:size-28", lg: "size-28 md:size-40" },
  arch: { sm: "aspect-portrait w-10 md:w-14", md: "aspect-portrait w-16 md:w-24", lg: "aspect-portrait w-24 md:w-36" },
};

const radius: Record<Exclude<FloatingShapeKind, "triangle">, string> = {
  circle: "rounded-full",
  square: "rounded-card",
  arch: "rounded-t-full",
};

const opacities: Record<FloatingShapeOpacity, string> = {
  soft: "opacity-50",
  medium: "opacity-75",
  full: "",
};

/* Градієнти й прозорість тонів у SVG: ті самі, що `.glass-shape-*` у globals.css (палітра brand-*). */
const triangleStops: Record<FloatingShapeTone, Array<[string, number]>> = {
  rose: [["champagne", 0.75], ["powder", 0.55], ["clay", 0.28]],
  terracotta: [["terracotta", 0.45], ["powder", 0.4]],
  milk: [["milk", 0.65], ["champagne", 0.4]],
  powder: [["powder", 0.5], ["milk", 0.3]],
};

/** Трикутник із заокругленими кутами (квадратичні криві) у viewBox 100×100. */
const trianglePath = (() => {
  const pts: Array<[number, number]> = [[50, 12], [90, 84], [10, 84]];
  const r = 0.2;
  const segs = pts.map((p, i) => {
    const prev = pts[(i + 2) % 3];
    const next = pts[(i + 1) % 3];
    const a: [number, number] = [p[0] + (prev[0] - p[0]) * r, p[1] + (prev[1] - p[1]) * r];
    const b: [number, number] = [p[0] + (next[0] - p[0]) * r, p[1] + (next[1] - p[1]) * r];
    return { a, b, p };
  });
  return (
    `M${segs[0].a[0]} ${segs[0].a[1]}` +
    segs.map((s, i) => `${i ? `L${s.a[0]} ${s.a[1]}` : ""}Q${s.p[0]} ${s.p[1]} ${s.b[0]} ${s.b[1]}`).join("") +
    "Z"
  );
})();

function Triangle({ tone, className, gloss }: { tone: FloatingShapeTone; className: string; gloss?: boolean }) {
  const id = useId();
  const stops = triangleStops[tone];
  return (
    <svg viewBox="0 0 100 100" className={`glass-shape-triangle ${className}`}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          {stops.map(([color, alpha], i) => (
            <stop
              key={color}
              offset={stops.length === 1 ? 0 : i / (stops.length - 1)}
              style={{ stopColor: `var(--color-brand-${color})`, stopOpacity: alpha }}
            />
          ))}
        </linearGradient>
        <linearGradient id={`${id}-gloss`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" style={{ stopColor: "var(--color-brand-milk)", stopOpacity: 0.7 }} />
          <stop offset="60%" style={{ stopColor: "var(--color-brand-milk)", stopOpacity: 0 }} />
        </linearGradient>
      </defs>
      <path d={trianglePath} fill={`url(#${id})`} stroke="var(--color-glass-edge)" strokeWidth="1.5" strokeLinejoin="round" />
      {gloss ? <path d={trianglePath} fill={`url(#${id}-gloss)`} /> : null}
    </svg>
  );
}

/**
 * Декоративні скляні форми Warm Pearl Glass (круг, закруглений квадрат, трикутник, арка) з повільним
 * незалежним парінням. Контейнер `aria-hidden`, `pointer-events: none`, лежить під вмістом (`-z-10`):
 * батьківська секція має бути `relative isolate`. Форми ставити в порожні поля секції, не на текст,
 * поля, кнопки, фото чи конверт. Не більше 2–3 форм на велику секцію; на вузькому екрані форми
 * приховані (крім `mobile`) і менші. Паріння вимикається при `prefers-reduced-motion`.
 */
export function FloatingShapes({ shapes, className = "" }: FloatingShapesProps) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 -z-10 ${className}`.trim()}>
      {shapes.map((shape, index) => {
        const { kind, tone = "rose", size = "md", opacity = "medium", float, className: position = "", mobile = false, showFrom = "md", gloss = false } = shape;
        const floatClass = `glass-float glass-float-${float ?? ((index % 4) + 1)}`;
        const visibility = mobile ? "" : showFrom === "lg" ? "hidden lg:block" : "hidden md:block";
        const common = `${floatClass} ${sizes[kind][size]} ${opacities[opacity]} absolute ${visibility} ${position}`.trim();
        if (kind === "triangle") {
          return <Triangle key={index} tone={tone} className={common} gloss={gloss} />;
        }
        return (
          <div key={index} className={`glass-shape glass-shape-${tone} ${radius[kind]} ${common}`}>
            {gloss ? (
              <span className={`pointer-events-none absolute inset-0 overflow-hidden ${radius[kind]}`}>
                <span className="pearl-sheen-layer pearl-sheen-a" />
                <span className="pearl-sheen-layer pearl-sheen-b" />
                <span className="absolute inset-x-0 top-0 h-1/2 bg-glass-gloss" />
              </span>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
