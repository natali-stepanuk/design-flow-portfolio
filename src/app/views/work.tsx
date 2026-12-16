import { WorkList } from "@/components/sections/WorkList";
import type { Metadata } from "next";
import { getDictionary, type Locale } from "@/i18n";
import { pageMetadata } from "../seo";

export function workMetadata(locale: Locale): Metadata {
  const t = getDictionary(locale).work;
  return pageMetadata({ locale, title: t.metaTitle, description: t.metaDescription, path: "/work" });
}

// Спільне для `/work` і `/en/work`; шапка, футер, бічні відступи й ширина — у SiteShell.tsx.
export function WorkView({ locale }: { locale: Locale }) {
  return (
    <main>
      <WorkList locale={locale} />
    </main>
  );
}
