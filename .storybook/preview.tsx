import type { Preview } from "@storybook/nextjs-vite";
import "../src/app/globals.css";
import { golos } from "../src/app/fonts";

// Документація (MDX) не проходить через декоратори. Токени --font-body/--font-heading
// оголошені на :root, тож змінні шрифтів ставимо на <html>, як це робить layout сайту.
if (typeof document !== "undefined") {
  document.documentElement.classList.add(golos.variable);
}

const preview: Preview = {
  decorators: [
    (Story) => (
      <div
        className={`${golos.variable} bg-canvas font-body text-ink`}
      >
        <Story />
      </div>
    ),
  ],
  parameters: {
    viewport: {
      options: {
        desktop1440: { name: "Desktop 1440", styles: { width: "1440px", height: "900px" }, type: "desktop" },
        tablet768: { name: "Tablet 768", styles: { width: "768px", height: "1024px" }, type: "tablet" },
        laptop1024: { name: "Laptop 1024", styles: { width: "1024px", height: "768px" }, type: "desktop" },
        mobile375: { name: "Mobile 375", styles: { width: "375px", height: "812px" }, type: "mobile" },
      },
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
};

export default preview;
