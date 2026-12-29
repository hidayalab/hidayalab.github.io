// Built with `vite build --ssr` and used only by scripts/prerender-meta.mjs.
import { renderToStaticMarkup } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import { translations } from '../contexts/LanguageContext'
import HifzQalbView from '../components/hifzqalb/HifzQalbView'
import { PAGE_URL, PAGE_URL_BN, SHARE_IMAGE, getPageUrl, getStructuredData } from '../components/hifzqalb/hifzqalbSeo'

export function renderPage(language) {
  const t = translations[language].hifzqalb
  return {
    seo: t.seo,
    url: getPageUrl(language),
    alternates: { en: PAGE_URL, bn: PAGE_URL_BN, 'x-default': PAGE_URL },
    shareImage: SHARE_IMAGE,
    structuredData: getStructuredData(language, t.seo),
    body: renderToStaticMarkup(
      <StaticRouter location="/hifzqalb">
        <HifzQalbView t={t} language={language} onToggleLanguage={() => {}} />
      </StaticRouter>,
    ),
  }
}
