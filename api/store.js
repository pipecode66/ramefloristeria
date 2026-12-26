import { sendJson, sendMethodNotAllowed } from "./admin/_auth.js";
import { readSharedStore } from "./_store.js";

const PUBLIC_STORE_CACHE_HEADERS = {
  "Cache-Control": "public, max-age=60",
  "Vercel-CDN-Cache-Control": "public, s-maxage=300, stale-while-revalidate=60",
};

export default async function handler(req, res) {
  if (req.method !== "GET") {
    return sendMethodNotAllowed(res, ["GET"]);
  }

  const result = await readSharedStore();
  if (!result.ok) {
    return sendJson(
      res,
      200,
      {
        ok: true,
        storageEnabled: false,
        heroContent: null,
        products: null,
        warning: result.error ?? "Store compartido no disponible.",
      }
    );
  }

  return sendJson(
    res,
    200,
    {
      ok: true,
      storageEnabled: true,
      heroContent: result.store.heroContent ?? null,
      products: result.store.products ?? null,
    },
    PUBLIC_STORE_CACHE_HEADERS
  );
}
