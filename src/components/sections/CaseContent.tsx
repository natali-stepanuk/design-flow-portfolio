import * as React from "react";
import Markdoc, { type RenderableTreeNode } from "@markdoc/markdoc";
import { Lightbox } from "../Lightbox/Lightbox";

function CaseImage({ src, alt, width, height }: { src: string; alt: string; width: number; height: number }) {
  return (
    <Lightbox
      src={src}
      alt={alt}
      width={width}
      height={height}
      sizes="(min-width: 1280px) 1280px, 100vw"
      className="h-auto w-full rounded-card shadow-glass-card"
    />
  );
}

// Стилі тексту кейсу задаються на обгортці: вміст приходить із Markdoc без класів.
const prose =
  "flex flex-col gap-4 md:gap-6 text-lead text-brand-chestnut " +
  "[&>div]:contents [&_p]:max-w-text [&_ul]:max-w-text [&_ol]:max-w-text " +
  "[&_ul]:list-disc [&_ol]:list-decimal [&_ul]:pl-6 [&_ol]:pl-6 " +
  "[&_h2]:pt-4 [&_h2]:font-heading [&_h2]:text-h2 md:[&_h2]:text-h2-md lg:[&_h2]:text-h2-lg xl:[&_h2]:text-h2-xl [&_h2]:text-ink " +
  "[&_h3]:font-heading [&_h3]:text-h3 lg:[&_h3]:text-h3-lg [&_h3]:text-ink " +
  // Жирний, виділений у заголовку в адмінці, не має робити його важчим за дизайн-систему.
  "[&_h2_strong]:font-semibold [&_h3_strong]:font-semibold " +
  "[&_a]:underline [&_a]:underline-offset-4";

/** Текст кейсу: заголовки, абзаци й зображення в тому порядку, як в адмінці. */
export function CaseContent({ content }: { content: RenderableTreeNode }) {
  return <div className={prose}>{Markdoc.renderers.react(content, React, { components: { CaseImage } })}</div>;
}
