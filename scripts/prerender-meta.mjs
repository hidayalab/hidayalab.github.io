// Writes per-route copies of dist/index.html with route-specific head meta for crawlers that do not run JS.
// Copy (English) must stay in sync with the Helmet blocks in src/pages/*.jsx (careers: `hidayaerp.careers.seo` in LanguageContext).
import { existsSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { dirname } from 'node:path'

import { renderPage } from '../node_modules/.hifzqalb-ssr/hifzqalb.js'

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
    title: 'Privacy Policy — hifzQalb | HidayaSoft',
    description: 'The privacy policy for the hifzQalb app — what information we collect and how to delete your account or data.',
    ogTitle: 'Privacy Policy — hifzQalb | HidayaSoft',
    ogDescription: 'The privacy policy for the hifzQalb app — what information we collect and how to delete your account or data.',
    imageAlt: 'Privacy Policy — hifzQalb | HidayaSoft',
    twitterTitle: 'Privacy Policy — hifzQalb | HidayaSoft',
    twitterDescription: 'The privacy policy for the hifzQalb app — what information we collect and how to delete your account or data.',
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

// /hifzqalb: full page text in both languages, taken from the same component and copy as the live page.
// worker/index.js serves hifzqalb-bn.html for /hifzqalb?lang=bn.
const hifzqalbPages = [
  { language: 'en', file: 'hifzqalb', locale: 'en_US' },
  { language: 'bn', file: 'hifzqalb-bn', locale: 'bn_BD' },
]

// The visitor's language can differ from the file's (saved choice or browser language, same order as LanguageProvider).
// Then the static text is cleared so it does not flash before React renders.
const languageGuard = (language) =>
  `<script>try{var q=new URLSearchParams(location.search).get('lang'),s=localStorage.getItem('hidayasoft-lang'),l=q==='bn'||q==='en'?q:s==='bn'||s==='en'?s:navigator.language.indexOf('bn')===0?'bn':'en';if(l!=='${language}')document.getElementById('root').textContent=''}catch(e){}</script>`

for (const { language, file, locale } of hifzqalbPages) {
  const page = renderPage(language)
  for (const [, asset] of page.body.matchAll(/src="(\/assets\/[^"]+)"/g)) {
    if (!existsSync(`dist${asset}`)) {
      console.error(`prerender-meta: ${asset} is used by ${file}.html but missing from dist`)
      process.exit(1)
    }
  }
  const { seo } = page
  const meta = (attr, name, value) => [name, new RegExp(`<meta ${attr}="${name}" content="[^"]*" ?/>`), `<meta ${attr}="${name}" content="${escapeHtml(value)}" />`]
  const alternates = Object.entries(page.alternates).map(([lang, href]) => `<link rel="alternate" hreflang="${lang}" href="${href}" data-prerender="true" />`)
  const jsonLd = `<script type="application/ld+json" data-prerender="true">${JSON.stringify(page.structuredData).replace(/</g, '\\u003c')}</script>`
  const replacements = [
    ['html lang', /<html lang="en">/, `<html lang="${language}">`],
    ['title', /<title>[^<]*<\/title>/, `<title>${escapeHtml(seo.title)}</title>`],
    meta('name', 'description', seo.description),
    meta('property', 'og:title', seo.ogTitle),
    meta('property', 'og:description', seo.description),
    meta('property', 'og:image', page.shareImage),
    meta('property', 'og:image:alt', seo.imageAlt),
    meta('property', 'og:locale', locale),
    meta('property', 'og:locale:alternate', locale === 'bn_BD' ? 'en_US' : 'bn_BD'),
    meta('name', 'twitter:title', seo.ogTitle),
    meta('name', 'twitter:description', seo.description),
    meta('name', 'twitter:image', page.shareImage),
    meta('name', 'twitter:image:alt', seo.imageAlt),
    ['canonical', /<link rel="canonical" href="[^"]*"[^>]*\/>/, [`<link rel="canonical" href="${page.url}" data-prerender="true" />`, ...alternates, jsonLd].join('\n    ')],
    ['og:url', /<meta property="og:url" content="[^"]*"[^>]*\/>/, `<meta property="og:url" content="${page.url}" data-prerender="true" />`],
    ['root', /<div id="root"><\/div>/, `<div id="root">${page.body}</div>\n    ${languageGuard(language)}`],
  ]
  let html = baseHtml
  for (const [label, pattern, replacement] of replacements) {
    html = replaceOnce(html, pattern, replacement, label, file)
  }
  writeFileSync(`dist/${file}.html`, html)
  console.log(`prerender-meta: wrote dist/${file}.html`)
}
