import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { useLanguage } from '../contexts/LanguageContext'
import HifzQalbView from '../components/hifzqalb/HifzQalbView'
import { PAGE_URL, PAGE_URL_BN, SHARE_IMAGE, getPageUrl, getStructuredData } from '../components/hifzqalb/hifzqalbSeo'

export default function HifzQalbPage() {
  const { t, language, toggleLanguage } = useLanguage()
  const { hash } = useLocation()
  const { seo } = t.hifzqalb
  const pageUrl = getPageUrl(language)

  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
  }, [hash])

  return (
    <>
      <Helmet>
        <title>{seo.title}</title>
        <meta name="description" content={seo.description} />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:title" content={seo.ogTitle} />
        <meta property="og:description" content={seo.description} />
        <meta property="og:image" content={SHARE_IMAGE} />
        <meta property="og:image:alt" content={seo.imageAlt} />
        <meta name="twitter:title" content={seo.ogTitle} />
        <meta name="twitter:description" content={seo.description} />
        <meta name="twitter:image" content={SHARE_IMAGE} />
        <meta name="twitter:image:alt" content={seo.imageAlt} />
        <link rel="canonical" href={pageUrl} />
        <link rel="alternate" href={PAGE_URL} hrefLang="en" />
        <link rel="alternate" href={PAGE_URL_BN} hrefLang="bn" />
        <link rel="alternate" href={PAGE_URL} hrefLang="x-default" />
        <script type="application/ld+json">{JSON.stringify(getStructuredData(language, seo))}</script>
      </Helmet>
      <HifzQalbView t={t.hifzqalb} language={language} onToggleLanguage={toggleLanguage} />
    </>
  )
}
