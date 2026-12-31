import { useEffect } from 'react'
import { Helmet } from 'react-helmet-async'
import { Link, useLocation } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext'

const PAGE_URL = 'https://hidayasoft.com/hifzqalb/privacy'
const PAGE_URL_BN = 'https://hidayasoft.com/hifzqalb/privacy?lang=bn'

export default function HifzQalbPrivacyPage() {
  const { t, language } = useLanguage()
  const isBangla = language === 'bn'
  const tp = t.hifzqalb.privacy

  const { hash } = useLocation()

  // Google Play links straight to #delete.
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
  }, [hash])

  const pageUrl = isBangla ? PAGE_URL_BN : PAGE_URL

  const title = isBangla
    ? 'গোপনীয়তা নীতি — hifzQalb | হিদায়াসফট'
    : 'Privacy Policy — hifzQalb | HidayaSoft'
  const description = isBangla
    ? 'hifzQalb অ্যাপের গোপনীয়তা নীতি — আমরা কী তথ্য সংগ্রহ করি এবং আপনার অ্যাকাউন্ট বা তথ্য কীভাবে মুছবেন।'
    : 'The privacy policy for the hifzQalb app — what information we collect and how to delete your account or data.'

  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="robots" content="noindex, follow" />
        <link rel="canonical" href={pageUrl} />
      </Helmet>

      <div className="pt-16 md:pt-[72px] min-h-screen bg-[#FAF6F1] dark:bg-ink-950 text-primary-900 dark:text-white transition-colors duration-300">
        <section className="bg-[radial-gradient(1100px_560px_at_18%_-8%,#F4ECE3_0%,transparent_60%),#FAF6F1] dark:bg-gradient-to-b dark:from-ink-900 dark:to-ink-950">
          <div className="max-w-[760px] mx-auto px-4 sm:px-8 pt-14 pb-16 sm:pt-[78px] sm:pb-[64px]">
            <Link
              to="/hifzqalb"
              className="inline-flex items-center gap-2 text-[13px] sm:text-[14px] text-[#1F5C5C] hover:text-[#0E3A3A] mb-8 sm:mb-10 dark:text-primary-300 dark:hover:text-white transition-colors"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
              {isBangla ? 'হিফজকলবে ফিরে যান' : 'Back to HifzQalb'}
            </Link>

            <div className="text-[11px] sm:text-[12px] tracking-[0.2em] uppercase text-[#9C7A47] mb-4 sm:mb-[18px] dark:text-gold-400">{tp.eyebrow}</div>
            <h1 className="font-display text-[clamp(30px,6vw,44px)] leading-[1.08] tracking-[-0.01em] text-[#0E3A3A] mb-3 sm:mb-4 dark:text-white">{tp.title}</h1>
            <p className="text-[13px] sm:text-[14px] text-[#5A6464] mb-6 sm:mb-8 dark:text-ink-400">{tp.lastUpdated}</p>
            <p className="text-[15px] sm:text-[17px] leading-[1.65] text-[#2B3636] mb-0 text-wrap-pretty dark:text-ink-300">{tp.intro}</p>
            <p className="mt-4 text-[14px] sm:text-[15.5px] leading-[1.65] text-[#2B3636] mb-0 text-wrap-pretty dark:text-ink-300">
              {tp.analyticsNote}{' '}
              <Link to="/privacy" className="text-[#1F5C5C] underline underline-offset-2 hover:text-[#0E3A3A] dark:text-primary-300 dark:hover:text-white transition-colors">
                {tp.analyticsLink}
              </Link>
            </p>
            <a href="#delete" className="mt-6 inline-flex items-center min-h-[44px] rounded-full border border-[#1F5C5C] px-5 text-[14px] sm:text-[15px] font-medium text-[#1F5C5C] hover:bg-[#1F5C5C] hover:text-white dark:border-primary-300 dark:text-primary-300 dark:hover:bg-primary-300 dark:hover:text-ink-950 transition-colors">
              {tp.deleteLink}
            </a>
          </div>
        </section>

        <section className="bg-[#FAF6F1] dark:bg-ink-950">
          <div className="max-w-[760px] mx-auto px-4 sm:px-8 pb-20 sm:pb-28">
            <div className="flex flex-col gap-10 sm:gap-14">
              {tp.sections.map((section, index) => (
                <div key={index} id={section.id} className="scroll-mt-20 border-t border-[#D9D3CB] dark:border-primary-500/20 pt-8 sm:pt-10">
                  <h2 className="font-display text-[20px] sm:text-[24px] text-[#0E3A3A] mb-3 sm:mb-4 dark:text-white">{section.heading}</h2>
                  <div className="flex flex-col gap-3 sm:gap-4">
                    {section.paragraphs.map((paragraph, pIndex) => (
                      <p key={pIndex} className="text-[14px] sm:text-[15.5px] leading-[1.65] text-[#2B3636] mb-0 text-wrap-pretty dark:text-ink-300">
                        {paragraph}
                      </p>
                    ))}
                    {section.email && (
                      <a
                        href={`mailto:hidayasoft@gmail.com?subject=${encodeURIComponent(section.email.subject)}`}
                        className="self-start inline-flex items-center min-h-[44px] rounded-full bg-[#1F5C5C] px-5 text-[14px] sm:text-[15px] font-medium text-white hover:bg-[#0E3A3A] dark:bg-primary-300 dark:text-ink-950 dark:hover:bg-white transition-colors"
                      >
                        {section.email.label}
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  )
}
