"use client";

import { useActionState, useEffect, useRef } from "react";
import type { FormEvent } from "react";
import { submitContact } from "@/app/contact-action";
import type { ContactField, ContactState } from "@/app/contact-action";
import { Button } from "../Button/Button";
import { FormField } from "../FormField/FormField";

const initialState: ContactState = {
  status: "idle",
  values: { name: "", email: "", message: "" },
  errors: {},
};

const fields: ContactField[] = ["name", "email", "message"];
const fieldId = (field: ContactField) => `contact-${field}`;

export function ContactForm() {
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
          <span className="sr-only">Помилка: </span>
          Не вдалося надіслати заявку. Спробуйте ще раз або напишіть мені на електронну пошту
        </div>
      ) : null}

      {invalid.length > 0 ? (
        <div
          ref={summaryRef}
          tabIndex={-1}
          aria-labelledby="contact-summary-title"
          role="group"
          className="rounded-card border border-danger p-4 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
        >
          <h3 id="contact-summary-title" className="text-card-title text-ink">
            Перевірте форму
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

      {state.status !== "success" ? (
        <form
          action={formAction}
          onSubmit={handleSubmit}
          noValidate
          className="flex flex-col gap-4"
        >
          {/* Honeypot: прихований від очей, Tab і скрінрідера. */}
          <div className="sr-only" aria-hidden="true">
            <FormField
              id="contact-extra"
              name="extra"
              label="Не заповнюйте це поле"
              autoComplete="off"
              tabIndex={-1}
            />
          </div>
          <FormField
            id={fieldId("name")}
            name="name"
            label="Ім’я"
            autoComplete="name"
            defaultValue={values.name}
            error={errors.name}
          />
          <FormField
            id={fieldId("email")}
            name="email"
            type="email"
            label="Ваша пошта"
            autoComplete="email"
            defaultValue={values.email}
            error={errors.email}
          />
          <FormField
            multiline
            rows={6}
            id={fieldId("message")}
            name="message"
            label="Повідомлення"
            hint="До 1000 символів"
            defaultValue={values.message}
            error={errors.message}
          />
          <div className="flex flex-col gap-2 lg:items-start">
            <Button type="submit" disabled={pending} className="w-full lg:w-auto">
              {pending ? "Надсилаю…" : "Надіслати заявку"}
            </Button>
            <p className="text-card-caption text-ink-muted">
              Відповідаю протягом одного робочого дня
            </p>
          </div>
        </form>
      ) : null}

      {/* Область є на сторінці завжди, щоб скрінрідер оголосив появу тексту. */}
      <p role="status" className="text-lead text-ink">
        {state.status === "success"
          ? "Дякую, заявку отримала! Відповім на вашу пошту протягом одного робочого дня."
          : null}
      </p>
    </div>
  );
}
