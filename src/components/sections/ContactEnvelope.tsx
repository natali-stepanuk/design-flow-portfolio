"use client";

import { fill } from "@/i18n";
import { useDictionary, useLocale } from "@/i18n/LocaleProvider";
import { useEffect, useRef, useState } from "react";
import { Envelope } from "../Envelope/Envelope";
import type { EnvelopeFace, EnvelopeHandle, EnvelopeStamp } from "../Envelope/Envelope";
import { EnvelopeTools } from "../Envelope/EnvelopeTools";
import { playPaperRustle, playStampPeel, playStampThud } from "../Envelope/paperSound";
import type { StampPoint } from "../Envelope/stampGhost";
import { StampPicker } from "../StampPicker/StampPicker";
import type { StampDragState } from "../StampPicker/StampPicker";
import { getContactStamps } from "./contactStamps";
import { SoundToggle } from "../Envelope/SoundToggle";
import { ContactForm } from "./ContactForm";

/*
  Конверт як спосіб надіслати заявку (docs/contact.md, «Лист із конверта»).
  Листівка → паперовий лист у <dialog> → ContactForm (variant="letter") → після підтвердженого
  успіху лист складається, повертається в конверт, конверт закривається й відлітає.
  Помилка: лист лишається відкритим, дані зберігаються (це робить сам ContactForm).
*/
type Phase = "idle" | "writing" | "folding" | "closing";

const EASE = "cubic-bezier(0.2, 0.8, 0.2, 1)";

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Тривалості беремо з токенів у globals.css (--letter-*-duration). */
const duration = (name: string, fallback: number) => {
  const raw = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const value = parseFloat(raw);
  if (!Number.isFinite(value)) return fallback;
  return raw.endsWith("ms") ? value : value * 1000; // браузер нормалізує 650ms у .65s
};

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

/* Перетворення, яке переносить елемент із прямокутника `to` у прямокутник `from`. */
const between = (from: DOMRect, to: DOMRect) => {
  const dx = from.left + from.width / 2 - (to.left + to.width / 2);
  const dy = from.top + from.height / 2 - (to.top + to.height / 2);
  return `translate(${dx}px, ${dy}px) scale(${from.width / to.width}, ${from.height / to.height})`;
};

export function ContactEnvelope() {
  const locale = useLocale();
  const dictionary = useDictionary();
  const { announce, envelope: t } = dictionary;
  const contactStamps = getContactStamps(locale);
  const [phase, setPhase] = useState<Phase>("idle");
  const [held, setHeld] = useState(false);
  const [formKey, setFormKey] = useState(0);
  const [sent, setSent] = useState(false);
  // Декор необов'язковий і не впливає на надсилання листа; після успіху марки лишаються на конверті.
  const [stamps, setStamps] = useState<EnvelopeStamp[]>([]);
  const [armed, setArmed] = useState<string | null>(null);
  const [marker, setMarker] = useState<{ x: number; y: number }>({ x: 0.5, y: 0.5 });
  const [stampSlot, setStampSlot] = useState<StampDragState>(false);
  const [turned, setTurned] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const apiRef = useRef<EnvelopeHandle>(null);
  const trayRef = useRef<HTMLDivElement>(null);
  const stampUid = useRef(0);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const paperRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLElement>(null);
  const statusRef = useRef<HTMLParagraphElement>(null);
  const alive = useRef(true);
  const refocus = useRef(false);

  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);

  // Фокус повертається на листівку після того, як вона знову стала доступною (не inert).
  useEffect(() => {
    if (refocus.current && phase === "idle" && held) {
      refocus.current = false;
      cardRef.current?.focus();
    }
  }, [phase, held]);

  // Після успіху фокус іде на повідомлення (воно з’являється разом із текстом).
  useEffect(() => {
    if (sent) statusRef.current?.focus();
  }, [sent]);

  const openLetter = (card: HTMLElement) => {
    const dialog = dialogRef.current;
    const paper = paperRef.current;
    const content = contentRef.current;
    if (!dialog || !paper || !content) return;
    const from = card.getBoundingClientRect();
    setSent(false);
    setPhase("writing");
    dialog.showModal();
    if (prefersReducedMotion()) return;
    const ms = duration("--letter-open-duration", 650);
    paper.animate(
      [{ transform: between(from, paper.getBoundingClientRect()) }, { transform: "none" }],
      { duration: ms, easing: EASE },
    );
    content.animate([{ opacity: 0 }, { opacity: 0, offset: 0.45 }, { opacity: 1 }], {
      duration: ms,
    });
  };

  /* Закриття без надсилання: лист зменшується назад у листівку, фокус іде на неї. */
  const closeLetter = async () => {
    const dialog = dialogRef.current;
    const paper = paperRef.current;
    if (!dialog || !paper || phase !== "writing") return;
    if (!prefersReducedMotion() && cardRef.current) {
      const ms = duration("--letter-open-duration", 650);
      const to = cardRef.current.getBoundingClientRect();
      try {
        dialog.animate({ opacity: [1, 0] }, { duration: ms, pseudoElement: "::backdrop" });
      } catch {
        /* старі браузери без анімації ::backdrop */
      }
      await paper.animate(
        [{ transform: "none" }, { transform: between(to, paper.getBoundingClientRect()) }],
        { duration: ms, easing: EASE, fill: "forwards" },
      ).finished;
    }
    if (!alive.current) return;
    paper.getAnimations().forEach((animation) => animation.cancel());
    dialog.close();
    refocus.current = true;
    setHeld(true);
    setPhase("idle");
  };

  const handleSuccess = async () => {
    const dialog = dialogRef.current;
    const paper = paperRef.current;
    const content = contentRef.current;
    const card = cardRef.current;
    if (!dialog || !paper || !content || !card) return;
    setPhase("folding");

    const finish = () => {
      setSent(true);
      setFormKey((key) => key + 1);
      setHeld(false);
      setPhase("idle");
    };

    if (prefersReducedMotion()) {
      dialog.close();
      finish();
      return;
    }

    const fold = duration("--letter-fold-duration", 650);
    const back = duration("--letter-return-duration", 800);
    const base = paper.getBoundingClientRect();

    // 1. Лист складається: вміст зникає, проявляються лінії згину.
    content.animate({ opacity: [1, 0] }, { duration: fold / 3, fill: "forwards" });
    await paper.animate(
      [
        { transform: "none" },
        { transform: "perspective(900px) rotateX(16deg) scaleY(0.36)" },
      ],
      { duration: fold, easing: EASE, fill: "forwards" },
    ).finished;
    if (!alive.current) return;

    // 2. Складений лист летить у конверт, на місце листівки.
    const target = between(card.getBoundingClientRect(), base);
    await paper.animate(
      [
        { transform: "perspective(900px) rotateX(16deg) scaleY(0.36)" },
        { transform: target },
      ],
      { duration: back, easing: EASE, fill: "forwards" },
    ).finished;
    if (!alive.current) return;

    // 3. Вікно закривається, листівка знову видима, конверт закривається.
    try {
      dialog.animate({ opacity: [1, 0] }, { duration: 250, pseudoElement: "::backdrop" });
    } catch {
      /* без анімації ::backdrop */
    }
    paper.getAnimations().forEach((animation) => animation.cancel());
    content.getAnimations().forEach((animation) => animation.cancel());
    dialog.close();
    setPhase("closing");
    playPaperRustle();
    await wait(1300);
    if (!alive.current) return;

    // 4. Конверт лишається на місці: на печатці з'являється галочка, під ним — написи.
    finish();
  };

  const writing = phase === "writing" || phase === "folding";
  const busy = phase !== "idle";

  const homeOf = (stampId: string): StampPoint | null => {
    const el = trayRef.current?.querySelector(`[data-stamp-id="${stampId}"]`);
    const rect = el?.getBoundingClientRect();
    return rect ? { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2, width: rect.width } : null;
  };

  const clampPos = (value: number) => Math.min(0.97, Math.max(0.03, value));

  /* Кожне наклеювання — нова незалежна копія: однакові марки можна клеїти скільки завгодно, поверх інших. */
  const addStamp = (stampId: string, face: EnvelopeFace, x: number, y: number, from?: StampPoint) => {
    const option = contactStamps.find((item) => item.id === stampId);
    if (!option) return;
    stampUid.current += 1;
    const uid = stampUid.current;
    const rotation = Math.round(Math.random() * 24 - 12);
    setStamps((list) => [
      ...list,
      { uid, v: 0, stampId, title: option.title, src: option.src, face, x: clampPos(x), y: clampPos(y), rotation, from },
    ]);
    setAnnouncement(fill(announce.gluedNamed, { name: option.title }));
  };

  const dropStamp = (id: string, center: { x: number; y: number }, from: StampPoint) => {
    const hit = apiRef.current?.locate(center.x, center.y);
    if (!hit || !hit.inside) return false;
    addStamp(id, hit.face, hit.x, hit.y, from);
    return true;
  };

  const placeArmedAt = (clientX: number, clientY: number) => {
    if (!armed) return;
    const hit = apiRef.current?.locate(clientX, clientY);
    if (!hit || !hit.inside) return;
    const home = homeOf(armed);
    addStamp(armed, hit.face, hit.x, hit.y, home ?? undefined);
  };

  const handleStampKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, id: string) => {
    if (armed !== id) return;
    const step = event.shiftKey ? 0.1 : 0.03;
    const moves: Record<string, [number, number]> = {
      ArrowLeft: [-step, 0],
      ArrowRight: [step, 0],
      ArrowUp: [0, -step],
      ArrowDown: [0, step],
    };
    if (moves[event.key]) {
      event.preventDefault();
      const [dx, dy] = moves[event.key];
      const next = { x: clampPos(marker.x + dx), y: clampPos(marker.y + dy) };
      setMarker(next);
      setAnnouncement(fill(announce.place, { x: Math.round(next.x * 100), y: Math.round(next.y * 100) }));
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      addStamp(id, apiRef.current?.facing() ?? "front", marker.x, marker.y, homeOf(id) ?? undefined);
    } else if (event.key === "Escape") {
      event.preventDefault();
      setArmed(null);
      setAnnouncement(announce.choiceCancelled);
    }
  };

  return (
    <div
      className="flex w-full max-w-envelope flex-col items-center gap-4"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setHeld(false);
      }}
    >
      <div className="w-full">
        <Envelope
          message={t.message}
          action={t.writeMe}
          openLabel={t.open}
          closeLabel={t.close}
          apiRef={apiRef}
          stamps={stamps}
          stampSlot={stampSlot}
          placing={armed !== null && !busy}
          marker={marker}
          onPlaceAt={placeArmedAt}
          onHoverPoint={(x, y) => {
            const hit = apiRef.current?.locate(x, y);
            if (hit?.inside) setMarker({ x: hit.x, y: hit.y });
          }}
          onStampImpact={playStampThud}
          onStampMove={(uid, face, x, y, from) =>
            setStamps((list) => {
              const item = list.find((entry) => entry.uid === uid);
              if (!item) return list;
              // Перенесена марка приклеюється знову й лягає зверху всіх.
              return [...list.filter((entry) => entry.uid !== uid), { ...item, face, x, y, from, v: item.v + 1 }];
            })
          }
          onStampNudge={(uid, x, y) =>
            setStamps((list) => list.map((entry) => (entry.uid === uid ? { ...entry, x, y } : entry)))
          }
          onStampPeel={(uid) => {
            setStamps((list) => list.filter((entry) => entry.uid !== uid));
            playStampPeel();
            setAnnouncement(announce.removed);
          }}
          getStampHome={homeOf}
          onSpinChange={({ turned: value }) => setTurned(value)}
          onLetterClick={openLetter}
          cardRef={cardRef}
          onPressOpen={playPaperRustle}
          letterHidden={writing}
          forceOpen={writing || held}
          locked={phase === "closing"}
          sealed={sent}
        />
      </div>
      <p className="text-center text-card-caption text-ink-muted">{t.letterHint}</p>
      {/* Область є на сторінці завжди, щоб скрінрідер оголосив появу тексту. */}
      <div
        ref={statusRef}
        role="status"
        tabIndex={-1}
        className="flex flex-col items-center gap-2 text-center empty:hidden focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
      >
        {sent ? (
          <>
            <p className="letter-sent-line font-heading text-h3 text-ink lg:text-h3-lg">
              {t.sentTitle}
            </p>
            <p className="letter-sent-line text-lead text-brand-chestnut">{t.sentThanks}</p>
            <p className="letter-sent-line text-lead text-ink-muted">
              {t.sentReply}
            </p>
          </>
        ) : null}
      </div>

      <div ref={trayRef} className="w-full">
        <StampPicker
          stamps={contactStamps}
          armed={armed}
          onArm={(id) => {
            setArmed(id);
            if (id) setMarker({ x: 0.5, y: 0.5 });
          }}
          onDrop={dropStamp}
          isOver={(x, y) => apiRef.current?.locate(x, y)?.inside ?? false}
          onDragStateChange={setStampSlot}
          onStampKeyDown={handleStampKeyDown}
          announcement={announcement}
          disabled={busy}
        />
      </div>
      <EnvelopeTools
        canUndo={stamps.length > 0}
        canClear={stamps.length > 0}
        canReset={turned}
        disabled={busy}
        onUndo={() => {
          setStamps((list) => list.slice(0, -1));
          playStampPeel();
          setAnnouncement(announce.undone);
        }}
        onClear={() => {
          setStamps([]);
          playStampPeel();
          setAnnouncement(announce.cleared);
        }}
        onFlip={() => apiRef.current?.flip()}
        onReset={() => apiRef.current?.resetSpin()}
      >
        <SoundToggle />
      </EnvelopeTools>

      <dialog
        ref={dialogRef}
        aria-labelledby="contact-letter-title"
        onCancel={(event) => {
          event.preventDefault();
          void closeLetter();
        }}
        onClick={(event) => {
          if (event.target === dialogRef.current) void closeLetter();
        }}
        className="letter-dialog fixed inset-0 h-full max-h-none w-full max-w-none overflow-y-auto bg-transparent p-4 text-ink open:flex md:p-8"
      >
        <div
          ref={paperRef}
          data-folding={phase === "folding"}
          className="letter-paper relative m-auto w-full max-w-contact rounded-card border border-envelope-terracotta/25 bg-letter-paper p-6 shadow-letter md:p-8"
        >
          <div ref={contentRef} inert={phase === "folding"} className="flex flex-col gap-6">
            <div className="flex items-start justify-between gap-4">
              <h2
                id="contact-letter-title"
                className="font-heading text-h3 text-ink lg:text-h3-lg"
              >
                {t.message}
              </h2>
              <button
                type="button"
                onClick={() => void closeLetter()}
                aria-label={t.closeLetter}
                className="inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-pill bg-accent/20 text-accent-text transition duration-300 hover:bg-accent/35 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-focus-ring motion-reduce:transition-none"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>
            <ContactForm
              key={formKey}
              idPrefix="contact-letter"
              variant="letter"
              onSuccess={handleSuccess}
            />
          </div>
          <span className="letter-creases" aria-hidden="true" />
        </div>
      </dialog>
    </div>
  );
}
