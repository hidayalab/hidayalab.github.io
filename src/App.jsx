import { useEffect, useRef } from 'react'
import { ThemeProvider } from './contexts/ThemeContext'
import { LanguageProvider, useLanguage } from './contexts/LanguageContext'
import { Helmet } from 'react-helmet-async'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Products from './components/Products'
import Contact from './components/Contact'
import Footer from './components/Footer'
import HifzQalbPage from './pages/HifzQalb'
import HifzQalbPrivacyPage from './pages/HifzQalbPrivacy'
import PrivacyPage from './pages/Privacy'
import HidayaERPPage from './pages/HidayaERP'
import CareersPage from './pages/Careers'
import { startClickTracking, track } from './lib/track'

// Pages that bring their own header and footer
const STANDALONE_PATHS = ['/hifzqalb', '/hifzqalb/']

const PAGE_TITLE_SETTLE_MS = 200

const HOME_URL = 'https://hidayasoft.com/'
const HOME_URL_BN = 'https://hidayasoft.com/?lang=bn'

function HomePage() {
  const location = useLocation()
  const { language } = useLanguage()
  const pageUrl = language === 'bn' ? HOME_URL_BN : HOME_URL

  useEffect(() => {
    if (location.hash) {
      const el = document.querySelector(location.hash)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }
  }, [location.hash, location.key])

  return (
    <>
      <Helmet>
        <meta property="og:url" content={pageUrl} />
        <link rel="canonical" href={pageUrl} />
        <link rel="alternate" href={HOME_URL} hrefLang="en" />
        <link rel="alternate" href={HOME_URL_BN} hrefLang="bn" />
        <link rel="alternate" href={HOME_URL} hrefLang="x-default" />
      </Helmet>
      <Hero />
      <About />
      <Products />
      <Contact />
    </>
  )
}

function AppContent() {
  const { language, t } = useLanguage()
  const isBangla = language === 'bn'
  const location = useLocation()
  const isFirstRender = useRef(true)
  const isStandalone = STANDALONE_PATHS.includes(location.pathname)
  const Content = isStandalone ? 'div' : 'main'

  useEffect(() => {
    startClickTracking()
  }, [])

  // The first page view is counted by GTM itself; only later route changes are virtual.
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false
      return undefined
    }
    // Helmet updates document.title shortly after the route renders.
    const timer = window.setTimeout(() => {
      track('virtual_page_view', { page_path: location.pathname, page_title: document.title, language: document.documentElement.lang })
    }, PAGE_TITLE_SETTLE_MS)
    return () => window.clearTimeout(timer)
  }, [location.pathname])

  useEffect(() => {
    if (location.hash) return
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [location.pathname, location.hash])

  return (
    <div className="min-h-screen bg-white dark:bg-ink-950 text-ink-900 dark:text-ink-100 transition-colors duration-300">
      <Helmet>
        <html lang={language} />
        <title>{t.seo.title}</title>
        <meta name="description" content={t.seo.description} />
        <meta name="keywords" content={t.seo.keywords} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="HidayaSoft" />
        <meta property="og:title" content={t.seo.title} />
        <meta property="og:description" content={t.seo.description} />
        <meta property="og:image" content="https://hidayasoft.com/og-hidayasoft.jpg" />
        <meta property="og:image:alt" content="HidayaSoft — Digital Solutions for the Ummah" />
        <meta property="og:locale" content={isBangla ? 'bn_BD' : 'en_US'} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={t.seo.title} />
        <meta name="twitter:description" content={t.seo.description} />
        <meta name="twitter:image" content="https://hidayasoft.com/og-hidayasoft.jpg" />
      </Helmet>
      {!isStandalone && <Header />}
      <Content>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/hifzqalb" element={<HifzQalbPage />} />
          <Route path="/hifzqalb/privacy" element={<HifzQalbPrivacyPage />} />
          <Route path="/erp" element={<HidayaERPPage />} />
          <Route path="/erp/careers" element={<CareersPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
        </Routes>
      </Content>
      {!isStandalone && <Footer />}
    </div>
  )
}

function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <Router>
          <AppContent />
        </Router>
      </LanguageProvider>
    </ThemeProvider>
  )
}

export default App