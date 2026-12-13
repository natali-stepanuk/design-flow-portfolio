import type { Metadata } from "next";

/*
  Окремий root layout адмінки: без шапки, футера, шрифту й globals.css публічного сайту.
*/
export const metadata: Metadata = {
  title: "Keystatic — admin",
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
