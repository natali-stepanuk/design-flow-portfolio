import { makeRouteHandler } from "@keystatic/next/route-handler";
import config from "../../../../../keystatic.config";

const handler = makeRouteHandler({ config });

// Локальний режим без входу: поза `npm run dev` API адмінки відповідає 404.
function localOnly(handle: (request: Request) => Promise<Response>) {
  return async (request: Request) =>
    process.env.NODE_ENV === "production"
      ? new Response("Not Found", { status: 404 })
      : handle(request);
}

export const GET = localOnly(handler.GET);
export const POST = localOnly(handler.POST);
