import type { Metadata } from "next";
import { SiteShell } from "./SiteShell";
import "./globals.css";

/*
  404 для невідомих адрес. Root layout-ів два (сайт і адмінка), тому спільного 404 з layout
  немає: ця сторінка сама рендерить оболонку сайту (experimental.globalNotFound у next.config.ts).
  Вміст і стилі дослівно повторюють стандартну 404 Next.js, яка була на сайті раніше,
  щоб вигляд не змінився. Це не стиль дизайн-системи.
*/
export const metadata: Metadata = {
  title: "404: This page could not be found.",
  description: "Портфоліо UX/UI дизайнерки Наталії Рашевської",
};

const defaultStyles = `body{color:#000;background:#fff;margin:0}.next-error-h1{border-right:1px solid rgba(0,0,0,.3)}@media (prefers-color-scheme:dark){body{color:#fff;background:#000}.next-error-h1{border-right:1px solid rgba(255,255,255,.3)}}`;

export default function GlobalNotFound() {
  return (
    <SiteShell notFound>
      <div
        style={{
          fontFamily:
            'system-ui,"Segoe UI",Roboto,Helvetica,Arial,sans-serif,"Apple Color Emoji","Segoe UI Emoji"',
          height: "100vh",
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div>
          <style dangerouslySetInnerHTML={{ __html: defaultStyles }} />
          <h1
            className="next-error-h1"
            style={{
              display: "inline-block",
              margin: "0 20px 0 0",
              padding: "0 23px 0 0",
              fontSize: 24,
              fontWeight: 500,
              verticalAlign: "top",
              lineHeight: "49px",
            }}
          >
            404
          </h1>
          <div style={{ display: "inline-block" }}>
            <h2 style={{ fontSize: 14, fontWeight: 400, lineHeight: "49px", margin: 0 }}>
              This page could not be found.
            </h2>
          </div>
        </div>
      </div>
    </SiteShell>
  );
}
