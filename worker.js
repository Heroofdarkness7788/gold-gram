const UPSTREAM = "https://xaus.com";

const json = (body, status = 200, cacheSeconds = 0) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": cacheSeconds ? `public, max-age=${cacheSeconds}` : "no-store",
    },
  });

async function fetchJson(url, ttlSeconds) {
  let upstream;
  try {
    upstream = await fetch(url, {
      headers: { accept: "application/json" },
      cf: { cacheTtl: ttlSeconds, cacheEverything: true },
    });
  } catch {
    return json({ error: "upstream_unreachable" }, 502);
  }

  if (!upstream.ok) {
    return json({ error: "upstream_error", status: upstream.status }, 502);
  }

  const body = await upstream.text();
  return new Response(body, {
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": `public, max-age=${ttlSeconds}`,
    },
  });
}

const SPOT_URL = `${UPSTREAM}/api/v1/spot?currency=SAR&unit=gram&compact=1`;
const PURITY = { 24: 0.999, 21: 0.875, 18: 0.75, 14: 0.585 };

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const isApi = url.pathname.startsWith("/data/");

    if (!isApi) {
      return env.ASSETS.fetch(request);
    }

    if (request.method !== "GET") {
      return json({ error: "method_not_allowed" }, 405);
    }

    if (url.pathname === "/data/spot") {
      return fetchJson(SPOT_URL, 60);
    }

    if (url.pathname === "/data/history") {
      const requested = Number.parseInt(url.searchParams.get("days") ?? "370", 10);
      const days = Number.isFinite(requested) ? Math.min(1825, Math.max(2, requested)) : 370;
      return fetchJson(`${UPSTREAM}/api/v1/history?days=${days}`, 600);
    }

    if (url.pathname === "/data/karats") {
      const spot = await fetchJson(SPOT_URL, 60);
      if (!spot.ok) return spot;
      const data = await spot.json().catch(() => null);
      const perGram24 = data?.xau?.price;
      if (typeof perGram24 !== "number") {
        return json({ error: "bad_upstream_payload" }, 502);
      }
      const karats = {};
      for (const [karat, purity] of Object.entries(PURITY)) {
        karats[karat] = Math.round(perGram24 * purity * 100) / 100;
      }
      return json({ currency: "SAR", unit: "gram", karats }, 200, 60);
    }

    return json({ error: "not_found" }, 404);
  },
};
