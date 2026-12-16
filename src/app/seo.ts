import type { Metadata } from "next";
import ogDefaultEn from "@/assets/og-default-en.jpg";
import ogDefault from "@/assets/og-default.jpg";
import { getDictionary, localePath, type Locale } from "@/i18n";

/*
  Метадані сторінок: title, description і Open Graph. `metadataBase` задає root layout,
  тож адреси картинок і canonical у коді лишаються відносними.
*/
export const SITE_URL = "https://design-flow-portfolio-two.vercel.app";
export const SITE_NAME = getDictionary("uk").siteName;

const OG = {
  uk: { locale: "uk_UA", image: ogDefault },
  en: { locale: "en_US", image: ogDefaultEn },
} as const;

type PageSeo = {
  title: string;
  description: string;
  /** Українська адреса сторінки від кореня сайту; англійська будується з неї. */
  path: string;
  locale?: Locale;
  /** Чи є ця сторінка англійською; без перекладу посилань на іншу мову немає. */
  translated?: boolean;
  /** Картинка 1200×630 (JPG або PNG); без неї — загальна картинка сайту. */
  image?: { url: string; alt: string };
};

export function pageMetadata({ title, description, path, locale = "uk", translated = true, image }: PageSeo): Metadata {
  const siteName = getDictionary(locale).siteName;
  const picture = {
    url: image?.url ?? OG[locale].image.src,
    alt: image?.alt ?? siteName,
    width: 1200,
    height: 630,
  };
  const url = localePath(locale, path);

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: translated ? { uk: path, en: localePath("en", path), "x-default": path } : undefined,
    },
    openGraph: {
      title,
      description,
      url,
      siteName,
      locale: OG[locale].locale,
      alternateLocale: translated ? OG[locale === "uk" ? "en" : "uk"].locale : undefined,
      type: "website",
      images: [picture],
    },
    twitter: { card: "summary_large_image", title, description, images: [picture] },
  };
}
