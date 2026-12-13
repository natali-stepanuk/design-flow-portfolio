import { makeRouteHandler } from "@keystatic/next/route-handler";
import config from "../../../../../keystatic.config";

/*
  Вхід в адмінку через GitHub App. Без ключів Keystatic у production кидає помилку вже під час
  збірки, тому там, де їх не задано, API відповідає 404. У `npm run dev` без ключів
  працює майстер створення GitHub App.
*/
const configured = Boolean(
  process.env.KEYSTATIC_GITHUB_CLIENT_ID &&
    process.env.KEYSTATIC_GITHUB_CLIENT_SECRET &&
    process.env.KEYSTATIC_SECRET,
);

const handler =
  configured || process.env.NODE_ENV === "development" ? makeRouteHandler({ config }) : null;

const notFound = async () => new Response("Not Found", { status: 404 });

export const GET = handler?.GET ?? notFound;
export const POST = handler?.POST ?? notFound;
