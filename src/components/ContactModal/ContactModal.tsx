"use client";

import { useDictionary } from "@/i18n/LocaleProvider";
import { useEffect, useId, useRef } from "react";
import type { MouseEvent, ReactNode } from "react";
import { ContactForm } from "../sections/ContactForm";

export interface ContactModalProps {
  /** Тригер: у ньому має бути посилання на сторінку «Контакти»; клік по ньому відкриває форму в модальному вікні. */
  children: ReactNode;
  /** Заголовок вікна (за замовчуванням «Обговорити проєкт»). */
  title?: string;
  /** Початково відкрите (для Storybook). */
  defaultOpen?: boolean;
}

/**
 * Форма заявки в модальному вікні (Warm Pearl Glass). Той самий механізм, що й лист на `/contact`:
 * нативний `<dialog>` + `showModal()` (фокус усередині вікна, фон недоступний, Escape), але без анімації
 * листа. Перламутрова панель `bg-pearl-light`, кромка `glass-edge`, `shadow-pearl-panel`, затемнення з
 * розмиттям (`.glass-dialog::backdrop`). Закриття: хрестик, Escape, клік поза вікном. Прокрутка фону
 * блокується на час відкриття, фокус повертається на тригер. Форма — наявний `ContactForm` без змін.
 * Без JS посилання в тригері просто веде на `/contact`.
 */
export function ContactModal({ children, title, defaultOpen = false }: ContactModalProps) {
  const t = useDictionary().modal;
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  // Унікальний префікс id полів: на сторінці кілька вікон (Hero, «Послуги»), id не мають повторюватися.
  const formId = useId();

  const lock = () => {
    document.documentElement.style.overflow = "hidden";
  };
  const unlock = () => {
    document.documentElement.style.overflow = "";
  };

  const open = () => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    lock();
    dialog.showModal();
  };

  useEffect(() => {
    if (defaultOpen) open();
    return unlock;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Перехоплюємо звичайний клік по посиланню-тригеру; Ctrl/Cmd/Shift-клік і середня кнопка ведуть на /contact.
  const handleTriggerClick = (event: MouseEvent<HTMLDivElement>) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (!(event.target as HTMLElement).closest("a")) return;
    event.preventDefault();
    open();
  };

  return (
    <>
      <div className="contents" onClick={handleTriggerClick}>
        {children}
      </div>
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        onClose={unlock}
        onClick={(event) => {
          if (event.target === dialogRef.current) dialogRef.current?.close();
        }}
        className="glass-dialog fixed inset-0 h-full max-h-none w-full max-w-none overflow-y-auto bg-transparent p-4 text-ink open:flex md:p-8"
      >
        <div className="relative isolate m-auto w-full max-w-contact overflow-hidden rounded-card border border-glass-edge bg-pearl-light p-6 shadow-pearl-panel md:p-8">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute inset-0 bg-brand-milk opacity-15" />
            <div className="absolute -left-10 -top-10 size-48 rounded-full bg-brand-milk opacity-80 blur-3xl" />
            <div className="absolute -bottom-12 -right-8 size-40 rounded-full bg-brand-terracotta opacity-15 blur-3xl" />
            <div className="absolute inset-x-0 top-0 h-1/4 bg-glass-gloss opacity-40" />
          </div>
          <div className="flex flex-col gap-6">
            <div className="flex items-start justify-between gap-4">
              <h2 id={titleId} className="font-heading text-h3 text-ink lg:text-h3-lg">
                {title ?? t.title}
              </h2>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                aria-label={t.close}
                className="inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-pill border border-glass-edge bg-glass-fill text-brand-chocolate transition duration-300 hover:bg-glass-fill-strong focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-focus-ring motion-reduce:transition-none"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>
            <ContactForm idPrefix={`contact-modal${formId}`} />
          </div>
        </div>
      </dialog>
    </>
  );
}
