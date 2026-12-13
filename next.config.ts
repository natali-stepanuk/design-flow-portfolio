import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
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
