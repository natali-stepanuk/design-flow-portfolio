/**
 * «Привид» марки: копія зображення, що летить за курсором поза будь-яким перетвореним предком
 * (position: fixed у body), тому не обрізається блоком і не залежить від обертання конверта.
 * Використовують і ряд марок, і марки на конверті (docs/contact.md, «Марки»).
 */
export interface StampPoint {
  x: number;
  y: number;
  width: number;
}

export interface StampGhost {
  /** Зсув відносно початкового положення, px. */
  move: (dx: number, dy: number) => void;
  /** Поточний центр і ширина на екрані. */
  point: () => StampPoint;
  /** Пружно летить до точки й зникає (повернення до стопочки). */
  flyTo: (target: StampPoint, ms: number) => Promise<void>;
  remove: () => void;
}

export function createGhost(
  source: HTMLImageElement,
  center: { x: number; y: number },
  rotation = 0,
): StampGhost {
  const width = source.offsetWidth;
  const height = source.offsetHeight;
  const el = document.createElement("img");
  el.src = source.currentSrc || source.src;
  el.alt = "";
  el.draggable = false;
  el.className = "stamp-ghost";
  el.style.left = `${center.x - width / 2}px`;
  el.style.top = `${center.y - height / 2}px`;
  el.style.width = `${width}px`;
  el.style.height = `${height}px`;
  el.style.rotate = `${rotation}deg`;
  document.body.appendChild(el);

  let dx = 0;
  let dy = 0;
  return {
    move(x, y) {
      dx = x;
      dy = y;
      el.style.translate = `${x}px ${y}px`;
    },
    point() {
      return { x: center.x + dx, y: center.y + dy, width };
    },
    async flyTo(target, ms) {
      // prefers-reduced-motion: марка не летить, копія зникає одразу (стан від цього не залежить).
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        el.remove();
        return;
      }
      const animation = el.animate(
        [
          { translate: `${dx}px ${dy}px`, scale: 1.12, opacity: 1 },
          {
            translate: `${target.x - center.x}px ${target.y - center.y}px`,
            scale: target.width / width,
            opacity: 1,
            offset: 0.85,
          },
          {
            translate: `${target.x - center.x}px ${target.y - center.y}px`,
            scale: target.width / width,
            opacity: 0,
          },
        ],
        { duration: ms, easing: "cubic-bezier(0.34, 1.15, 0.64, 1)", fill: "forwards" },
      );
      try {
        await animation.finished;
      } catch {
        /* скасовано */
      }
      el.remove();
    },
    remove() {
      el.remove();
    },
  };
}
