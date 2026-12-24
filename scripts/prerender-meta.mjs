// Writes per-route copies of dist/index.html with route-specific head meta for crawlers that do not run JS.
// Copy (English) must stay in sync with the Helmet blocks in src/pages/*.jsx (careers: `hidayaerp.careers.seo` in LanguageContext).
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { dirname } from 'node:path'

const ORIGIN = 'https://hidayasoft.com'
const routes = [
  {
    path: 'erp',
    title: 'HidayaERP: Inventory Software & Online Shop for Bangladesh Sellers',
    description: 'Inventory software for Facebook, Instagram and TikTok sellers in Bangladesh, with an optional online shop. Free for 1 month, then ৳5,000 setup + from ৳1,000/month.',
    ogTitle: 'HidayaERP: Inventory Software & Online Shop for Bangladesh Sellers',
    ogDescription: 'Inventory software for Facebook, Instagram and TikTok sellers in Bangladesh, with an optional online shop. Free for 1 month, then ৳5,000 setup + from ৳1,000/month.',
    imageAlt: 'HidayaERP — Inventory & sales ERP by HidayaSoft',
    twitterTitle: 'HidayaERP: Inventory Software & Online Shop for Bangladesh Sellers',
    twitterDescription: 'Inventory software for Facebook, Instagram and TikTok sellers in Bangladesh, with an optional online shop. Free for 1 month, then ৳5,000 setup + from ৳1,000/month.',
  },
  {
    path: 'erp/careers',
    title: 'Sales Assistant (Remote, Part-Time) | Careers at HidayaSoft',
    description: 'Join HidayaSoft as a part-time Sales Assistant. Work from home 4 days a week with flexible hours: ৳6,000 monthly basic salary, commission on every confirmed sale and an Eid-ul-Fitr bonus.',
    ogTitle: 'Sales Assistant (Remote, Part-Time) | Careers at HidayaSoft',
    ogDescription: 'Join HidayaSoft as a part-time Sales Assistant. Work from home 4 days a week with flexible hours: ৳6,000 monthly basic salary, commission on every confirmed sale and an Eid-ul-Fitr bonus.',
    imageAlt: 'Sales Assistant (Remote, Part-Time) | Careers at HidayaSoft',
    twitterTitle: 'Sales Assistant (Remote, Part-Time) | Careers at HidayaSoft',
    twitterDescription: 'Join HidayaSoft as a part-time Sales Assistant. Work from home 4 days a week with flexible hours: ৳6,000 monthly basic salary, commission on every confirmed sale and an Eid-ul-Fitr bonus.',
  },
  {
    path: 'hifzqalb',
    title: 'HifzQalb — Memorize the Qurʼan, Verse by Verse | HidayaSoft',
    description: 'HifzQalb is a free Quran memorization app using spaced repetition and active recall. Available on Android and web. No account needed, no ads, works offline — free forever.',
    ogTitle: 'HifzQalb — Memorize the Qurʼan, Verse by Verse',
    ogDescription: 'Free offline-ready Quran memorization — guided paths from daily prayer surahs to full hifz. No ads, no sign-up required.',
    imageAlt: 'HifzQalb — Quran memorization app by HidayaSoft',
    twitterTitle: 'HifzQalb — Memorize the Qurʼan',
    twitterDescription: 'Free Quran memorization — spaced repetition, active recall, offline, no ads.',
  },
  {
    path: 'privacy',
    title: 'Privacy Policy | HidayaSoft',
    description: 'How HidayaSoft handles personal data on hidayasoft.com and in HidayaERP: what we collect, who processes it, how long we keep it, and how to delete it.',
    ogTitle: 'Privacy Policy | HidayaSoft',
    ogDescription: 'How HidayaSoft handles personal data on hidayasoft.com and in HidayaERP: what we collect, who processes it, how long we keep it, and how to delete it.',
    imageAlt: 'Privacy Policy | HidayaSoft',
    twitterTitle: 'Privacy Policy | HidayaSoft',
    twitterDescription: 'How HidayaSoft handles personal data on hidayasoft.com and in HidayaERP: what we collect, who processes it, how long we keep it, and how to delete it.',
  },
  {
    path: 'hifzqalb/privacy',
    title: 'Privacy Policy — HifzQalb | HidayaSoft',
    description: 'The privacy policy for the HifzQalb app — what information we collect and how you can delete it.',
    ogTitle: 'Privacy Policy — HifzQalb | HidayaSoft',
    ogDescription: 'The privacy policy for the HifzQalb app — what information we collect and how you can delete it.',
    imageAlt: 'Privacy Policy — HifzQalb | HidayaSoft',
    twitterTitle: 'Privacy Policy — HifzQalb | HidayaSoft',
    twitterDescription: 'The privacy policy for the HifzQalb app — what information we collect and how you can delete it.',
    robots: 'noindex, follow', // matches the page Helmet
  },
]

const escapeHtml = (value) => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function replaceOnce(html, pattern, replacement, label, route) {
  if (!pattern.test(html)) {
    console.error(`prerender-meta: tag "${label}" not found in dist/index.html (route /${route})`)
    process.exit(1)
  }
  return html.replace(pattern, () => replacement)
}

const baseHtml = readFileSync('dist/index.html', 'utf8')

for (const route of routes) {
  const url = `${ORIGIN}/${route.path}`
  const metaTag = (attr, name, value) => `<meta ${attr}="${name}" content="${escapeHtml(value)}" />`
  const metaPattern = (attr, name) => new RegExp(`<meta ${attr}="${name}" content="[^"]*" ?/>`)
  const replacements = [
    ['title', /<title>[^<]*<\/title>/, `<title>${escapeHtml(route.title)}</title>`],
    ['description', metaPattern('name', 'description'), metaTag('name', 'description', route.description)],
    ['og:title', metaPattern('property', 'og:title'), metaTag('property', 'og:title', route.ogTitle)],
    ['og:description', metaPattern('property', 'og:description'), metaTag('property', 'og:description', route.ogDescription)],
    ['og:image:alt', metaPattern('property', 'og:image:alt'), metaTag('property', 'og:image:alt', route.imageAlt)],
    ['twitter:title', metaPattern('name', 'twitter:title'), metaTag('name', 'twitter:title', route.twitterTitle)],
    ['twitter:description', metaPattern('name', 'twitter:description'), metaTag('name', 'twitter:description', route.twitterDescription)],
    // canonical and og:url exist in the home file; data-prerender marks them so main.jsx removes them before Helmet renders its own
    ['canonical', /<link rel="canonical" href="[^"]*"[^>]*\/>/, `<link rel="canonical" href="${url}" data-prerender="true" />`],
    ['og:url', /<meta property="og:url" content="[^"]*"[^>]*\/>/, `<meta property="og:url" content="${url}" data-prerender="true" />`],
  ]
  if (route.robots) {
    replacements.push(['robots', metaPattern('name', 'robots'), metaTag('name', 'robots', route.robots)])
  }
  let html = baseHtml
  for (const [label, pattern, replacement] of replacements) {
    html = replaceOnce(html, pattern, replacement, label, route.path)
  }
  // flat files: folder-style index.html makes Cloudflare 307-redirect /erp to /erp/, conflicting with the canonical
  const outputFile = `dist/${route.path}.html`
  mkdirSync(dirname(outputFile), { recursive: true })
  writeFileSync(outputFile, html)
  console.log(`prerender-meta: wrote ${outputFile}`)
}
