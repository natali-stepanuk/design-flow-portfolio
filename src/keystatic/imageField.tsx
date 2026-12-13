import { fields } from "@keystatic/core";
import { imageSize } from "./imageSize.mjs";

/*
  fields.image приймає будь-яке зображення, тому формат (і за потреби точний розмір)
  перевіряємо тут: помилка видна під полем і не дає зберегти запис.
*/
type ImageRules = {
  extensions: string[];
  formatError: string;
  size?: { width: number; height: number };
};

export function checkedImage(
  options: {
    label: string;
    description: string;
    directory: string;
    publicPath: string;
  },
  { extensions, formatError, size }: ImageRules,
) {
  const field = fields.image({ ...options, validation: { isRequired: true } });

  function problem(value: { data: Uint8Array; extension: string } | null) {
    if (!value) return undefined;
    if (!extensions.includes(value.extension)) return formatError;
    if (size) {
      const actual = imageSize(value.data);
      if (!actual || actual.width !== size.width || actual.height !== size.height) {
        const got = actual ? ` This file is ${actual.width}×${actual.height}.` : "";
        return `${options.label} must be exactly ${size.width}×${size.height} px.${got}`;
      }
    }
    return undefined;
  }

  return {
    ...field,
    validate(value: Parameters<typeof field.validate>[0]) {
      const checked = field.validate(value);
      const message = problem(value);
      if (message) throw new Error(message);
      return checked;
    },
    Input(props: Parameters<typeof field.Input>[0]) {
      const message = problem(props.value);
      return (
        <div>
          <field.Input {...props} />
          {message && (
            <p role="alert" style={{ margin: "8px 0 0", color: "#c4162a" }}>
              {message}
            </p>
          )}
        </div>
      );
    },
  };
}
