"use server";

export type ContactField = "name" | "email" | "message";

export interface ContactState {
  /** `success` поки тестовий: лист не надсилається (наступний крок). */
  status: "idle" | "invalid" | "success";
  /** Введене людиною: повертається в поля, бо React 19 скидає форму після action. */
  values: Record<ContactField, string>;
  errors: Partial<Record<ContactField, string>>;
}

const emptyValues = { name: "", email: "", message: "" };
const success: ContactState = { status: "success", values: emptyValues, errors: {} };

const MESSAGE_LIMIT = 1000;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function read(formData: FormData, field: ContactField) {
  const value = formData.get(field);
  // Перенесення рядка приходить як \r\n, а рахується за один символ.
  return typeof value === "string" ? value.replace(/\r\n/g, "\n") : "";
}

export async function submitContact(
  _previous: ContactState,
  formData: FormData,
): Promise<ContactState> {
  // Honeypot: людина цього поля не бачить. Заповнене — бот: «успіх» без подальших дій.
  if (formData.get("extra")) {
    return success;
  }

  const values = {
    name: read(formData, "name"),
    email: read(formData, "email"),
    message: read(formData, "message"),
  };
  const errors: ContactState["errors"] = {};

  if (!values.name.trim()) {
    errors.name = "Введіть ім’я";
  }

  if (!values.email.trim()) {
    errors.email = "Введіть вашу пошту";
  } else if (!emailPattern.test(values.email.trim())) {
    errors.email = "Введіть пошту у форматі name@example.com";
  }

  if (!values.message.trim()) {
    errors.message = "Напишіть, із чим вам допомогти";
  } else if (values.message.length > MESSAGE_LIMIT) {
    errors.message = "Повідомлення має бути не довшим за 1000 символів";
  }

  if (Object.keys(errors).length > 0) {
    return { status: "invalid", values, errors };
  }

  // Тестовий успіх. Наступний крок: надіслати лист і повертати успіх лише після підтвердження.
  return success;
}
