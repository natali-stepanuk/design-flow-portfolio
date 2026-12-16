import { useDictionary } from "@/i18n/LocaleProvider";
import { useId } from "react";
import type { InputHTMLAttributes, TextareaHTMLAttributes } from "react";

interface FieldOwnProps {
  /** Підпис над полем. Обов'язковий: поле без підпису недоступне для скрінрідера. */
  label: string;
  /** Текст помилки. Якщо заданий, поле в стані помилки: межа danger, іконка й текст під полем. */
  error?: string;
  /** Підказка під полем. Поки є помилка, замість неї показується текст помилки. */
  hint?: string;
  /** Власний id поля, щоб посилатися на нього (`href="#id"`). Без нього id створюється сам. */
  id?: string;
  /** Вимкнене поле. */
  disabled?: boolean;
}

type InputFieldProps = FieldOwnProps &
  Omit<InputHTMLAttributes<HTMLInputElement>, "id" | "aria-invalid"> & {
    /** Однорядкове поле (за замовчуванням). */
    multiline?: false;
  };

type TextareaFieldProps = FieldOwnProps &
  Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "id" | "aria-invalid"> & {
    /** Багаторядкове поле (`<textarea>`), наприклад для повідомлення. */
    multiline: true;
  };

export type FormFieldProps = InputFieldProps | TextareaFieldProps;

const control =
  "w-full rounded-control border bg-canvas px-4 py-3 font-body text-menu text-ink " +
  "transition-colors duration-200 ease-out motion-reduce:transition-none placeholder:text-ink-muted " +
  "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-focus-ring " +
  "disabled:cursor-not-allowed disabled:border-line disabled:bg-surface disabled:text-ink-muted " +
  "aria-invalid:border-danger " +
  "not-aria-invalid:border-ink-muted not-aria-invalid:not-disabled:hover:border-ink";

function ErrorIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      className="size-4 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    >
      <circle cx="8" cy="8" r="6.5" />
      <path d="M8 4.5v4" />
      <path d="M8 11.25v.01" />
    </svg>
  );
}

/**
 * Текстове поле форми з підписом над ним, однорядкове або багаторядкове.
 * Стани: default, hover, focus, заповнене, помилка, disabled.
 * Помилка зв'язана з полем через aria-describedby.
 */
export function FormField(props: FormFieldProps) {
  const t = useDictionary().form;
  const generatedId = useId();
  const id = props.id || generatedId;
  const errorId = `${id}-error`;
  const hasError = Boolean(props.error);
  const hintId = `${id}-hint`;
  const hasHint = Boolean(props.hint) && !hasError;
  const messageId = hasError ? errorId : hasHint ? hintId : undefined;

  const shared = {
    id,
    "aria-invalid": hasError || undefined,
    "aria-describedby": messageId ?? props["aria-describedby"],
    className: `${control} ${props.className ?? ""}`.trim(),
  };

  let field;
  if (props.multiline) {
    // label, error, hint і multiline не є атрибутами поля, тому відокремлюємо їх.
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { label: _label, error: _error, hint: _hint, multiline: _multiline, rows = 4, ...rest } = props;
    field = <textarea {...rest} {...shared} rows={rows} />;
  } else {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { label: _label, error: _error, hint: _hint, multiline: _multiline, type = "text", ...rest } = props;
    field = <input {...rest} {...shared} type={type} />;
  }

  return (
    <div className="flex w-full flex-col gap-2">
      <label htmlFor={id} className="font-body text-menu text-ink">
        {props.label}
      </label>
      {field}
      {hasHint ? (
        <p id={hintId} className="font-body text-card-caption text-ink-muted">
          {props.hint}
        </p>
      ) : null}
      {hasError ? (
        <p
          id={errorId}
          className="flex items-center gap-2 font-body text-card-caption text-danger"
        >
          <ErrorIcon />
          <span>
            <span className="sr-only">{t.errorPrefix} </span>
            {props.error}
          </span>
        </p>
      ) : null}
    </div>
  );
}
