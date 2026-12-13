import type { Metadata } from "next";
import ogDefault from "@/assets/og-default.jpg";

/*
  Метадані сторінок: title, description і Open Graph. `metadataBase` задає root layout,
  тож адреси картинок і canonical у коді лишаються відносними.
*/
export const SITE_URL = "https://design-flow-portfolio-two.vercel.app";
export const SITE_NAME = "Наталія Рашевська — UX/UI дизайнерка";

type PageSeo = {
  title: string;
  description: string;
  /** Адреса сторінки від кореня сайту. */
  path: string;
  /** Картинка 1200×630 (JPG або PNG); без неї — загальна картинка сайту. */
  image?: { url: string; alt: string };
};

export function pageMetadata({ title, description, path, image }: PageSeo): Metadata {
  const picture = {
    url: image?.url ?? ogDefault.src,
    alt: image?.alt ?? SITE_NAME,
    width: 1200,
    height: 630,
  };

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE_NAME,
      locale: "uk_UA",
      type: "website",
      images: [picture],
    },
    twitter: { card: "summary_large_image", title, description, images: [picture] },
  };
}
