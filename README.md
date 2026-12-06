# Gold Gram

Saudi gold price tracker - live spot price for 24K, 21K, 18K and 14K gold in **SAR per gram**, with a few everyday tools on top.

Live: https://gold-gram.freebuff.site

## What's in it

- **Spot board** - per-gram price for each karat, purity, and the day's change, with a "market closed" state on weekends.
- **Unit switch** - gram ⇄ tola.
- **Buy calculator** - weight × karat × making charge, VAT included, plus a sell-back price with the shop's spread shown as its own line.
- **Quote check** - work backwards from a shop's total to the making charge per gram and the premium over spot.
- **Gold value / basket** - value a set of pieces at once.
- **Zakat helper** - gold or silver nisab, cash added to the gold, the hawl due date and the 2.5% due.
- **Price history** - 5-year chart with a what-if slider.
- **Price alerts** - local threshold alerts saved in the browser, with a sane range check.
- **Share card** - Open Graph and Twitter tags plus a 1200×630 image (`public/og.png`, drawn from `tools/og-card.svg`).
- **Share** - WhatsApp text + copy-to-clipboard summary.
- **Bilingual** - English and Arabic (full RTL) in one URL, toggled without a reload.
- **Offline** - last-known prices are cached, so the page still renders without a network.

Design is deliberately hand-made: paper grain, ruled ticket cards, ink underlines and handwritten notes rather than a stock dashboard look.

## Stack

Plain HTML, CSS and JavaScript — no framework, no build step, no client dependencies; the chart is hand-drawn SVG. Hosted as a Cloudflare Worker that serves the static files and proxies the price data.

```
worker.js        Worker: /data/* API proxy, everything else goes to the assets
wrangler.jsonc   Worker + static asset config (local dev)
manifest.json    Deploy manifest for Freebuff Sites
public/          index.html, styles.css, app.js — the whole site
```

## Run locally

```sh
npm install          # only needed if you want the local wrangler CLI
npx wrangler dev --port 8787 --ip 127.0.0.1
```

Then open http://127.0.0.1:8787. `npm run dev` is the same thing.

## API

All endpoints are same-origin, GET only, and cached upstream:

| Endpoint | Returns |
| --- | --- |
| `/data/spot` | 24K spot price in SAR per gram, plus timestamp/change |
| `/data/history?days=370` | Daily series, `days` clamped to 2–1825 |
| `/data/karats` | All four karat prices derived from spot |

Prices come from `xaus.com`. If the upstream is unreachable the endpoints return `502` with an `error` field, and the page falls back to its cached values.

## Deploy

Freebuff Sites:

```sh
sites_deploy manifestPath=manifest.json   # via the Sites tools, then publish
```

Cloudflare with your own account:

```sh
npx wrangler deploy
```

## Notes

- Not affiliated with xaus.com or any gold dealer. Prices are indicative, not tradeable quotes — check with your local dealer before buying or selling.
- No accounts, no cookies, no analytics, no server-side storage. Alerts and the last prices live in `localStorage`.
- Weekend/holiday prices are the last close, so the badge shows "market closed".

## Licence

MIT © 2026 Muhammad Saleh - see [LICENSE](LICENSE). You can use, modify, sell and redistribute this code as long as the copyright notice and this permission notice stay with it.
