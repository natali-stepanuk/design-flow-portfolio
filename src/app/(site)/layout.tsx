import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "../seo";
import { PreviewBanner } from "@/components/sections/PreviewBanner";
import { SiteShell } from "../SiteShell";
import "../globals.css";
import "../page-transition.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  description: "Портфоліо UX/UI дизайнерки Наталії Рашевської",
};

// Root layout публічного сайту. Розмітка — у SiteShell.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <SiteShell>
      {children}
      <PreviewBanner />
    </SiteShell>
  );
}
