"use client";

import { useDictionary } from "@/i18n/LocaleProvider";
import { useLocale } from "@/i18n/LocaleProvider";
import { useActionState, useEffect, useRef } from "react";
import type { FormEvent } from "react";
import { submitContact } from "@/app/contact-action";
import type { ContactField, ContactState } from "@/app/contact-action";
import { GlassButton } from "../GlassButton/GlassButton";
import { FormField } from "../FormField/FormField";

const initialState: ContactState = {
  status: "idle",
  values: { name: "", email: "", message: "" },
  errors: {},
};

const fields: ContactField[] = ["name", "email", "message"];
export interface ContactFormProps {
  /** Префікс id полів: щоб на сторінці могли бути дві форми (на /contact — звичайна й «лист»). */
  idPrefix?: string;
  /** `default` — звичайна форма; `letter` — для паперового листа в конверті: кнопка «Надіслати лист» з іконкою, текст успіху показує батьківський компонент. */
  variant?: "default" | "letter";
  /** Викликається після підтвердженого успішного надсилання (відповідь сервера «успіх»). */
  onSuccess?: () => void;
}

export function ContactForm({
  idPrefix = "contact",
  variant = "default",
  onSuccess,
}: ContactFormProps = {}) {
  const locale = useLocale();
  const t = useDictionary().form;
  const fieldId = (field: ContactField) => `${idPrefix}-${field}`;
  const letter = variant === "letter";
  const [state, formAction, pending] = useActionState(submitContact, initialState);
  const summaryRef = useRef<HTMLDivElement>(null);
  const failureRef = useRef<HTMLDivElement>(null);
  // Захист від другого кліку, поки React ще не встиг показати pending.
  const sending = useRef(false);
  const { values, errors } = state;
  const invalid = fields.filter((field) => errors[field]);

  // Кожна відповідь сервера — новий об'єкт state, тож фокус переходить і при повторній помилці.
  useEffect(() => {
    if (state.status === "invalid") {
      summaryRef.current?.focus();
    }
    if (state.status === "failed") {
      failureRef.current?.focus();
    }
  }, [state]);

  useEffect(() => {
    if (state.status === "success") {
      onSuccess?.();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state]);

  useEffect(() => {
    if (!pending) {
      sending.current = false;
    }
  }, [pending, state]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    if (sending.current) {
      event.preventDefault();
      return;
    }
    sending.current = true;
  };

  return (
    <div className="flex flex-col gap-6">
      {state.status === "failed" ? (
        <div
          ref={failureRef}
          tabIndex={-1}
          role="alert"
          className="rounded-card border border-danger p-4 text-card-caption text-danger focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
        >
          <span className="sr-only">{t.errorPrefix} </span>
          {t.failed}
        </div>
      ) : null}

      {invalid.length > 0 ? (
        <div
          ref={summaryRef}
          tabIndex={-1}
          aria-labelledby={`${idPrefix}-summary-title`}
          role="group"
          className="rounded-card border border-danger p-4 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
        >
          <h3 id={`${idPrefix}-summary-title`} className="text-card-title text-ink">
            {t.checkTitle}
          </h3>
          <ul>
            {invalid.map((field) => (
              <li key={field}>
                <a
                  href={`#${fieldId(field)}`}
                  className="inline-flex py-3 text-card-caption text-danger underline hover:no-underline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                >
                  {errors[field]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {state.status !== "success" || letter ? (
        <form
          action={formAction}
          onSubmit={handleSubmit}
          noValidate
          className="flex flex-col gap-4"
        >
          {/* Мова сторінки: серверна дія повертає помилки нею ж. */}
          <input type="hidden" name="locale" value={locale} />
          {/* Honeypot: прихований від очей, Tab і скрінрідера. */}
          <div className="sr-only" aria-hidden="true">
            <FormField
              id={`${idPrefix}-extra`}
              name="extra"
              label={t.honeypot}
              autoComplete="off"
              tabIndex={-1}
            />
          </div>
          <FormField
            id={fieldId("name")}
            name="name"
            label={t.name}
            autoComplete="name"
            defaultValue={values.name}
            error={errors.name}
          />
          <FormField
            id={fieldId("email")}
            name="email"
            type="email"
            label={t.email}
            autoComplete="email"
            defaultValue={values.email}
            error={errors.email}
          />
          <FormField
            multiline
            rows={6}
            id={fieldId("message")}
            name="message"
            label={t.message}
            hint={t.hint}
            defaultValue={values.message}
            error={errors.message}
          />
          <div className="flex flex-col gap-2 lg:items-start">
            <GlassButton type="submit" shape="pill" pearl loading={pending} className="w-full lg:w-auto">
              {pending ? (
                t.sending
              ) : letter ? (
                <>
                  {t.submitLetter}
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M22 2L11 13" />
                    <path d="M22 2l-7 20-4-9-9-4 20-7z" />
                  </svg>
                </>
              ) : (
                t.submit
              )}
            </GlassButton>
            <p className="text-card-caption text-ink-muted">
              {t.replyTime}
            </p>
          </div>
        </form>
      ) : null}

      {/* Область є на сторінці завжди, щоб скрінрідер оголосив появу тексту. */}
      <p role="status" className="text-lead text-brand-chestnut">
        {state.status === "success" && !letter
          ? t.success
          : null}
      </p>
    </div>
  );
}
