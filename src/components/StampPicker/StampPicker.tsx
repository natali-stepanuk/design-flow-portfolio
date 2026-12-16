"use client";

import { useDictionary } from "@/i18n/LocaleProvider";
import { fill } from "@/i18n";
import Image from "next/image";
import { useId, useRef } from "react";
import type { KeyboardEvent, PointerEvent } from "react";
import type { StaticImageData } from "next/image";
import { createGhost } from "../Envelope/stampGhost";
import type { StampGhost, StampPoint } from "../Envelope/stampGhost";

export interface StampOption {
  id: string;
  /** Назва марки: підпис кнопки для скрінрідера й у підказці. */
  title: string;
  src: StaticImageData;
}

export type StampDragState = false | "ready" | "over";

export interface StampPickerProps {
  stamps: StampOption[];
  /** Марка, обрана для наклеювання (дотик, клавіатура), або `null`. */
  armed: string | null;
  /** Натискання (без перетягування): обрати марку для наклеювання або скасувати вибір. Марки на конверті не чіпає. */
  onArm: (id: string | null) => void;
  /**
   * Марку відпустили: `center` — центр копії на екрані, `from` — звідки вона летіла. Повертає
   * `true`, якщо копію наклеєно; інакше копія пружно повертається до своєї стопочки.
   */
  onDrop: (id: string, center: { x: number; y: number }, from: StampPoint) => boolean;
  /** Чи є під цією точкою грань конверта (підсвітка місця під час перетягування). */
  isOver?: (x: number, y: number) => boolean;
  onDragStateChange?: (state: StampDragState) => void;
  /** Клавіші на марці (стрілки, Enter, Escape для клавіатурного наклеювання). Виклик `preventDefault` гасить стандартну дію. */
  onStampKeyDown?: (event: KeyboardEvent<HTMLButtonElement>, id: string) => void;
  /** Підказка, коли марку не обрано. */
  hint?: string;
  /** Підказка, коли марку обрано. */
  armedHint?: string;
  /** Текст для скрінрідера (область `role="status"`). */
  announcement?: string;
  disabled?: boolean;
  className?: string;
}

/* Невеликі різні кути: марки лежать «розкладені на столі». */
const TILTS = [
  { cls: "-rotate-6", deg: -6 },
  { cls: "rotate-3", deg: 3 },
  { cls: "-rotate-3", deg: -3 },
  { cls: "rotate-6", deg: 6 },
];
const DRAG_THRESHOLD = 6;

/**
 * Колекція марок. Оригінали завжди на місці, яскраві й доступні: перетягування створює нову
 * незалежну копію, яку можна наклеїти на конверт скільки завгодно разів. Натискання (клавіатура,
 * дотик, миша без перетягування) обирає марку, після чого торкання конверта (або Enter) наклеює
 * копію. Повторне натискання лише скасовує вибір і ніколи не зачіпає марки на конверті.
 */
export function StampPicker({
  stamps,
  armed,
  onArm,
  onDrop,
  isOver,
  onDragStateChange,
  onStampKeyDown,
  hint: hintProp,
  armedHint: armedHintProp,
  announcement = "",
  disabled = false,
  className = "",
}: StampPickerProps) {
  const t = useDictionary().stamps;
  const hint = hintProp ?? t.title;
  const armedHint = armedHintProp ?? t.hint;
  const hintId = useId();
  const drag = useRef<{
    pointerId: number;
    x: number;
    y: number;
    cx: number;
    cy: number;
    moved: boolean;
    over: boolean;
    ghost: StampGhost | null;
    from: StampPoint | null;
  } | null>(null);
  const ignoreClick = useRef(false);
  const skipNextClick = () => {
    ignoreClick.current = true;
    setTimeout(() => {
      ignoreClick.current = false;
    }, 300);
  };

  const handleDown = (event: PointerEvent<HTMLButtonElement>) => {
    if (disabled || event.button !== 0) return;
    const rect = event.currentTarget.getBoundingClientRect();
    drag.current = {
      pointerId: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      cx: rect.left + rect.width / 2,
      cy: rect.top + rect.height / 2,
      moved: false,
      over: false,
      ghost: null,
      from: null,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handleMove = (event: PointerEvent<HTMLButtonElement>, tilt: number) => {
    const state = drag.current;
    if (!state || state.pointerId !== event.pointerId) return;
    const dx = event.clientX - state.x;
    const dy = event.clientY - state.y;
    if (!state.moved) {
      if (Math.hypot(dx, dy) < DRAG_THRESHOLD) return;
      const img = event.currentTarget.querySelector("img");
      if (!img) return;
      state.moved = true;
      state.ghost = createGhost(img, { x: state.cx, y: state.cy }, tilt);
      state.from = state.ghost.point();
      onDragStateChange?.("ready");
    }
    state.ghost?.move(dx, dy);
    const point = state.ghost?.point();
    const over = point ? (isOver?.(point.x, point.y) ?? false) : false;
    if (over !== state.over) {
      state.over = over;
      onDragStateChange?.(over ? "over" : "ready");
    }
  };

  const finish = (id: string, cancelled: boolean) => {
    const state = drag.current;
    drag.current = null;
    if (!state?.moved || !state.ghost) return;
    skipNextClick();
    onDragStateChange?.(false);
    const point = state.ghost.point();
    const accepted = !cancelled && onDrop(id, { x: point.x, y: point.y }, point);
    if (accepted) {
      state.ghost.remove();
    } else {
      // Повз конверт: копія пружно повертається до своєї стопочки.
      void state.ghost.flyTo(
        { x: state.cx, y: state.cy, width: state.from?.width ?? point.width },
        450,
      );
    }
  };

  const handleClick = (id: string) => {
    if (disabled || ignoreClick.current) return;
    onArm(armed === id ? null : id);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, id: string) => {
    onStampKeyDown?.(event, id);
    if (event.defaultPrevented) skipNextClick();
  };

  const armedStamp = stamps.find((stamp) => stamp.id === armed) ?? null;

  return (
    <div className={`flex w-full flex-col items-center gap-3 ${className}`.trim()}>
      <p id={hintId} className="text-center text-card-caption text-ink-muted">
        {armedStamp ? `${armedStamp.title}. ${armedHint}` : hint}
      </p>
      <div
        role="group"
        aria-labelledby={hintId}
        className="grid grid-cols-2 justify-items-center gap-x-4 gap-y-6 md:flex md:flex-wrap md:items-center md:justify-center md:gap-x-3"
      >
        {stamps.map((stamp, index) => {
          const tilt = TILTS[index % TILTS.length];
          return (
            <button
              key={stamp.id}
              type="button"
              data-stamp-id={stamp.id}
              disabled={disabled}
              aria-pressed={stamp.id === armed}
              aria-label={fill(t.pick, { name: stamp.title })}
              onPointerDown={handleDown}
              onPointerMove={(event) => handleMove(event, tilt.deg)}
              onPointerUp={() => finish(stamp.id, false)}
              onPointerCancel={() => finish(stamp.id, true)}
              onClick={() => handleClick(stamp.id)}
              onKeyDown={(event) => handleKeyDown(event, stamp.id)}
              className={`stamp-pick ${tilt.cls} w-28 md:w-24 lg:w-20 xl:w-24 focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-focus-ring`}
            >
              <Image
                src={stamp.src}
                alt=""
                sizes="112px"
                draggable={false}
                className="block h-auto w-full select-none"
              />
            </button>
          );
        })}
      </div>
      <p role="status" className="sr-only">
        {announcement}
      </p>
    </div>
  );
}
