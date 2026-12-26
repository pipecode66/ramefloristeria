import { sendJson, sendMethodNotAllowed } from "./admin/_auth.js";
import { readSharedStore } from "./_store.js";

const PUBLIC_STORE_CACHE_HEADERS = {
  "Cache-Control": "public, max-age=0, s-maxage=15",
};

export default async function handler(req, res) {
  if (req.method !== "GET") {
    return sendMethodNotAllowed(res, ["GET"]);
  }

  const result = await readSharedStore();
  if (!result.ok || !Array.isArray(result.store?.products)) {
    return sendJson(res, 503, {
      ok: false,
      storageEnabled: false,
      error: "Catálogo temporalmente no disponible. Intenta de nuevo en unos segundos.",
    }, { "Retry-After": "15" });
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
