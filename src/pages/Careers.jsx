import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { useLanguage } from '../contexts/LanguageContext'
import { EMAIL, JOB_APPLICATION_MAILTO } from '../constants/contact'
import { CALM_HEADING_CLASS, CALM_SECTION_CLASS } from '../constants/calmStyles'

const PAGE_URL = 'https://hidayasoft.com/erp/careers'
const PAGE_URL_BN = `${PAGE_URL}?lang=bn`
const COPIED_RESET_MS = 2500

const CONTAINER_CLASS = 'mx-auto max-w-[1160px] px-6 py-16 md:py-20'
const TWO_COLUMN_CLASS = 'grid grid-cols-[repeat(auto-fit,minmax(min(420px,100%),1fr))] gap-x-16 gap-y-12'
const FOCUS_CLASS = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-calm-accent focus-visible:ring-offset-2 focus-visible:ring-offset-calm-surface'

const CHECK_ICON = (
  <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" className="mt-[3px] flex-none text-calm-accent">
    <path d="M5 12l5 5 9-10" />
  </svg>
)
const ARROW_ICON = (
  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
)

function CheckList({ title, items, noteTitle, note }) {
  return (
    <div className="flex flex-col">
      <h2 className={`${CALM_HEADING_CLASS} mb-6 !text-[clamp(28px,3.4vw,40px)]`}>{title}</h2>
      <ul className="m-0 flex list-none flex-col gap-3.5 p-0 text-lg">
        {items.map((item) => (
          <li key={item} className="flex gap-3">
            {CHECK_ICON}
            <span>{item}</span>
          </li>
        ))}
      </ul>
      <p className="m-0 mt-7 rounded-[14px] bg-calm-tint px-[18px] py-4">
        <strong>{noteTitle}</strong> {note}
      </p>
    </div>
  )
}

function CopyEmailButton({ label, copiedLabel }) {
  const [isCopied, setIsCopied] = useState(false)
  const timerRef = useRef(null)

  useEffect(() => () => window.clearTimeout(timerRef.current), [])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
    } catch {
      return // clipboard blocked: the address stays visible above, so it can be copied by hand
    }
    setIsCopied(true)
    window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => setIsCopied(false), COPIED_RESET_MS)
  }

  return (
    <button
      type="button"
      onClick={copyEmail}
      data-track="cta_click"
      data-track-cta-id="careers_copy_email"
      className={`inline-flex min-h-12 items-center rounded-xl border-[1.5px] border-[#A9C2B4] bg-calm-surface px-[18px] text-base font-bold text-calm-accent dark:border-[#3E5247] ${FOCUS_CLASS}`}
    >
      <span aria-live="polite">{isCopied ? copiedLabel : label}</span>
    </button>
  )
}

export default function CareersPage() {
  const { t, language } = useLanguage()
  const isBangla = language === 'bn'
  const tc = t.hidayaerp.careers
  const pageUrl = isBangla ? PAGE_URL_BN : PAGE_URL

  return (
    <>
      <Helmet>
        <title>{tc.seo.title}</title>
        <meta name="description" content={tc.seo.description} />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:title" content={tc.seo.title} />
        <meta property="og:description" content={tc.seo.description} />
        <meta property="og:image:alt" content={tc.seo.title} />
        <meta name="twitter:title" content={tc.seo.title} />
        <meta name="twitter:description" content={tc.seo.description} />
        <link rel="canonical" href={pageUrl} />
        <link rel="alternate" href={PAGE_URL} hrefLang="en" />
        <link rel="alternate" href={PAGE_URL_BN} hrefLang="bn" />
        <link rel="alternate" href={PAGE_URL} hrefLang="x-default" />
      </Helmet>

      <div className="min-h-screen bg-calm-paper transition-colors duration-300">

        {/* ============ HERO ============ */}
        <section id="top" className={`relative overflow-hidden bg-calm-mint ${CALM_SECTION_CLASS}`}>
          <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(#DCE6DE_1.2px,transparent_1.2px)] bg-[length:22px_22px] opacity-70 dark:bg-[radial-gradient(#1F2A24_1.2px,transparent_1.2px)]" />
          <div className={`relative mx-auto max-w-[1160px] items-center px-6 pb-20 pt-10 md:pt-14 ${TWO_COLUMN_CLASS}`}>
            <div className="flex flex-col gap-[22px]">
              <nav aria-label={tc.breadcrumbLabel} className="text-[15px] text-calm-muted">
                <Link to="/erp" className="font-semibold text-calm-accent underline underline-offset-4">HidayaERP</Link>
                <span aria-hidden="true"> / </span>
                <span aria-current="page">{t.hidayaerp.nav.careers}</span>
              </nav>
              <h1 className="m-0 font-calm text-[clamp(42px,6vw,76px)] font-extrabold leading-[1.02] tracking-[-0.03em]">
                {tc.hero.titleStart}
                <span className="text-calm-accent">{tc.hero.titleAccent}</span>
              </h1>
              <p className="m-0 max-w-[500px] text-xl leading-normal text-calm-muted [text-wrap:pretty]">{tc.hero.subtitle}</p>
              <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                {tc.hero.facts.map((fact) => (
                  <li key={fact} className="rounded-full border border-calm-line-green bg-calm-surface px-3.5 py-1.5 text-base font-semibold">{fact}</li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-3">
                <a
                  href={JOB_APPLICATION_MAILTO}
                  data-track="cta_click"
                  data-track-cta-id="careers_hero_apply"
                  className={`inline-flex min-h-[54px] items-center rounded-[14px] bg-calm-green px-[26px] text-lg font-bold text-calm-on-green ${FOCUS_CLASS}`}
                >
                  {tc.applyCta}
                </a>
                <a
                  href="#product"
                  className={`inline-flex min-h-[54px] items-center rounded-[14px] border-[1.5px] border-[#A9C2B4] bg-calm-surface px-[22px] text-[17px] font-semibold text-calm-ink dark:border-[#3E5247] ${FOCUS_CLASS}`}
                >
                  {tc.hero.productCta}
                </a>
              </div>
            </div>

            <div className="relative flex justify-center">
              <div aria-hidden="true" className="absolute -right-10 -top-11 h-[300px] w-[300px] rounded-full bg-calm-sand" />
              <div className="relative w-full max-w-[480px] rounded-[26px] bg-calm-surface px-8 pb-3 pt-7 shadow-calm dark:shadow-[0_0_0_1px_#2C3832,0_24px_50px_rgba(0,0,0,0.5)]">
                <h2 className="m-0 mb-2 text-lg font-bold text-calm-accent">{tc.pay.title}</h2>
                <div className="pb-5">
                  <div className="font-calm text-[56px] font-extrabold leading-[1.05] tracking-[-0.02em]">{tc.pay.salary}</div>
                  <div className="text-calm-muted-mid">{tc.pay.salaryNote}</div>
                </div>
                {tc.pay.extras.map((extra) => (
                  <div key={extra.title} className="border-t border-calm-line py-5">
                    <div className="font-calm text-[26px] font-extrabold leading-[1.2]">{extra.title}</div>
                    <div className="text-calm-muted-mid">{extra.note}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ============ WHAT YOU'LL DO ============ */}
        <section id="duties" className={`bg-calm-surface ${CALM_SECTION_CLASS}`}>
          <div className={CONTAINER_CLASS}>
            <h2 className={`${CALM_HEADING_CLASS} mb-9`}>{tc.duties.title}</h2>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-8">
              {tc.duties.items.map((item) => (
                <div key={item.title} className="border-t-2 border-calm-accent-line pt-[18px]">
                  <h3 className="m-0 text-xl font-bold leading-[1.3]">{item.title}</h3>
                  <p className="m-0 mt-1.5 text-calm-muted-mid">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============ THE PRODUCT ============ */}
        <section id="product" className={`bg-calm-sand-cream ${CALM_SECTION_CLASS}`}>
          <div className={CONTAINER_CLASS}>
            <div className="mb-9 flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
              <div className="max-w-[620px]">
                <h2 className={CALM_HEADING_CLASS}>{tc.product.title}</h2>
                <p className="m-0 mt-3 text-lg text-calm-muted">{tc.product.subtitle}</p>
              </div>
              <Link
                to="/erp"
                data-track="cta_click"
                data-track-cta-id="careers_explore_erp"
                className="inline-flex min-h-11 items-center gap-2 text-lg font-bold text-calm-accent underline underline-offset-4"
              >
                {tc.product.cta}
                {ARROW_ICON}
              </Link>
            </div>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-5">
              {t.hidayaerp.familiar.items.map((item) => (
                <div key={item.problem} className="overflow-hidden rounded-[22px] border border-calm-line bg-calm-surface">
                  <div className="bg-[#F7F3EA] px-6 py-[18px] text-[#6B5A4A] dark:bg-[#23201A] dark:text-[#B8AC9E]">
                    <span className="block text-sm font-semibold">{tc.product.sellerLabel}</span>
                    {item.problem}
                  </div>
                  <div className="px-6 pb-[22px] pt-[18px]">
                    <span className="block text-sm font-semibold text-calm-accent">{tc.product.youLabel}</span>
                    <span className="font-calm text-[21px] font-extrabold leading-[1.25]">{item.fix}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============ REQUIREMENTS & BENEFITS ============ */}
        <section id="requirements" className={`bg-calm-paper ${CALM_SECTION_CLASS}`}>
          <div className={`${CONTAINER_CLASS} ${TWO_COLUMN_CLASS}`}>
            <CheckList {...tc.requirements} />
            <CheckList {...tc.benefits} />
          </div>
        </section>

        {/* ============ HOW TO APPLY ============ */}
        <section id="apply" className={`bg-calm-mint ${CALM_SECTION_CLASS}`}>
          <div className={`${CONTAINER_CLASS} ${TWO_COLUMN_CLASS} items-start`}>
            <div>
              <h2 className={`${CALM_HEADING_CLASS} mb-7`}>{tc.process.title}</h2>
              <ol className="m-0 flex list-none flex-col gap-6 p-0">
                {tc.process.steps.map((step, index) => (
                  <li key={step.title} className="flex gap-4">
                    <span aria-hidden="true" className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-calm-green font-calm text-lg font-extrabold text-calm-on-green">
                      {isBangla ? (index + 1).toLocaleString('bn-BD') : index + 1}
                    </span>
                    <div>
                      <h3 className="m-0 text-xl font-bold leading-[1.3]">{step.title}</h3>
                      <p className="m-0 mt-1 text-calm-muted">{step.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div className="flex flex-col gap-5 rounded-[26px] bg-calm-surface p-7 sm:p-8">
              <div>
                <h2 className="m-0 text-lg font-bold text-calm-accent">{tc.apply.title}</h2>
                <a
                  href={JOB_APPLICATION_MAILTO}
                  data-track="cta_click"
                  data-track-cta-id="careers_email_address"
                  className="font-calm text-[clamp(22px,2.6vw,32px)] font-extrabold tracking-[-0.01em] text-calm-ink underline decoration-2 underline-offset-[6px] [overflow-wrap:anywhere]"
                >
                  {EMAIL}
                </a>
              </div>
              <p className="m-0 rounded-[14px] bg-calm-sand-warm px-[18px] py-4">
                <strong>{tc.apply.noteTitle}</strong> {tc.apply.note}
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={JOB_APPLICATION_MAILTO}
                  data-track="cta_click"
                  data-track-cta-id="careers_apply"
                  className={`inline-flex min-h-12 items-center rounded-xl bg-calm-green px-[26px] text-base font-bold text-calm-on-green ${FOCUS_CLASS}`}
                >
                  {tc.applyCta}
                </a>
                <CopyEmailButton label={tc.apply.copyEmail} copiedLabel={tc.apply.copied} />
              </div>
            </div>
          </div>
        </section>

      </div>
    </>
  )
}
