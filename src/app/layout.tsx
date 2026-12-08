import type { Metadata } from "next";
import { SiteFooter } from "@/components/SiteFooter/SiteFooter";
import { Header } from "@/components/sections/Header";
import { golos } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Наталія Рашевська — UX/UI дизайнерка",
  description: "Портфоліо UX/UI дизайнерки Наталії Рашевської",
};

/*
  Спільне для всіх сторінок (docs/layout.md): шапка, футер і обгортка.
  Бічні відступи, ширину контенту й відстані між секціями задає лише цей файл.
*/
const sectionGap =
  "flex flex-col gap-section md:gap-section-md lg:gap-section-lg xl:gap-section-xl";
const sidePadding = "px-4 md:px-8 lg:px-10 xl:px-20";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="uk"
      className={`${golos.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-canvas font-body text-brand-chestnut">
        <div className="overflow-x-clip">
          {/* Sticky-шапка без власного фону: контент прокручується під скляною пілюлею (.pearl-glass-nav,
              розмиття фону); межі ті самі, що й у сторінки. */}
          <div className={`sticky top-0 z-10 ${sidePadding}`}>
            <div className="mx-auto w-full max-w-page">
              <Header />
            </div>
          </div>
          <div className={sidePadding}>
            {/* До Hero від нижнього краю пілюлі: 24/32/40/48 (16 дає відступ самої шапки). */}
            <div className="mx-auto w-full max-w-page pt-2 pb-section md:pt-4 md:pb-section-md lg:pt-6 lg:pb-section-lg xl:pt-8 xl:pb-section-xl">
              <div className={sectionGap}>
                {children}
                <SiteFooter />
              </div>
            </div>
          </div>
        </div>
      </body>
    </html>
  );
}
