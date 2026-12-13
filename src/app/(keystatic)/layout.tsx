import type { Metadata } from "next";
import { notFound } from "next/navigation";

/*
  Окремий root layout адмінки: без шапки, футера, шрифту й globals.css публічного сайту.
*/
export const metadata: Metadata = {
  title: "Keystatic — admin",
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  // Локальний режим пише файли на диск і не має входу, тому поза `npm run dev` адмінки немає.
  if (process.env.NODE_ENV === "production") notFound();

  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
