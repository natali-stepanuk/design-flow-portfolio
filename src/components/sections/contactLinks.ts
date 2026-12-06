/* Підтверджені контакти (docs/plan.html) і спільний вигляд посилань: контакти, футер. */
export const EMAIL = "rasevskaanatala@gmail.com";
export const BEHANCE_URL = "https://www.behance.net/07a5c1f1";

/*
  Єдине джерело контактних даних: футер (SiteFooter), надалі й /contact.
  Телефон: показуваний текст і адреси tel / WhatsApp беруться з одного номера.
*/
export const PHONE_DISPLAY = "+380 97 554 24 54";
export const PHONE_HREF = "tel:+380975542454";
export const TELEGRAM_URL = "https://t.me/natali_rashevskaya";
export const WHATSAPP_URL = "https://wa.me/380975542454";
export const LINKEDIN_URL = "https://www.linkedin.com/in/natali-rashevska-733282230/";

export type SocialId = "telegram" | "whatsapp" | "linkedin" | "behance";

/** Соцмережі в порядку показу; `id` збігається з іменем логотипа в infoIcons. */
export const socialLinks: { id: SocialId; label: string; href: string }[] = [
  { id: "telegram", label: "Telegram", href: TELEGRAM_URL },
  { id: "whatsapp", label: "WhatsApp", href: WHATSAPP_URL },
  { id: "linkedin", label: "LinkedIn", href: LINKEDIN_URL },
  { id: "behance", label: "Behance", href: BEHANCE_URL },
];

export const linkClass =
  "inline-flex w-fit items-center rounded-control py-3 text-menu text-accent-text underline " +
  "hover:no-underline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-focus-ring";
