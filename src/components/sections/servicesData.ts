import type { ServiceIconName } from "../ServiceCard/serviceIcons";

/* Тексти секції «Послуги» (docs/homepage.md, розділ 3). */

export type Service = { title: string; text: string; icon: ServiceIconName };

export const SERVICES_TITLE = "Чим можу допомогти вашому бізнесу";
export const SERVICES_LEAD =
  "Створюю дизайн, який поєднує естетику, зручність та потреби вашого бізнесу";
export const SERVICES_CTA_TEXT = "Маєте ідею? Давайте обговоримо її!";

export const services: Service[] = [
  { icon: "landing", title: "Лендінги", text: "Дизайн односторінкових сайтів для презентації продуктів, послуг і брендів." },
  { icon: "site", title: "Дизайн сайтів", text: "Сучасні адаптивні інтерфейси з продуманою структурою та зручною навігацією." },
  { icon: "mobile", title: "Мобільні застосунки", text: "Зручні мобільні інтерфейси, орієнтовані на потреби користувачів." },
  { icon: "redesign", title: "Редизайн", text: "Оновлення дизайну, структури та зручності наявних сайтів і застосунків." },
  { icon: "social", title: "Дизайн для соцмереж", text: "Рекламні банери, дописи, каруселі та Stories у стилі вашого бренду." },
  { icon: "slides", title: "Дизайн презентацій", text: "Візуальне оформлення презентацій для бізнесу, продуктів та послуг." },
];
