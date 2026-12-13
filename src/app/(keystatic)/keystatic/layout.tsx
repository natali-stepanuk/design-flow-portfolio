import { Suspense } from "react";
import KeystaticApp from "./KeystaticApp";

/*
  Увесь інтерфейс малює KeystaticApp. Він читає адресу в браузері, тому з cacheComponents
  потребує Suspense; children (порожня сторінка) рендеримо, щоб Next бачив увесь маршрут.
*/
export default function KeystaticLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Suspense>
        <KeystaticApp />
      </Suspense>
      {children}
    </>
  );
}
