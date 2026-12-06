const UPSTREAM = "https://xaus.com";
const SPOT_URL = `${UPSTREAM}/api/v1/spot?currency=SAR&unit=gram&compact=1`;

// Second, independent quote. The page used to trust one feed: if that feed's
// number froze while the market was trading, nothing else noticed. Now every
// poll reads both and the second one takes over when the first stops moving.
const BACKUP_URL = "https://api.gold-api.com/price/XAU";
const GRAMS_PER_OZ = 31.1034768;
// The riyal has been pegged to the dollar at 3.75 since 1986, so this is a
// fixed conversion rather than a guess. It only turns the backup feed's
// dollars-per-ounce quote into riyals per gram.
const SAR_PER_USD = 3.75;
const STATE_KEY = "https://gold-gram.internal/spot-state";

const PURITY = { 24: 0.999, 21: 0.875, 18: 0.75, 14: 0.585 };

const round4 = (n) => Math.round(n * 10000) / 10000;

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

async function getPrimary() {
  try {
    const res = await fetch(SPOT_URL, {
      headers: { accept: "application/json" },
      cf: { cacheTtl: 60, cacheEverything: true },
    });
    if (!res.ok) return null;
    const data = await res.json().catch(() => null);
    const price = data?.xau?.price;
    if (typeof price !== "number" || !Number.isFinite(price) || price <= 0) return null;
    return { price, payload: data };
  } catch {
    return null;
  }
}

async function getBackup() {
  try {
    const res = await fetch(BACKUP_URL, {
      headers: { accept: "application/json" },
      cf: { cacheTtl: 60, cacheEverything: true },
    });
    if (!res.ok) return null;
    const data = await res.json().catch(() => null);
    const usdPerOz = data?.price;
    if (typeof usdPerOz !== "number" || !Number.isFinite(usdPerOz) || usdPerOz <= 0) return null;
    return {
      usdPerOz,
      perGram: round4((usdPerOz / GRAMS_PER_OZ) * SAR_PER_USD),
      asOf: typeof data?.updatedAt === "string" ? data.updatedAt : null,
    };
  } catch {
    return null;
  }
}

// Remember the last quote from each feed so a freeze can be spotted. The
// Workers cache is the only storage here; if it is unavailable the page just
// keeps using the primary feed, which is the old behaviour.
async function readState() {
  try {
    if (typeof caches === "undefined" || !caches.default) return null;
    const hit = await caches.default.match(STATE_KEY);
    return hit ? await hit.json() : null;
  } catch {
    return null;
  }
}

async function writeState(state) {
  try {
    if (typeof caches === "undefined" || !caches.default) return;
    await caches.default.put(
      STATE_KEY,
      new Response(JSON.stringify(state), {
        headers: { "content-type": "application/json", "cache-control": "max-age=86400" },
      }),
    );
  } catch {
    // A missing cache only costs the stall detection, not the price.
  }
}

async function resolveSpot() {
  const [primary, backup] = await Promise.all([getPrimary(), getBackup()]);
  const previous = (await readState()) ?? {};
  const now = new Date().toISOString();

  // How far the two feeds sit apart. A wild gap means the backup (or its
  // dollars-to-riyals step) is wrong, so it is never allowed to win.
  const agree =
    !primary || !backup
      ? true
      : Math.abs(backup.perGram - primary.price) / primary.price <= 0.03;

  let stalls = 0;
  if (primary && backup) {
    const primaryStalled =
      typeof previous.primaryPrice === "number" &&
      Math.abs(previous.primaryPrice - primary.price) <= 0.0001;
    const backupMoved =
      typeof previous.backupPrice === "number" &&
      Math.abs(previous.backupPrice - backup.perGram) > 0.0005;
    // Both feeds freeze when the market is shut, so a stall only counts when
    // the second feed has actually moved and the first one has not. Two polls
    // in a row (about two minutes) before the page switches.
    stalls = primaryStalled && backupMoved ? Number(previous.stalls ?? 0) + 1 : 0;
  }

  await writeState({
    primaryPrice: primary?.price ?? null,
    backupPrice: backup?.perGram ?? null,
    stalls,
    at: now,
  });

  const crossCheck = {
    primary: primary?.price ?? null,
    backup: backup?.perGram ?? null,
    delta_pct:
      primary && backup
        ? round4(((backup.perGram - primary.price) / primary.price) * 100)
        : null,
    stalls,
  };

  const stalledSwitch = Boolean(primary && backup && agree && stalls >= 2);

  if (primary && !stalledSwitch) {
    return {
      price: primary.price,
      payload: { ...primary.payload, price_source: "xaus.com", cross_check: crossCheck },
    };
  }

  if (backup) {
    return {
      price: backup.perGram,
      payload: {
        xau: { price: backup.perGram, currency: "SAR", unit: "gram" },
        spot_usd_oz: backup.usdPerOz,
        per_gram_usd: round4(backup.usdPerOz / GRAMS_PER_OZ),
        fx_rate: SAR_PER_USD,
        updated_at: backup.asOf ?? now,
        price_as_of: backup.asOf ?? now,
        data_state: { status: "fresh" },
        price_source: "gold-api.com",
        price_reason: primary ? "primary-stalled" : "primary-unavailable",
        cross_check: crossCheck,
      },
    };
  }

  return null;
}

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
      const spot = await resolveSpot();
      if (!spot) return json({ error: "upstream_unreachable" }, 502);
      return json(spot.payload, 200, 60);
    }

    if (url.pathname === "/data/history") {
      const requested = Number.parseInt(url.searchParams.get("days") ?? "370", 10);
      const days = Number.isFinite(requested) ? Math.min(1825, Math.max(2, requested)) : 370;
      return fetchJson(`${UPSTREAM}/api/v1/history?days=${days}`, 600);
    }

    if (url.pathname === "/data/karats") {
      const spot = await resolveSpot();
      if (!spot) return json({ error: "upstream_unreachable" }, 502);
      const perGram24 = spot.price;
      const karats = {};
      for (const [karat, purity] of Object.entries(PURITY)) {
        karats[karat] = Math.round(perGram24 * purity * 100) / 100;
      }
      return json(
        {
          currency: "SAR",
          unit: "gram",
          price_source: spot.payload.price_source,
          karats,
        },
        200,
        60,
      );
    }

    return json({ error: "not_found" }, 404);
  },
};
