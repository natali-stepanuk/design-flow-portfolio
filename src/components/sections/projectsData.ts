import type { PresentationFolderProps } from "@/components/PresentationFolder/PresentationFolder";
import screen1 from "@/assets/projects/alerio-screen-1.webp";
import screen2 from "@/assets/projects/alerio-screen-2.webp";
import screen3 from "@/assets/projects/alerio-screen-3.webp";
import realEstateHome from "@/assets/projects/real-estate-site.webp";
import realEstateDashboard from "@/assets/projects/real-estate-moderator-dashboard.webp";
import realEstateProfile from "@/assets/projects/real-estate-realtor-profile.webp";
import prestigeHome from "@/assets/projects/prestige-time-site.webp";
import prestigeCollection from "@/assets/projects/prestige-time-collection.webp";
import prestigeProduct from "@/assets/projects/prestige-time-product.webp";

export const ALERIO_URL = "https://www.behance.net/gallery/252546013/Alerio-UXUI-Design-for-a-Food-Allergy-Management-App";
export const REAL_ESTATE_URL = "https://www.behance.net/gallery/236368861/Real-estate-site-Created-for-the-person-Moderator";
export const PRESTIGE_TIME_URL = "https://www.behance.net/gallery/259947747/Prestige-Time-Luxury-Watch-Website-UXUI";

/** Дані секції «Мої проєкти» (docs/homepage.md, розділ 2а). Справжні макети: Alerio (екрани застосунку), Real Estate (кейс на Behance, Figma), Prestige Time (знімки зібраного сайту). */
export const featuredProjects: Record<
  "alerio" | "realEstate" | "prestige",
  // `caseSlug`: адреса кейсу `/work/<slug>`; кнопка з'являється лише для опублікованого (FeaturedProjects).
  PresentationFolderProps & { caseSlug: string }
> = {
  alerio: {
    title: "Alerio",
    caseSlug: "alerio",
    caption: "UX/UI-дизайн мобільного застосунку",
    description: "Застосунок для людей з харчовими алергіями: сканує страву або штрих-код і одразу показує алергени.",
    kind: "mobile",
    tone: "peach",
    behanceUrl: ALERIO_URL,
    slides: [
      { src: screen1, caption: "Сканер: наведіть камеру на страву або штрих-код", alt: "Екран «Сканер» застосунку Alerio: камера націлена на бургер, внизу меню з вкладками" },
      { src: screen2, caption: "Результат: знайдено алерген, арахіс у салаті", alt: "Екран «Результат сканування»: попередження «Знайдено алерген» і горіх арахіс у складі салату" },
      { src: screen3, caption: "Результат: продукт безпечний, можна додати в щоденник", alt: "Екран «Результат сканування»: крем-суп безпечний, кнопки «Додати в щоденник» і «На головну»" },
    ],
  },
  realEstate: {
    title: "Real Estate",
    caseSlug: "real-estate",
    caption: "UX/UI-дизайн вебсайту",
    description: "Вебсайт нерухомості «My Home» для покупців, ріелторів і модераторів: пошук, кабінет модератора й профілі агентів.",
    kind: "browser",
    tone: "sage",
    behanceUrl: REAL_ESTATE_URL,
    slides: [
      {
        src: realEstateHome,
        caption: "Головна: велике фото, рядок пошуку нерухомості, вибір міста, розділи «Продаж», «Оренда», «Подобово» і вхід.",
        alt: "Головна сторінка сайту нерухомості «My Home»: заголовок «Find your dream home», рядок пошуку на фото будинку",
      },
      {
        src: realEstateDashboard,
        caption: "Дашборд модератора: показники за типами нерухомості, графік доходів і витрат, меню розділів: агенції, ріелтори, власники, оголошення, скарги, чат.",
        alt: "Дашборд модератора: чотири картки з показниками, графік «Real estate» і бічне меню",
      },
      {
        src: realEstateProfile,
        caption: "Профіль ріелтора: фото, контакти, досвід і мови, форма звʼязку з агентом, карта та список його оголошень.",
        alt: "Профіль ріелтора Stepan Petrenko: контакти, форма звʼязку, карта Києва та три його оголошення про продаж квартир",
      },
    ],
  },
  prestige: {
    title: "Prestige Time",
    caseSlug: "prestige-time",
    caption: "Дизайн інтернет-магазину",
    description: "Сайт бренду годинників з колекцією The Six Hours: від першого враження до запису на консультацію.",
    kind: "browser",
    tone: "gold",
    behanceUrl: PRESTIGE_TIME_URL,
    slides: [
      {
        src: prestigeHome,
        caption: "Головна: перший екран бренду з гаслом «Time worth keeping.», запис на консультацію і перехід до колекції.",
        alt: "Головна сторінка Prestige Time: золотий годинник на чорному тлі, заголовок «Time worth keeping.» і кнопки «Консультація» та «Переглянути колекцію»",
      },
      {
        src: prestigeCollection,
        caption: "Колекція: шість моделей The Six Hours, фільтр «Усі / Для нього / Для неї», картки з матеріалом і розміром.",
        alt: "Сторінка колекції The Six Hours: фільтри та картки годинників Alba, Meridian і Aurea",
      },
      {
        src: prestigeProduct,
        caption: "Сторінка годинника Alba: галерея, опис, характеристики й кнопка запису на консультацію.",
        alt: "Сторінка годинника Alba: велике фото, мініатюри галереї, характеристики та кнопка «Записатися на консультацію»",
      },
    ],
  },
};
