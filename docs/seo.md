# SEO prerender

- `scripts/prerender-meta.mjs` (runs after `vite build`) writes per-route copies of `dist/index.html` with route-specific title, description, og/twitter tags, canonical and og:url, for crawlers that skip JS.
- Its English copy must stay in sync with the Helmet blocks in `src/pages/*.jsx`.
- Output is flat (`dist/erp.html`, not `dist/erp/index.html`): Cloudflare would 307-redirect `/erp` to `/erp/`, conflicting with the no-slash canonical/sitemap.
- Static canonical/og:url carry `data-prerender`; `src/main.jsx` removes them at runtime so Helmet's tags are the only ones.
- `/hifzqalb/privacy` is noindex and deliberately not in `public/sitemap.xml`.
- After deploy: `curl -sI https://hidayasoft.com/erp` (expect 200, no redirect) and `curl -s https://hidayasoft.com/erp | grep -c 'rel="canonical"'` (expect 1).
- /erp page structure (Calm design): features tile grid, your website (`#storefront`, with `#discoverable`), repeat customers (`#regulars`), couriers strip, how it works, pricing, contact. Visible claims there must match the JSON-LD and Helmet strings in `src/pages/HidayaERP.jsx`, `scripts/prerender-meta.mjs` and `public/llms.txt` (plan names `ERP` and `ERP + Website`; payments are bKash, Nagad and bank; keep the design's wording, e.g. no invented claims).
- /erp/careers holds the open job. When the job closes or its terms change, update `hidayaerp.careers` and `hidayaerp.hiring` (EN + BN), `scripts/prerender-meta.mjs`, `public/llms.txt` and `public/sitemap.xml`.

## /hifzqalb

- `scripts/prerender-meta.mjs` writes the full page text into `dist/hifzqalb.html` (English) and `dist/hifzqalb-bn.html` (Bangla), rendered from `HifzQalbView.jsx` through `src/ssr/hifzqalb.jsx`. Copy changes in `LanguageContext.jsx` need nothing extra.
- `worker/index.js` runs only for `/hifzqalb` and serves the Bangla file for `?lang=bn`. Each language has its own title, description and canonical.
- `HifzQalbView.jsx` must stay renderable without a browser: no `window` or `document` while rendering.
