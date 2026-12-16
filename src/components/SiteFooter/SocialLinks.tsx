import { getDictionary, type Locale } from "@/i18n";
import { Logo } from "@/components/InfoTag/infoIcons";
import { socialLinks } from "@/components/sections/contactLinks";
import "./SiteFooter.css";

const focus =
  "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-focus-ring";

/**
 * Іконки соцмереж у круглих скляних обрамленнях (`.footer-social` у `SiteFooter.css`):
 * спільні для футера й сторінки /contact, щоб вигляд, розмір і анімація не дублювались.
 * Дані: `socialLinks` з `contactLinks.ts`.
 */
export function SocialLinks({ className = "", locale = "uk" }: { className?: string; locale?: Locale }) {
  const t = getDictionary(locale).social;
  return (
    <ul className={`flex flex-wrap gap-3 ${className}`.trim()} aria-label={t.list}>
      {socialLinks.map((item) => (
        <li key={item.id}>
          <a
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`footer-social ${focus}`}
          >
            <Logo name={item.id} className="size-5" />
            <span className="sr-only">{item.label} {t.newTab}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
