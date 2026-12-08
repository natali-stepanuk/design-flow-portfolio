import Image from "next/image";
import mark from "@/assets/brand/logo-mark.webp";

export interface BrandMarkProps {
  /**
   * Розмір знака: `header` — у шапці поруч з ім'ям (44 px, від 768 — 52 px,
   * не вищий за два рядки логотипу); `display` — 128 px для показу знака окремо.
   */
  size?: "header" | "display";
  /**
   * Опис для скрінрідера. Порожній (за замовчуванням), коли поруч є ім'я
   * і знак лише декоративний, як у `Logo`.
   */
  alt?: string;
  /** Пріоритетне завантаження: `true` у шапці (перший екран). */
  priority?: boolean;
}

const sizes = {
  header: { className: "size-11 md:size-13", sizes: "52px" },
  display: { className: "size-32", sizes: "128px" },
} as const;

/**
 * Фірмовий знак: скляна літера N (затверджений логотип авторки, 2026-12-08).
 * Самостійний фірмовий акцент: кольори, скло, відблиски й тіні оригіналу не
 * підганяються під палітру сайту. Файл `logo-mark.webp` — прозора версія
 * оригіналу `src/assets/brand/logo-original.webp` (джерело `logo-mark.png`).
 */
export function BrandMark({
  size = "header",
  alt = "",
  priority = false,
}: BrandMarkProps) {
  const s = sizes[size];
  return (
    <Image
      src={mark}
      alt={alt}
      priority={priority}
      sizes={s.sizes}
      draggable={false}
      className={`${s.className} shrink-0 select-none`}
    />
  );
}
