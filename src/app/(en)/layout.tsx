import type { Metadata } from "next";
import { PreviewBanner } from "@/components/sections/PreviewBanner";
import { ScrollFade } from "@/components/ScrollFade/ScrollFade";
import { getDictionary } from "@/i18n";
import { SITE_URL } from "../seo";
import { SiteShell } from "../SiteShell";
import "../globals.css";
import "../page-transition.css";
import "../fade-in.css";

const t = getDictionary("en");

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: t.siteName,
  description: t.siteDescription,
};

// Root layout англійської версії (`/en`); від `(site)` відрізняється лише мовою.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <SiteShell locale="en">
      {children}
      <PreviewBanner />
      <ScrollFade />
    </SiteShell>
  );
}
