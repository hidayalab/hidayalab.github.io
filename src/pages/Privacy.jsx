import { useEffect } from 'react'
import { Helmet } from 'react-helmet-async'
import { Link, useLocation } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext'
import { EMAIL, WHATSAPP, WHATSAPP_DISPLAY } from '../constants/contact'

const CANONICAL_URL = 'https://hidayasoft.com/privacy'
const CANONICAL_URL_BN = 'https://hidayasoft.com/privacy?lang=bn'

const linkClassName =
  'text-[#1F5C5C] underline underline-offset-2 hover:text-[#0E3A3A] dark:text-primary-300 dark:hover:text-white transition-colors'

export default function PrivacyPage() {
  const { t, language } = useLanguage()
  const location = useLocation()
  const isBangla = language === 'bn'
  const tp = t.privacy

  const title = isBangla ? 'গোপনীয়তা নীতি | হিদায়াসফট' : 'Privacy Policy | HidayaSoft'
  const description = isBangla
    ? 'hidayasoft.com ও হিদায়াERP-তে হিদায়াসফট কীভাবে ব্যক্তিগত তথ্য ব্যবহার করে: কী সংগ্রহ করি, কারা প্রক্রিয়া করে, কতদিন রাখি এবং কীভাবে মুছবেন।'
    : 'How HidayaSoft handles personal data on hidayasoft.com and in HidayaERP: what we collect, who processes it, how long we keep it, and how to delete it.'
  const pageUrl = isBangla ? CANONICAL_URL_BN : CANONICAL_URL

  const bodyLeading = isBangla ? 'leading-[1.8]' : 'leading-[1.65]'
  const bodyTextClassName = `text-[14px] sm:text-[15.5px] ${bodyLeading} font-normal text-[#2B3636] text-wrap-pretty dark:text-ink-300`
  const headingClassName = `font-display font-semibold ${isBangla ? 'leading-[1.4]' : 'leading-[1.25]'} text-[#0E3A3A] dark:text-white`

  useEffect(() => {
    if (location.hash) {
      const el = document.querySelector(location.hash)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }
  }, [location.hash, location.key])

  const renderTocLinks = () => (
    <ul className="sm:columns-2 sm:gap-x-8 list-none p-0 m-0">
      {tp.sections.map((section) => (
        <li key={section.id} className="break-inside-avoid">
          <a
            href={`#${section.id}`}
            className={`block py-2 text-[14px] ${bodyLeading} text-[#1F5C5C] hover:text-[#0E3A3A] dark:text-primary-300 dark:hover:text-white transition-colors`}
          >
            {section.heading}
          </a>
        </li>
      ))}
    </ul>
  )

  const renderSectionLinks = (section) => {
    if (section.id === 'who-we-are') {
      return (
        <p className={`${bodyTextClassName}`}>
          <Link to="/hifzqalb/privacy" className={linkClassName}>
            {tp.hifzqalbLink}
          </Link>
        </p>
      )
    }
    if (section.id === 'contact') {
      return (
        <ul className="flex flex-col gap-2 list-none p-0 m-0">
          <li className={bodyTextClassName}>
            {section.emailLabel}:{' '}
            <a href={`mailto:${EMAIL}`} className={linkClassName}>
              {EMAIL}
            </a>
          </li>
          <li className={bodyTextClassName}>
            {section.whatsappLabel}:{' '}
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className={linkClassName}>
              {WHATSAPP_DISPLAY}
            </a>
          </li>
        </ul>
      )
    }
    return null
  }

  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="robots" content="index, follow" />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <link rel="canonical" href={pageUrl} />
        <link rel="alternate" href={CANONICAL_URL} hrefLang="en" />
        <link rel="alternate" href={CANONICAL_URL_BN} hrefLang="bn" />
        <link rel="alternate" href={CANONICAL_URL} hrefLang="x-default" />
      </Helmet>

      <div className="pt-16 md:pt-[72px] min-h-screen bg-[#FAF6F1] dark:bg-ink-950 text-primary-900 dark:text-white transition-colors duration-300">
        <section className="bg-[radial-gradient(1100px_560px_at_18%_-8%,#F4ECE3_0%,transparent_60%),#FAF6F1] dark:bg-gradient-to-b dark:from-ink-900 dark:to-ink-950">
          <div className="max-w-[760px] mx-auto px-4 sm:px-8 pt-14 pb-10 sm:pt-[78px] sm:pb-[48px]">
            <Link
              to="/"
              className="inline-flex items-center gap-2 py-2 text-[13px] sm:text-[14px] text-[#1F5C5C] hover:text-[#0E3A3A] mb-6 sm:mb-8 dark:text-primary-300 dark:hover:text-white transition-colors"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
              {tp.backLink}
            </Link>

            <div className={`text-[11px] sm:text-[12px] ${isBangla ? 'tracking-normal' : 'tracking-[0.2em] uppercase'} text-[#9C7A47] mb-4 sm:mb-[18px] dark:text-gold-400`}>{tp.eyebrow}</div>
            <h1 className={`font-display font-semibold text-[clamp(30px,6vw,44px)] ${isBangla ? 'leading-[1.3]' : 'leading-[1.08]'} tracking-[-0.01em] text-[#0E3A3A] mb-3 sm:mb-4 dark:text-white`}>{tp.title}</h1>
            <p className="text-[13px] sm:text-[14px] text-[#5A6464] mb-6 sm:mb-8 dark:text-ink-400">{tp.lastUpdated}</p>
            <p className={`text-[15px] sm:text-[17px] ${bodyLeading} font-normal text-[#2B3636] mb-8 text-wrap-pretty dark:text-ink-300`}>{tp.intro}</p>

            <div className="rounded-2xl border border-[#D9D3CB] bg-white/50 dark:bg-ink-900/60 dark:border-primary-500/20 p-5 sm:p-7">
              <h2 className={`${headingClassName} text-[17px] sm:text-[19px] mb-3`}>{tp.summaryTitle}</h2>
              <ul className="list-disc pl-5 marker:text-gold-400 flex flex-col gap-2">
                {tp.summary.map((point, index) => (
                  <li key={index} className={bodyTextClassName}>{point}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="bg-[#FAF6F1] dark:bg-ink-950">
          <div className="max-w-[760px] mx-auto px-4 sm:px-8 pb-20 sm:pb-28">
            <nav aria-label={tp.tocTitle} className="hidden sm:block mb-12">
              <p className={`text-[11px] sm:text-[12px] ${isBangla ? 'tracking-normal' : 'tracking-[0.2em] uppercase'} text-[#9C7A47] mb-2 dark:text-gold-400`}>{tp.tocTitle}</p>
              {renderTocLinks()}
            </nav>
            <details className="sm:hidden mb-10 rounded-2xl border border-[#D9D3CB] bg-white/50 dark:bg-ink-900/60 dark:border-primary-500/20 px-4">
              <summary className="cursor-pointer py-3 text-[14px] font-semibold text-[#0E3A3A] dark:text-white">{tp.tocTitle}</summary>
              <nav aria-label={tp.tocTitle} className="pb-3">
                {renderTocLinks()}
              </nav>
            </details>

            <div className="flex flex-col gap-10 sm:gap-14">
              {tp.sections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  aria-labelledby={`${section.id}-heading`}
                  className="scroll-mt-24 md:scroll-mt-28 border-t border-[#D9D3CB] dark:border-primary-500/20 pt-8 sm:pt-10"
                >
                  <h2 id={`${section.id}-heading`} className={`${headingClassName} text-[20px] sm:text-[24px] mb-3 sm:mb-4`}>{section.heading}</h2>
                  <div className="flex flex-col gap-3 sm:gap-4">
                    {section.paragraphs.map((paragraph, paragraphIndex) => (
                      <p key={paragraphIndex} className={bodyTextClassName}>{paragraph}</p>
                    ))}
                    {section.items && (
                      <ul className="list-disc pl-5 marker:text-gold-400 flex flex-col gap-2">
                        {section.items.map((item, itemIndex) => (
                          <li key={itemIndex} className={bodyTextClassName}>{item}</li>
                        ))}
                      </ul>
                    )}
                    {section.after && section.after.map((paragraph, paragraphIndex) => (
                      <p key={paragraphIndex} className={bodyTextClassName}>{paragraph}</p>
                    ))}
                    {renderSectionLinks(section)}
                  </div>
                </section>
              ))}
            </div>

            <aside className="mt-12 sm:mt-16 rounded-2xl bg-[#F4ECE3] dark:bg-ink-900/60 p-6 sm:p-8 text-center">
              <h2 className={`${headingClassName} text-[17px] sm:text-[19px] mb-4`}>{tp.amanah.heading}</h2>
              <p dir="rtl" lang="ar" className="font-arabic text-[24px] sm:text-[28px] leading-[1.9] text-[#0E3A3A] dark:text-white mb-3">{tp.amanah.arabic}</p>
              <p className={`${bodyTextClassName} mb-1`}>{tp.amanah.quote}</p>
              <p className="text-[13px] text-[#5A6464] dark:text-ink-400 mb-4">{tp.amanah.cite}</p>
              <p className={bodyTextClassName}>{tp.amanah.text}</p>
            </aside>
          </div>
        </section>
      </div>
    </>
  )
}
