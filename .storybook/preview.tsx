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
