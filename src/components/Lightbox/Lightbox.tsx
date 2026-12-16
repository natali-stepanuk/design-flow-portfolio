"use client";

import { useDictionary } from "@/i18n/LocaleProvider";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { MouseEvent } from "react";
import { createPortal } from "react-dom";

export interface LightboxProps {
  /** Адреса зображення. */
  src: string;
  /** Опис зображення. */
  alt: string;
  /** Власна ширина файлу в пікселях. */
  width: number;
  /** Власна висота файлу в пікселях. */
  height: number;
  /** `sizes` для зображення на сторінці. */
  sizes?: string;
  /** Класи зображення на сторінці. */
  className?: string;
  /** Завантажити одразу (обкладинка на першому екрані). */
  eager?: boolean;
}

const control =
  "inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-pill border border-glass-edge " +
  "bg-glass-fill-strong text-brand-chocolate transition duration-300 hover:bg-brand-milk motion-reduce:transition-none " +
  "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-focus-ring";

function Icon({ path }: { path: string }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d={path} />
    </svg>
  );
}

/**
 * Зображення, яке відкривається на весь екран. Нативний `<dialog>` + `showModal()`, як у `ContactModal`.
 * Два вигляди: вміщене в екран і повний розмір файлу з прокруткою (кнопка або натискання на зображення;
 * на дотик також працює щипок). Закриття: хрестик, Escape, натискання поза зображенням.
 * Фон не прокручується, фокус повертається на зображення, яке відкрили.
 */
export function Lightbox({ src, alt, width, height, sizes, className, eager = false }: LightboxProps) {
  const t = useDictionary().lightbox;
  const [open, setOpen] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    dialogRef.current?.showModal();
    closeRef.current?.focus();
    return () => {
      root.style.overflow = "";
    };
  }, [open]);

  // Стан скидається одразу, а не за подією close: браузер може видати її із запізненням,
  // і тоді прокрутка сторінки лишалася б заблокованою.
  const close = () => {
    dialogRef.current?.close();
    setOpen(false);
    setZoomed(false);
    // Safari не фокусує кнопку при кліку, тому фокус повертаємо явно.
    triggerRef.current?.focus({ preventScroll: true });
  };

  // Натискання по порожньому місцю закриває вікно; смуги прокрутки не рахуються.
  const handleBackdrop = (event: MouseEvent<HTMLElement>) => {
    const target = event.target as HTMLElement;
    if (target !== event.currentTarget) return;
    const { offsetX, offsetY } = event.nativeEvent;
    if (offsetX > target.clientWidth || offsetY > target.clientHeight) return;
    close();
  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
        className="block w-full cursor-zoom-in rounded-card focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
      >
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes={sizes}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : "auto"}
          className={className}
        />
        <span className="sr-only">{t.open}</span>
      </button>

      {open
        ? createPortal(
            <dialog
              ref={dialogRef}
              aria-label={alt}
              onClose={close}
              onCancel={(event) => {
                event.preventDefault();
                close();
              }}
              className="glass-dialog fixed inset-0 h-full max-h-none w-full max-w-none flex-col bg-transparent open:flex"
            >
              <div className="flex shrink-0 justify-end gap-3 p-3" onClick={handleBackdrop}>
                <button
                  type="button"
                  onClick={() => setZoomed((value) => !value)}
                  aria-pressed={zoomed}
                  aria-label={t.fullSize}
                  className={control}
                >
                  <Icon path={zoomed ? "M4 11a7 7 0 1014 0 7 7 0 00-14 0zM21 21l-5-5M8 11h6" : "M4 11a7 7 0 1014 0 7 7 0 00-14 0zM21 21l-5-5M8 11h6M11 8v6"} />
                </button>
                <button type="button" onClick={close} aria-label={t.close} ref={closeRef} className={control}>
                  <Icon path="M6 6l12 12M18 6L6 18" />
                </button>
              </div>
              {/* tabIndex: у повному розмірі зображення прокручується стрілками з клавіатури. */}
              <div tabIndex={0} onClick={handleBackdrop} className="flex min-h-0 flex-1 overflow-auto overscroll-contain p-3 focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-focus-ring">
                <Image
                  src={src}
                  alt={alt}
                  width={width}
                  height={height}
                  unoptimized
                  onClick={() => setZoomed((value) => !value)}
                  className={
                    zoomed
                      ? "m-auto h-auto max-w-none shrink-0 cursor-zoom-out"
                      : "m-auto h-auto max-h-full w-auto max-w-full cursor-zoom-in"
                  }
                />
              </div>
            </dialog>,
            document.body,
          )
        : null}
    </>
  );
}
