import { readFile } from "node:fs/promises";
import path from "node:path";
import Markdoc, { type Config, type Node, type RenderableTreeNode } from "@markdoc/markdoc";
import { imageSize } from "./imageSize.mjs";

/** Власні розміри зображення з `public` за його адресою на сайті. */
export async function publicImageSize(src: string) {
  const bytes = await readFile(path.join(process.cwd(), "public", decodeURIComponent(src)));
  const size = imageSize(bytes);
  if (!size) throw new Error(`Не вдалося визначити розміри зображення ${src}`);
  return size;
}

/*
  Текст кейсу (Markdoc) → дерево для рендеру. Порядок блоків зберігається.
  Для кожного зображення дописуються власні width і height, щоб сторінка показала
  його без обрізання. Абзац з одним зображенням не загортається в <p>.
*/
export async function renderableContent(node: Node): Promise<RenderableTreeNode> {
  const sizes = new Map<string, { width: number; height: number }>();
  for (const child of node.walk()) {
    if (child.type !== "image") continue;
    const src = String(child.attributes.src);
    sizes.set(src, await publicImageSize(src));
  }

  const config: Config = {
    nodes: {
      // Кореневий <article> Markdoc замінено: сторінка має власну обгортку.
      document: { render: "div" },
      paragraph: {
        transform(paragraph, cfg) {
          const children = paragraph.transformChildren(cfg);
          const onlyImages = [...paragraph.walk()].every((n) =>
            ["inline", "image", "softbreak"].includes(n.type),
          );
          return onlyImages ? children : new Markdoc.Tag("p", {}, children);
        },
      },
      heading: {
        transform(heading, cfg) {
          // H1 на сторінці — назва кейсу, тому заголовки тексту починаються з H2.
          const level = Math.min(Math.max(Number(heading.attributes.level), 2), 4);
          return new Markdoc.Tag(`h${level}`, {}, heading.transformChildren(cfg));
        },
      },
      image: {
        transform(image) {
          const src = String(image.attributes.src);
          return new Markdoc.Tag("CaseImage", {
            src,
            alt: image.attributes.alt,
            ...sizes.get(src),
          });
        },
      },
    },
  };

  // Звичайні об'єкти замість класів, щоб результат можна було кешувати ("use cache").
  return JSON.parse(JSON.stringify(Markdoc.transform(node, config)));
}
