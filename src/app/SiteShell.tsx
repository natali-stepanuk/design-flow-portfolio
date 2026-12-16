import { PageTransition } from "@/components/PageTransition/PageTransition";
import { PauseOffscreenAnimations } from "@/components/PauseOffscreenAnimations/PauseOffscreenAnimations";
import { SiteFooter } from "@/components/SiteFooter/SiteFooter";
import { Header } from "@/components/sections/Header";
import { draftMode } from "next/headers";
import type { Locale } from "@/i18n";
import { LocaleProvider } from "@/i18n/LocaleProvider";
import { PathLocaleProvider, PathLocaleSwitch } from "@/i18n/PathLocale";
import { getPublishedWorks } from "@/keystatic/reader";
import { golos } from "./fonts";

/*
  Спільне для всіх сторінок сайту (docs/layout.md): <html>, шапка, футер і обгортка.
  Бічні відступи, ширину контенту й відстані між секціями задає лише цей файл.
  Його використовують root layout сайту `(site)/layout.tsx` і `global-not-found.tsx`.
  Адмінка `/keystatic` має власний root layout і цього файлу не бачить.
*/
const sectionGap =
  "flex flex-col gap-section md:gap-section-md lg:gap-section-lg xl:gap-section-xl";
const sidePadding = "px-4 md:px-8 lg:px-10 xl:px-20";

export async function SiteShell({
  children,
  locale = "uk",
  notFound = false,
}: {
  children: React.ReactNode;
  locale?: Locale;
  /* Глобальна 404: мову визначає адреса в браузері (src/i18n/PathLocale.tsx). */
  notFound?: boolean;
}) {
  /* Для перемикача мов: кейси без перекладу не мають англійської сторінки. У Preview видно й неповні. */
  const translatedCases =
    notFound || (await draftMode()).isEnabled
      ? undefined
      : (await getPublishedWorks("en")).map(({ slug }) => slug);
  const Provider = notFound ? PathLocaleProvider : LocaleProvider;

  return (
    <html
      lang={locale}
      className={`${golos.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-canvas font-body text-brand-chestnut">
        <Provider locale={locale}>
        <PauseOffscreenAnimations />
        <div className="overflow-x-clip">
          {/* Sticky-шапка без власного фону: контент прокручується під скляною пілюлею (.pearl-glass-nav,
              розмиття фону); межі ті самі, що й у сторінки. */}
          <div className={`sticky top-0 z-10 ${sidePadding}`}>
            <div className="mx-auto w-full max-w-page">
              <Header translatedCases={translatedCases} notFound={notFound} />
            </div>
          </div>
          <div className={sidePadding}>
            {/* До Hero від нижнього краю пілюлі: 24/32/40/48 (16 дає відступ самої шапки). */}
            <div className="mx-auto w-full max-w-page pt-2 pb-section md:pt-4 md:pb-section-md lg:pt-6 lg:pb-section-lg xl:pt-8 xl:pb-section-xl">
              <div className={sectionGap}>
                <PageTransition>{children}</PageTransition>
                {notFound ? (
                  <PathLocaleSwitch uk={<SiteFooter />} en={<SiteFooter locale="en" />} />
                ) : (
                  <SiteFooter locale={locale} />
                )}
              </div>
            </div>
          </div>
        </div>
        </Provider>
      </body>
    </html>
  );
}
