import { existsSync, readdirSync, readFileSync } from "node:fs";
import type { NextConfig } from "next";

/*
  Адреси опублікованих кейсів (draft вимкнено) на момент збірки.
*/
function publishedSlugs(locale: "uk" | "en" = "uk") {
  const dir = "src/content/work";
  if (!existsSync(dir)) return [];
  return readdirSync(dir).filter((slug) => {
    const file = `${dir}/${slug}/index.mdoc`;
    if (!existsSync(file)) return false;
    const frontmatter = readFileSync(file, "utf8").split(/^---\s*$/m)[1] ?? "";
    // Англійською кейс є лише з перекладом (повноту перевіряє src/keystatic/localize.ts).
    if (locale === "en" && !/^titleEn:\s*\S/m.test(frontmatter)) return false;
    return !/^draft:\s*true\s*$/m.test(frontmatter);
  });
}

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // GitHub App повертає на 127.0.0.1, тому локальну адмінку відкривають саме за цією адресою.
  allowedDevOrigins: ["127.0.0.1"],
  // Два root layout (сайт і адмінка), тому 404 — окремий app/global-not-found.tsx.
  experimental: {
    globalNotFound: true,
  },
  // Next.js не віддає index.html з public для адреси /storybook/ (знімає
  // слеш наприкінці й дає 404), тому ведемо на файл напряму.
  async redirects() {
    return [
      {
        source: "/storybook",
        destination: "/storybook/index.html",
        permanent: false,
      },
    ];
  },
  /*
    Чернетки й невідомі адреси /work/… мають віддавати статус 404. З cacheComponents
    notFound() на сторінці лишає статус 200, тому такі адреси ведуться на неіснуючу
    ще до рендеру. У dev правило вимкнене: нові кейси з адмінки видно без перезапуску.
  */
  async rewrites() {
    if (process.env.NODE_ENV === "development") return [];
    const published = publishedSlugs().join("|") || "__none__";
    const translated = publishedSlugs("en").join("|") || "__none__";
    return {
      beforeFiles: [
        {
          source: `/work/:slug((?!(?:${published})$)[^/]+)`,
          // З cookie Draft Mode запит доходить до сторінки: чернетку вона віддає лише автору.
          missing: [{ type: "cookie" as const, key: "__prerender_bypass" }],
          destination: "/work-not-found",
        },
        {
          source: `/en/work/:slug((?!(?:${translated})$)[^/]+)`,
          missing: [{ type: "cookie" as const, key: "__prerender_bypass" }],
          destination: "/work-not-found",
        },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
