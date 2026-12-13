import type { Metadata } from "next";
import { SiteShell } from "../SiteShell";
import "../globals.css";

export const metadata: Metadata = {
  title: "Наталія Рашевська — UX/UI дизайнерка",
  description: "Портфоліо UX/UI дизайнерки Наталії Рашевської",
};

// Root layout публічного сайту. Розмітка — у SiteShell.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell>{children}</SiteShell>;
}
