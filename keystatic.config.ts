import { collection, config, fields } from "@keystatic/core";
import { checkedImage } from "./src/keystatic/imageField";
import {
  OG_HEIGHT,
  OG_WIDTH,
  SLUG_PATTERN,
  SUMMARY_MAX,
  SUMMARY_PATTERN,
  TAGS_MAX,
  TAGS_MIN,
} from "./src/keystatic/rules.mjs";

/*
  Keystatic у режимі GitHub: вхід через GitHub App, збереження в адмінці — це коміт у репозиторій.
  Ключі (KEYSTATIC_*) лежать у `.env` локально і в змінних середовища Vercel (docs/content.md).
  Підписи й підказки англійською. Правила, яких адмінка перевірити не може (унікальний order,
  зображення в тексті), перевіряє scripts/check-content.mjs під час збірки.
*/
const IMAGES_DIR = "public/images/work";
const IMAGES_URL = "/images/work/";

const webp = {
  extensions: ["webp"],
  formatError: "Use a WebP file (.webp).",
};

export default config({
  storage: { kind: "github", repo: "natali-stepanuk/design-flow-portfolio" },
  collections: {
    work: collection({
      label: "Work",
      slugField: "title",
      path: "src/content/work/*/",
      format: { contentField: "content" },
      columns: ["title", "order", "draft"],
      // Кнопка Preview в адмінці (src/app/preview/start/route.ts).
      previewUrl: "/preview/start?slug={slug}",
      schema: {
        title: fields.slug({
          name: {
            label: "Title",
            description: "Case title. Example: Alerio — mobile app redesign",
            validation: { isRequired: true },
          },
          slug: {
            label: "Slug",
            description:
              "Page address: lowercase Latin letters, digits and hyphens only. Example: real-estate",
            // Кирилицю відкидаємо: з українського заголовка лишаються тільки латинські слова.
            generate: (name) =>
              name
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, "-")
                .replace(/^-+|-+$/g, ""),
            validation: {
              pattern: {
                regex: SLUG_PATTERN,
                message:
                  "Use lowercase Latin letters, digits and single hyphens, without spaces. Example: real-estate",
              },
            },
          },
        }),
        order: fields.integer({
          label: "Order",
          description:
            "Position in the list, a whole number. Each case needs its own number. Example: 1",
          validation: { isRequired: true, min: 1 },
        }),
        draft: fields.checkbox({
          label: "Draft",
          description: "Turn on to keep the case off the public site. Example: on while you are still writing",
          defaultValue: false,
        }),
        role: fields.text({
          label: "Role",
          description: "Your role in the project. Example: UX/UI Designer",
          validation: { isRequired: true },
        }),
        year: fields.integer({
          label: "Year",
          description: "Year of the project. Example: 2026",
          validation: { isRequired: true, min: 2000, max: 2100 },
        }),
        tags: fields.array(
          fields.text({
            label: "Tag",
            description: "Short topic label. Example: Mobile App",
            validation: { isRequired: true },
          }),
          {
            label: "Tags",
            description: "From 1 to 3 tags. Example: Mobile App, UX/UI Design, HealthTech",
            itemLabel: (props) => props.value || "Tag",
            validation: { length: { min: TAGS_MIN, max: TAGS_MAX } },
          },
        ),
        summary: fields.text({
          label: "Summary",
          description:
            "Short description, 1–2 sentences, up to 300 characters. Example: A redesign of a mobile app for people with food allergies.",
          multiline: true,
          validation: {
            isRequired: true,
            length: { max: SUMMARY_MAX },
            pattern: {
              regex: SUMMARY_PATTERN,
              message: "Write 1 or 2 sentences, each ending with . ! ? or …",
            },
          },
        }),
        cover: checkedImage(
          {
            label: "Cover image",
            description: "Main image of the case, WebP. Example: cover.webp, 1920×1280",
            directory: IMAGES_DIR,
            publicPath: IMAGES_URL,
          },
          webp,
        ),
        coverAlt: fields.text({
          label: "Cover alt text",
          description:
            "Describe the cover for screen readers. Example: Scan history screen of the Alerio app",
          validation: { isRequired: true },
        }),
        content: fields.markdoc({
          label: "Case text",
          description:
            "The case story. Use headings, e.g. About, Problem, Result. Images: WebP only, each with Alt text.",
          options: {
            image: {
              directory: IMAGES_DIR,
              publicPath: IMAGES_URL,
              schema: {
                alt: fields.text({
                  label: "Alt text",
                  description: "Describe the image. Example: Before and after of the scanner screen",
                  validation: { isRequired: true },
                }),
              },
            },
          },
        }),
        ogImage: checkedImage(
          {
            label: "OG image",
            description: "Preview for social networks: JPG or PNG, exactly 1200×630. Example: og.jpg",
            directory: IMAGES_DIR,
            publicPath: IMAGES_URL,
          },
          {
            extensions: ["jpg", "jpeg", "png"],
            formatError: "Use a JPG or PNG file.",
            size: { width: OG_WIDTH, height: OG_HEIGHT },
          },
        ),
        projectType: fields.text({
          label: "Project type (optional)",
          description: "Kind of project. Example: concept redesign",
        }),
        behanceUrl: fields.url({
          label: "Behance URL (optional)",
          description: "Full link to the Behance case. Example: https://www.behance.net/gallery/123456/Alerio",
        }),
        liveUrl: fields.url({
          label: "Live site URL (optional)",
          description: "Full link to the working site. Example: https://prestige-time.vercel.app",
        }),
        /*
          Англійська версія (/en). Кейс видно там, лише коли заповнені Title, Summary, Cover alt
          (і Project type, якщо він є українською). Role, Year, Tags і зображення спільні для обох мов.
        */
        titleEn: fields.text({
          label: "English — Title",
          description:
            "The case appears on /en only when the English title, summary, cover alt and project type are filled in.",
        }),
        summaryEn: fields.text({
          label: "English — Summary",
          description: "1–2 sentences, up to 300 characters.",
          multiline: true,
          validation: {
            length: { max: SUMMARY_MAX },
            pattern: {
              // Порожнє поле дозволене: переклад можна додати пізніше.
              regex: new RegExp(`^\\s*$|${SUMMARY_PATTERN.source}`),
              message: "Write 1 or 2 sentences, each ending with . ! ? or …",
            },
          },
        }),
        coverAltEn: fields.text({
          label: "English — Cover alt text",
          description: "Describe the cover for screen readers.",
        }),
        projectTypeEn: fields.text({
          label: "English — Project type",
          description: "Example: Conceptual redesign",
        }),
        contentEn: fields.markdoc({
          label: "English — Case text",
          description: "Same structure as the Ukrainian text. You can insert the same images; give each an English Alt text.",
          options: {
            image: {
              directory: IMAGES_DIR,
              publicPath: IMAGES_URL,
              schema: {
                alt: fields.text({
                  label: "Alt text",
                  description: "Describe the image in English.",
                  validation: { isRequired: true },
                }),
              },
            },
          },
        }),
      },
    }),
  },
});
