import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import steadfastLogo from '../assets/couriers/steadfast.svg'
import pathaoLogo from '../assets/couriers/pathao.svg'
import redxLogo from '../assets/couriers/redx.svg'
import mahdAlDhahabImage from '../assets/storefront/mahd-al-dhahab.webp'
import hawasIceImage from '../assets/storefront/hawas-ice.webp'
import elixirAddictImage from '../assets/storefront/elixir-addict.webp'
import diorHommeIntenseImage from '../assets/storefront/dior-homme-intense.webp'
import { useLanguage } from '../contexts/LanguageContext'
import { WHATSAPP } from '../constants/contact'
import { CALM_HEADING_CLASS, CALM_SECTION_CLASS } from '../constants/calmStyles'
import { startErpPageTracking } from '../lib/track'

const HIDAYAERP_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': 'https://hidayasoft.com/erp#webpage',
      url: 'https://hidayasoft.com/erp',
      name: 'HidayaERP: Inventory Software & Online Shop for Bangladesh Sellers',
      isPartOf: { '@id': 'https://hidayasoft.com/#website' },
      description: 'HidayaERP is inventory, sales and purchases software for sellers in Bangladesh who sell on Facebook, Instagram, TikTok, WhatsApp or in a shop: gadgets, fashion, cosmetics, jewellery, perfume, attar and decants. Unit conversion handles items bought by the bottle or carton and sold by the millilitre or piece. An optional online shop adds templates, a free hidayasoft.com web address or your own domain, bKash, Nagad and bank payments you review, and orders that update stock.',
      inLanguage: ['en-US', 'bn-BD'],
    },
    {
      '@type': 'SoftwareApplication',
      '@id': 'https://hidayasoft.com/erp#app',
      name: 'HidayaERP',
      applicationCategory: 'BusinessApplication',
      applicationSubCategory: 'Inventory & Sales Management',
      operatingSystem: 'Web',
      offers: [
        { '@type': 'Offer', name: 'ERP', price: '8000', priceCurrency: 'BDT', eligibleRegion: { '@type': 'Country', name: 'Bangladesh' },
          description: '1-month free trial with no payment. If you continue: one-time ৳5,000 setup fee, then ৳1,000/month (no minimum term) or ৳8,000/year.',
          priceSpecification: [
            { '@type': 'UnitPriceSpecification', priceComponentType: 'https://schema.org/Subscription', price: '1000', priceCurrency: 'BDT', billingDuration: 'P1M', unitCode: 'MON', referenceQuantity: { '@type': 'QuantitativeValue', value: 1, unitCode: 'MON' } },
            { '@type': 'UnitPriceSpecification', priceComponentType: 'https://schema.org/Subscription', price: '8000', priceCurrency: 'BDT', billingDuration: 'P1Y', unitCode: 'ANN', referenceQuantity: { '@type': 'QuantitativeValue', value: 1, unitCode: 'ANN' } },
            { '@type': 'UnitPriceSpecification', priceComponentType: 'https://schema.org/ActivationFee', price: '5000', priceCurrency: 'BDT' },
          ] },
        { '@type': 'Offer', name: 'ERP + Website', price: '20000', priceCurrency: 'BDT', eligibleRegion: { '@type': 'Country', name: 'Bangladesh' },
          description: '1-month free trial with no payment. If you continue: one-time ৳5,000 setup fee, then ৳2,000/month (no minimum term) or ৳20,000/year. Hosted shop, multiple templates, free hidayasoft.com web address or own domain.',
          priceSpecification: [
            { '@type': 'UnitPriceSpecification', priceComponentType: 'https://schema.org/Subscription', price: '2000', priceCurrency: 'BDT', billingDuration: 'P1M', unitCode: 'MON', referenceQuantity: { '@type': 'QuantitativeValue', value: 1, unitCode: 'MON' } },
            { '@type': 'UnitPriceSpecification', priceComponentType: 'https://schema.org/Subscription', price: '20000', priceCurrency: 'BDT', billingDuration: 'P1Y', unitCode: 'ANN', referenceQuantity: { '@type': 'QuantitativeValue', value: 1, unitCode: 'ANN' } },
            { '@type': 'UnitPriceSpecification', priceComponentType: 'https://schema.org/ActivationFee', price: '5000', priceCurrency: 'BDT' },
          ] },
      ],
      description: 'Inventory, sales and purchases software for online and small retail sellers in Bangladesh, with supplier ledgers, team roles, unit conversion (bottle or carton to millilitre or piece) and your own delivery charges, VAT/tax and rounding. Optional online shop for sellers moving from Facebook, Instagram, TikTok or WhatsApp to their own website: templates, customisable layout, a free hidayasoft.com web address or your own domain, bKash/Nagad/bank payments reviewed by you, and orders that update ERP stock. Setup and onboarding with the HidayaSoft team.',
      url: 'https://hidayasoft.com/erp',
      featureList: [
        'Real-time inventory management',
        'Sales, refunds and returns',
        'Purchases and supplier ledgers',
        'Buy-in-bulk, sell-by-piece unit conversion',
        'Custom team roles with view/edit/delete permissions',
        'Reports and insights',
        'Customisable delivery charges, VAT/tax and rounding',
        'Optional hosted e-commerce website with multiple templates',
        'Customisable website look and layout',
        'Free hidayasoft.com web address for your website',
        'Connect your own domain',
        'Website stock and order sync with the ERP',
        'Unit conversion for perfume, attar and decants sold by the millilitre',
        'Online shop website for Facebook, Instagram, TikTok and WhatsApp sellers',
        'bKash, Nagad and bank transfer payments with manual review',
        'Hands-on setup and onboarding by the HidayaSoft team',
      ],
      audience: {
        '@type': 'BusinessAudience',
        audienceType: 'Online sellers on Facebook, Instagram, TikTok and WhatsApp, and small retail and wholesale shops, including perfume, attar, decant, gadget, fashion and cosmetics sellers',
        geographicArea: { '@type': 'Country', name: 'Bangladesh' },
      },
      author: { '@id': 'https://hidayasoft.com/#organization' },
      publisher: { '@id': 'https://hidayasoft.com/#organization' },
      inLanguage: ['en', 'bn'],
      keywords: 'inventory software Bangladesh, ইনভেন্টরি সফটওয়্যার, ecommerce website for Facebook page, ফেসবুক পেজ থেকে ওয়েবসাইট, অনলাইন শপ ওয়েবসাইট, perfume decant inventory, attar business software, আতর ব্যবসা, পারফিউম ডিক্যান্ট, gadget shop inventory software, গ্যাজেট শপ সফটওয়্যার, unit conversion inventory',
    },
  ],
}

const COURIER_LOGOS = [
  { name: 'Steadfast', src: steadfastLogo, width: 124, height: 30, heightClass: 'h-[30px]' },
  { name: 'Pathao', src: pathaoLogo, width: 103, height: 30, heightClass: 'h-[30px]' },
  { name: 'RedX', src: redxLogo, width: 68, height: 26, heightClass: 'h-[26px]' },
]

const CHECK_ICON = (
  <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-calm-accent">
    <path d="M5 12l5 5 9-10" />
  </svg>
)
const FAMILIAR_ICONS = [
  <path key="list" d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" />,
  <g key="box">
    <path d="M21 8 12 3 3 8v8l9 5 9-5V8z" />
    <path d="M3 8l9 5 9-5M12 13v8" />
  </g>,
  <g key="chart">
    <path d="M3 3v18h18" />
    <path d="M7 15l4-4 3 3 6-6" />
  </g>,
]
const STOREFRONT_PRODUCT_IMAGES = [mahdAlDhahabImage, hawasIceImage, elixirAddictImage, diorHommeIntenseImage]
const MOCK_CARD_CLASS = 'flex items-center justify-between gap-2 rounded-xl border border-[#ECE9E0] bg-white px-[11px] py-[9px] dark:border-[#2B3631] dark:bg-[#1B2520]'

/** Hero phone, built in CSS. Light screen by day, dark screen at night (as the night design). Sample numbers only. */
function PhoneMock({ label }) {
  return (
    <div className="relative flex justify-center py-2.5">
      <div aria-hidden="true" className="absolute left-1/2 top-10 h-[380px] w-[380px] max-w-[90%] -translate-x-[30%] rounded-full bg-calm-sand opacity-95" />
      <div role="img" aria-label={label} className="relative w-[300px] rounded-[40px] bg-[#12211B] p-2.5 shadow-calm dark:bg-[#050806] dark:shadow-[0_0_0_1px_#2C3832,0_24px_50px_rgba(0,0,0,0.5)]">
        <div className="flex flex-col overflow-hidden rounded-[31px] bg-[#FBFAF6] text-[#12211B] dark:bg-[#111714] dark:text-[#E6EDE8]">
          <div className="flex items-center justify-between border-b border-[#ECE9E0] bg-white px-[18px] pb-3.5 pt-[22px] dark:border-[#2B3631] dark:bg-[#1B2520]">
            <div>
              <div className="text-xs text-[#5B6660] dark:text-[#A3B1A9]">Today</div>
              <div className="font-calm text-[19px] font-extrabold">Perfume House</div>
            </div>
            <div className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-[#E6EFE8] text-sm font-bold text-[#2F6B54] dark:bg-[#22352B] dark:text-[#8FD0B0]">PH</div>
          </div>
          <div className="grid grid-cols-2 gap-2.5 p-3.5">
            <div className="col-span-2 rounded-2xl bg-[#2F6B54] p-3 text-white dark:bg-[#3A8062]">
              <div className="text-xs text-[#CDE7DA]">Sales today</div>
              <div className="font-calm text-[28px] font-extrabold leading-[1.1]">৳18,450</div>
              <div className="text-xs text-[#D9EBDF]">23 orders · profit ৳4,120</div>
            </div>
            <div className="rounded-[14px] border border-[#ECE9E0] bg-white p-2.5 dark:border-[#2B3631] dark:bg-[#1B2520]">
              <div className="text-[11px] text-[#5B6660] dark:text-[#A3B1A9]">Customer dues</div>
              <div className="text-base font-bold text-[#B4410F] dark:text-[#F39466]">৳3,200</div>
            </div>
            <div className="rounded-[14px] border border-[#ECE9E0] bg-white p-2.5 dark:border-[#2B3631] dark:bg-[#1B2520]">
              <div className="text-[11px] text-[#5B6660] dark:text-[#A3B1A9]">To deliver</div>
              <div className="text-base font-bold">9 parcels</div>
            </div>
          </div>
          <div className="mx-3.5 mb-3 flex items-center gap-[9px] rounded-xl bg-[#FFF1D6] px-[11px] py-[9px] dark:bg-[#35281A]">
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" className="stroke-[#B4410F] dark:stroke-[#F39466]" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 9v4M12 17h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" />
            </svg>
            <div className="text-xs leading-[1.3]"><strong className="text-[#8A3209] dark:text-[#F2B880]">Low stock:</strong> Rose Attar 12ml — 3 left</div>
          </div>
          <div className="px-3.5 pb-1.5 text-xs font-semibold text-[#5B6660] dark:text-[#A3B1A9]">New orders</div>
          <div className="flex flex-col gap-2 px-3.5 pb-4">
            <div className={MOCK_CARD_CLASS}>
              <div>
                <div className="text-[13px] font-semibold">Oud Attar 6ml × 2</div>
                <div className="text-[11px] text-[#5B6660] dark:text-[#A3B1A9]">From Facebook</div>
              </div>
              <span className="rounded-full bg-[#FCE7F1] px-2 py-0.5 text-[11px] font-bold text-[#9B1C5A] dark:bg-[#3A1F2C] dark:text-[#F4A3C6]">bKash paid</span>
            </div>
            <div className={MOCK_CARD_CLASS}>
              <div>
                <div className="text-[13px] font-semibold">Cotton Panjabi — M</div>
                <div className="text-[11px] text-[#5B6660] dark:text-[#A3B1A9]">From your website</div>
              </div>
              <span className="rounded-full bg-[#E6EFE8] px-2 py-0.5 text-[11px] font-bold text-[#2F6B54] dark:bg-[#22352B] dark:text-[#8FD0B0]">COD · Steadfast</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

const HERO_BUTTON_ARROW = (
  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
)
const WHATSAPP_OUTLINE_ICON = (
  <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 11.5a8.4 8.4 0 0 1-12.3 7.5L3 21l2-5.6A8.4 8.4 0 1 1 21 11.5z" />
  </svg>
)

const DISCOVERABLE_POINT_INDEX = 3 // 'Found on Google and AI search' (last storefront point)
// Founding offer banner above the pricing cards: set to false when the 5 places are taken.
const SHOW_SETUP_OFFER = true

const REGULARS_ICONS = [
  <g key="coupon"><path d="M3 9V6h18v3a3 3 0 0 0 0 6v3H3v-3a3 3 0 0 0 0-6z" /><path d="M14.5 9.5l-5 5M9.5 9.5h.01M14.5 14.5h.01" /></g>,
  <path key="points" d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8l-5.4 2.9 1.1-6.1L3.2 9.4l6.1-.8z" />,
  <path key="ads" d="M3 3v18h18M8 17v-5M13 17V8M18 17v-8" />,
]
const BILLING_BUTTON_CLASS = 'inline-flex min-h-11 items-center rounded-full px-[22px] text-base font-bold'
const FEATURE_TILES = [
  { icon: [<path key="a" d="M21 8 12 3 3 8v8l9 5 9-5V8z" />, <path key="b" d="M3 8l9 5 9-5M12 13v8" />] },
  { id: 'transaction-detail', icon: [<path key="a" d="M6 2h12v20l-3-2-3 2-3-2-3 2V2z" />, <path key="b" d="M9 7h6M9 11h6M9 15h4" />] },
  { icon: [<rect key="a" x="2" y="6" width="20" height="13" rx="2" />, <path key="b" d="M2 10h20M6 15h4" />] },
  { icon: [<path key="a" d="M1 4h14v12H1zM15 8h4l3 3v5h-7" />, <circle key="b" cx="6" cy="18" r="2" />, <circle key="c" cx="18" cy="18" r="2" />] },
  { id: 'unit-conversion', icon: [<rect key="a" x="3" y="3" width="8" height="8" rx="1" />, <path key="b" d="M14 14h3v3h-3zM18 18h3v3h-3zM18 14h3M14 18v3" />, <path key="c" d="M11 7h4l2 2" />] },
  { id: 'roles', icon: [<circle key="a" cx="9" cy="8" r="3.5" />, <path key="b" d="M2 20c0-3.5 3-6 7-6s7 2.5 7 6" />, <path key="c" d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14c2.4.6 4 2.8 4 6" />] },
  { icon: [<path key="a" d="M3 3v18h18" />, <path key="b" d="M7 15l4-4 3 3 6-6" />] },
  { icon: [<path key="a" d="M3 9l1.5-5h15L21 9M3 9h18v11H3zM3 9c0 1.7 1.3 3 3 3s3-1.3 3-3c0 1.7 1.3 3 3 3s3-1.3 3-3c0 1.7 1.3 3 3 3s3-1.3 3-3" />] },
]

// '*word*' marks the bold parts of a mock string (same markup in EN and BN, since word order differs)
function renderEmphasis(text) {
  return text.split('*').map((part, index) => (index % 2 === 1 ? <strong key={part}>{part}</strong> : part))
}

const PAGE_URL = 'https://hidayasoft.com/erp'
const PAGE_URL_BN = 'https://hidayasoft.com/erp?lang=bn'

export default function HidayaERPPage() {
  const { t, language } = useLanguage()
  const isBangla = language === 'bn'
  const te = t.hidayaerp
  const location = useLocation()
  const [isYearly, setIsYearly] = useState(false)

  useEffect(() => {
    if (location.hash) {
      const el = document.getElementById(location.hash.slice(1))
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }
  }, [location.hash, location.key])

  useEffect(() => startErpPageTracking(), [])

  const pageUrl = isBangla ? PAGE_URL_BN : PAGE_URL

  const title = isBangla
    ? 'হিদায়াERP: অনলাইন বিক্রেতাদের ইনভেন্টরি সফটওয়্যার ও অনলাইন শপ'
    : 'HidayaERP: Inventory Software & Online Shop for Bangladesh Sellers'
  const description = isBangla
    ? 'ফেসবুক, ইনস্টাগ্রাম ও টিকটক বিক্রেতাদের জন্য ইনভেন্টরি সফটওয়্যার: স্টক, বিক্রয় ও ক্রয় এক জায়গায়, চাইলে নিজের অনলাইন শপ ওয়েবসাইটও। ১ মাস ফ্রি, এরপর ৳৫,০০০ সেটআপ ও মাসে ৳১,০০০ থেকে।'
    : 'Inventory software for Facebook, Instagram and TikTok sellers in Bangladesh, with an optional online shop. Free for 1 month, then ৳5,000 setup + from ৳1,000/month.'

  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="keywords" content="HidayaERP, inventory software Bangladesh, ইনভেন্টরি সফটওয়্যার, ecommerce website for Facebook page, ফেসবুক পেজ থেকে ওয়েবসাইট, অনলাইন শপ ওয়েবসাইট, perfume decant inventory, attar business software, আতর ব্যবসা, পারফিউম ডিক্যান্ট, gadget shop inventory software, গ্যাজেট শপ সফটওয়্যার" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:site_name" content="HidayaSoft" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:image" content="https://hidayasoft.com/og-hidayasoft.jpg" />
        <meta property="og:image:alt" content="HidayaERP — Inventory & sales ERP by HidayaSoft" />
        <meta property="og:locale" content={isBangla ? 'bn_BD' : 'en_US'} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content="https://hidayasoft.com/og-hidayasoft.jpg" />
        <link rel="canonical" href={pageUrl} />
        <link rel="alternate" href={PAGE_URL} hrefLang="en" />
        <link rel="alternate" href={PAGE_URL_BN} hrefLang="bn" />
        <link rel="alternate" href={PAGE_URL} hrefLang="x-default" />
        <script type="application/ld+json">{JSON.stringify(HIDAYAERP_LD)}</script>
      </Helmet>

      <div className="min-h-screen bg-calm-paper transition-colors duration-300">

        {/* ============ HERO ============ */}
        <section id="top" className={`relative overflow-hidden bg-calm-mint ${CALM_SECTION_CLASS}`}>
          <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(#DCE6DE_1.2px,transparent_1.2px)] bg-[length:22px_22px] opacity-70 dark:bg-[radial-gradient(#1F2A24_1.2px,transparent_1.2px)]" />
          <div className="relative mx-auto grid max-w-[1160px] grid-cols-[repeat(auto-fit,minmax(min(440px,100%),1fr))] items-center gap-12 px-6 pb-[72px] pt-14">
            <div className="flex flex-col gap-[22px]">
              <div className="flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-calm-line-green bg-calm-surface px-3 py-[5px] text-sm font-semibold text-calm-accent">
                  {te.hero.badge}
                </span>
              </div>
              <h1 className="m-0 font-calm text-[clamp(40px,5.6vw,68px)] font-extrabold leading-[1.02] tracking-[-0.03em] [text-wrap:balance]">
                {te.hero.titleStart}
                <span className="text-calm-accent">{te.hero.titleAccent}</span>
              </h1>
              <p className="m-0 max-w-[520px] text-xl leading-normal text-calm-muted [text-wrap:pretty]">{te.hero.subtitle}</p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#pricing"
                  className="inline-flex min-h-[54px] items-center gap-2.5 rounded-[14px] bg-calm-green px-[26px] text-lg font-bold text-calm-on-green"
                  data-track="cta_click"
                  data-track-cta-id="hero_see_pricing"
                >
                  {te.hero.startTrial}
                  {HERO_BUTTON_ARROW}
                </a>
                <a
                  href={`${WHATSAPP}?text=${encodeURIComponent(te.nav.whatsappPrefill)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[54px] items-center gap-2.5 rounded-[14px] border-[1.5px] border-[#A9C2B4] bg-calm-surface px-[22px] text-[17px] font-semibold text-calm-ink dark:border-[#3E5247]"
                  data-track="cta_click"
                  data-track-cta-id="hero_whatsapp"
                >
                  {WHATSAPP_OUTLINE_ICON}
                  {te.hero.chatWhatsapp}
                </a>
              </div>
              <div className="flex flex-wrap gap-[18px] text-[15px] text-calm-muted-mid">
                {te.hero.ticks.map((tick) => (
                  <span key={tick} className="inline-flex items-center gap-1.5">
                    {CHECK_ICON}
                    {tick}
                  </span>
                ))}
              </div>
            </div>
            <PhoneMock label={te.hero.mockLabel} />
          </div>
        </section>

        {/* ============ WHO IT'S FOR ============ */}
        <section aria-label={te.hero.builtFor} className={`border-b border-calm-line bg-calm-surface ${CALM_SECTION_CLASS}`}>
          <div className="mx-auto flex max-w-[1160px] flex-wrap items-center justify-center gap-x-3.5 gap-y-2.5 px-6 py-5 text-[15px]">
            <span className="font-medium text-calm-muted-soft">{te.hero.builtFor}</span>
            {te.hero.tags.map((tag) => (
              <span key={tag} className="rounded-full bg-calm-sand-soft px-3.5 py-1.5 font-semibold">
                {tag}
              </span>
            ))}
          </div>
        </section>

        {/* ============ SOUND FAMILIAR ============ */}
        <section id="familiar" className={`bg-calm-paper ${CALM_SECTION_CLASS}`}>
          <div className="mx-auto max-w-[1160px] px-6 pb-10 pt-[88px]">
            <h2 className={`${CALM_HEADING_CLASS} mb-3 text-center`}>{te.familiar.title}</h2>
            <p className="mx-auto mb-11 max-w-[520px] text-center text-lg text-calm-muted-soft">{te.familiar.subtitle}</p>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-5">
              {te.familiar.items.map((item, index) => (
                <div key={item.problem} className="flex flex-col overflow-hidden rounded-[22px] border border-calm-line bg-calm-surface">
                  <div className="flex items-center gap-3 bg-[#F7F3EA] px-6 py-[22px] text-[#6B5A4A] dark:bg-[#23201A] dark:text-[#B8AC9E]">
                    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" className="shrink-0 text-calm-warn">
                      <path d="M6 6l12 12M18 6 6 18" />
                    </svg>
                    <span className="text-[17px] line-through decoration-[#D6A58A]">
                      <span className="sr-only">{te.familiar.beforeLabel} </span>
                      {item.problem}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 px-6 pb-[26px] pt-[22px]">
                    <div className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-calm-tint text-calm-accent">
                      <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        {FAMILIAR_ICONS[index]}
                      </svg>
                    </div>
                    <span className="font-calm text-[22px] font-extrabold leading-[1.2]">
                      <span className="sr-only">{te.familiar.afterLabel} </span>
                      {item.fix}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============ FEATURES ============ */}
        <section id="features" className={`bg-calm-paper ${CALM_SECTION_CLASS}`}>
          <div className="mx-auto max-w-[1160px] px-6 pb-[88px] pt-16">
            <div className="mb-9 flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
              <h2 className={`${CALM_HEADING_CLASS} max-w-[560px]`}>
                {te.features.title}
                <span className="text-calm-accent">{te.features.titleAccent}</span>
              </h2>
              <p className="m-0 max-w-[360px] text-lg text-calm-muted-soft">{te.features.subtitle}</p>
            </div>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-4">
              {te.features.items.map((item, index) => {
                const tile = FEATURE_TILES[index]
                if (!tile) return null
                return (
                  <div key={item.title} id={tile.id} className="flex items-center gap-3.5 rounded-[20px] border border-calm-line bg-calm-surface p-5">
                    <div className="flex h-12 w-12 flex-none items-center justify-center rounded-[14px] bg-calm-tint text-calm-accent">
                      <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        {tile.icon}
                      </svg>
                    </div>
                    <div>
                      <div className="text-lg font-bold">{item.title}</div>
                      <div className="text-[15px] text-calm-muted-soft">{item.description}</div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* ============ YOUR WEBSITE ============ */}
        <section id="storefront" className={`bg-calm-sand-cream ${CALM_SECTION_CLASS}`}>
          <div className="mx-auto max-w-[1160px] px-6 py-[88px]">
            <div className="grid grid-cols-[repeat(auto-fit,minmax(min(420px,100%),1fr))] items-center gap-14">
              <div role="img" aria-label={te.storefront.mockAlt} className="overflow-hidden rounded-[18px] border border-[#E3DCCB] bg-white text-[#12211B] shadow-[0_24px_50px_rgba(60,45,20,0.16)]">
                <div className="flex items-center gap-2.5 border-b border-[#ECE9E0] bg-[#F7F5EF] px-3.5 py-2.5">
                  <div className="flex gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#E2DCCD]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#E2DCCD]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#E2DCCD]" />
                  </div>
                  <div className="min-w-0 flex-1 truncate rounded-lg border border-[#ECE9E0] bg-white px-2.5 py-[3px] text-xs text-[#5B6660]">perfumehouse.hidayasoft.com</div>
                </div>
                <div className="flex items-center justify-between border-b border-[#F0EDE5] px-[18px] py-4">
                  <span className="font-calm text-lg font-extrabold text-[#5A2A12]">{te.storefront.mockShop}</span>
                  <span className="rounded-full bg-[#5A2A12] px-2.5 py-1 text-xs font-bold text-white">{te.storefront.mockCart}</span>
                </div>
                <div className="grid grid-cols-4 gap-2.5 px-[18px] pb-5 pt-4">
                  {te.storefront.mockProducts.map((product, index) => (
                    <div key={product.name} className="flex min-w-0 flex-col gap-1">
                      <div className="aspect-square overflow-hidden rounded-xl border border-[#F0EDE5] bg-white">
                        <img src={STOREFRONT_PRODUCT_IMAGES[index]} alt="" width="320" height="320" loading="lazy" decoding="async" className="block h-full w-full object-contain" />
                      </div>
                      <div className="text-xs font-semibold leading-tight">
                        {product.name} {product.unit && <span className="font-medium text-[#5B6660]">{product.unit}</span>}
                      </div>
                      <div className="text-xs font-bold text-[#5A2A12]">{product.price}</div>
                    </div>
                  ))}
                </div>
                <div className="mx-[18px] mb-[18px] flex items-center justify-between gap-2.5 rounded-xl bg-[#FDF6EA] px-3.5 py-3 text-[13px]">
                  <span>{renderEmphasis(te.storefront.mockPay)}</span>
                  <span className="whitespace-nowrap rounded-lg bg-[#5A2A12] px-2.5 py-1.5 font-bold text-white">{te.storefront.mockOrder}</span>
                </div>
              </div>

              <div className="flex flex-col gap-[22px]">
                <span className="self-start rounded-full bg-[#E1ECE4] px-3 py-[5px] text-sm font-semibold text-[#24543F] dark:bg-calm-tint dark:text-[#A9DDC3]">{te.storefront.badge}</span>
                <h2 className={CALM_HEADING_CLASS}>{te.storefront.title}</h2>
                <p className="m-0 max-w-[480px] text-lg text-[#4E5A54] dark:text-calm-muted-soft">{te.storefront.subtitle}</p>
                <div className="flex flex-col gap-3 text-[17px]">
                  {te.storefront.points.map((point, index) => (
                    <div key={point} id={index === DISCOVERABLE_POINT_INDEX ? 'discoverable' : undefined} className="flex items-center gap-3">
                      <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" className="flex-none text-calm-accent">
                        <path d="M5 12l5 5 9-10" />
                      </svg>
                      {point}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============ REPEAT CUSTOMERS ============ */}
        <section id="regulars" className={`bg-calm-paper ${CALM_SECTION_CLASS}`}>
          <div className="mx-auto max-w-[1160px] px-6 py-[88px]">
            <div className="mb-9 flex flex-col items-start gap-4">
              <h2 className={CALM_HEADING_CLASS}>{te.regulars.title}</h2>
              <span className="rounded-full bg-calm-tint px-3 py-[5px] text-sm font-semibold text-calm-accent">{te.regulars.label}</span>
            </div>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-4">
              {te.regulars.items.map((item, index) => (
                <div key={item.title} className="flex items-start gap-3.5 rounded-[20px] border border-calm-line bg-calm-surface p-5 sm:gap-4 sm:p-6">
                  <div className="flex h-12 w-12 flex-none items-center justify-center rounded-[14px] bg-calm-tint text-calm-accent">
                    <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      {REGULARS_ICONS[index]}
                    </svg>
                  </div>
                  <div className="min-w-0">
                    <h3 className="m-0 text-xl font-bold leading-[1.3]">{item.title}</h3>
                    <p className="m-0 mt-1 text-base text-calm-muted-soft">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
            {/* Not part of any plan: kept outside the "included" cards on purpose. */}
            <div className="mt-10 flex flex-col items-start gap-2 border-t border-calm-line pt-7">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                <h3 className="m-0 text-xl font-bold leading-[1.3]">{te.regulars.email.title}</h3>
                <span className="rounded-full bg-calm-sand px-3 py-1 text-sm font-bold text-calm-ink">{te.regulars.email.badge}</span>
              </div>
              <p className="m-0 text-base text-calm-muted-soft">
                {te.regulars.email.description}{' '}
                <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="font-semibold text-calm-accent underline underline-offset-4">
                  {te.regulars.email.cta}
                </a>
              </p>
            </div>
          </div>
        </section>

        {/* ============ COURIERS ============ */}
        <section id="couriers" className={`border-b border-calm-line bg-calm-surface ${CALM_SECTION_CLASS}`}>
          <div className="mx-auto flex max-w-[1160px] flex-wrap items-center justify-center gap-x-10 gap-y-5 px-6 py-9">
            <span className="text-[17px] font-semibold">{te.couriers.title}</span>
            <ul role="list" className="m-0 flex list-none flex-wrap items-center gap-8 p-0 dark:gap-7 dark:rounded-[14px] dark:bg-[#F4F6F4] dark:px-5 dark:py-2.5">
              {COURIER_LOGOS.map(({ name, src, width, height, heightClass }) => (
                <li key={name} className="flex">
                  <img src={src} alt={name} width={width} height={height} loading="lazy" className={`${heightClass} w-auto`} />
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ============ HOW IT WORKS ============ */}
        <section id="how-it-works" className={`bg-calm-paper ${CALM_SECTION_CLASS}`}>
          <div className="mx-auto max-w-[1160px] px-6 py-[88px]">
            <h2 className={`${CALM_HEADING_CLASS} mb-11 text-center`}>{te.howItWorks.title}</h2>
            <ol className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-5 p-0">
              {te.howItWorks.steps.map((step, index) => (
                <li key={step.title} className="flex items-start gap-4 rounded-[20px] border border-calm-line bg-calm-surface p-6">
                  <span className="flex h-12 w-12 flex-none items-center justify-center rounded-full bg-calm-green font-calm text-[22px] font-extrabold text-calm-on-green">{index + 1}</span>
                  <div>
                    <div className="text-[19px] font-bold">{step.title}</div>
                    <div className="text-base text-calm-muted-soft">{step.description}</div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ============ PRICING ============ */}
        <section id="pricing" className={`bg-calm-mint ${CALM_SECTION_CLASS}`}>
          <div className="mx-auto max-w-[1000px] px-6 py-[88px]">
            <h2 className={`${CALM_HEADING_CLASS} mb-3 text-center`}>{te.pricing.title}</h2>
            <p className="mx-auto mb-7 max-w-[560px] text-center text-lg text-calm-muted-mid">{te.pricing.subtitle}</p>

            <div className="mb-8 flex justify-center">
              <div role="group" aria-label={te.pricing.billingLabel} className="flex gap-1 rounded-full border border-calm-line-green bg-calm-surface p-[5px]">
                <button
                  type="button"
                  aria-pressed={!isYearly}
                  onClick={() => setIsYearly(false)}
                  className={`${BILLING_BUTTON_CLASS} ${isYearly ? 'text-calm-muted' : 'bg-calm-green text-calm-on-green'}`}
                >
                  {te.pricing.monthlyLabel}
                </button>
                <button
                  type="button"
                  aria-pressed={isYearly}
                  onClick={() => setIsYearly(true)}
                  className={`${BILLING_BUTTON_CLASS} gap-2 ${isYearly ? 'bg-calm-green text-calm-on-green' : 'text-calm-muted'}`}
                >
                  {te.pricing.yearlyLabel}
                  <span className={`rounded-full px-2 py-0.5 text-xs ${isYearly ? 'bg-calm-on-green text-calm-green' : 'bg-calm-green text-calm-on-green'}`}>{te.pricing.saveBadge}</span>
                </button>
              </div>
            </div>

            {SHOW_SETUP_OFFER && (
              <div className="mb-9 flex flex-wrap items-center justify-between gap-x-8 gap-y-5 rounded-3xl bg-calm-sand p-6 sm:px-8 sm:py-7">
                <div className="max-w-[560px] flex-[1_1_320px]">
                  <p className="m-0 font-calm text-[clamp(22px,2.6vw,28px)] font-extrabold leading-[1.2] [text-wrap:balance]">{te.pricing.offer.title}</p>
                  <p className="m-0 mt-1.5 text-calm-muted [text-wrap:balance]">{te.pricing.offer.description}</p>
                </div>
                <a
                  href={`${WHATSAPP}?text=${encodeURIComponent(te.pricing.offer.whatsappPrefill)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[52px] items-center gap-2.5 rounded-[14px] bg-calm-green px-6 text-[17px] font-bold text-calm-on-green"
                  data-track="cta_click"
                  data-track-cta-id="pricing_offer_whatsapp"
                >
                  {WHATSAPP_OUTLINE_ICON}
                  {te.pricing.offer.cta}
                </a>
              </div>
            )}

            <div className="grid grid-cols-[repeat(auto-fit,minmax(min(320px,100%),1fr))] items-stretch gap-5">
              {te.pricing.plans.map((plan) => {
                const highlighted = Boolean(plan.badge)
                const billing = isYearly ? plan.yearly : plan.monthly
                return (
                  <div
                    key={plan.id}
                    className={`relative flex flex-col gap-5 rounded-3xl bg-calm-surface p-[30px] ${highlighted ? 'ring-2 ring-calm-accent-line' : ''}`}
                  >
                    {plan.badge && (
                      <span className="absolute -top-3.5 right-6 rounded-full bg-calm-green px-3 py-1 text-[13px] font-bold text-calm-on-green">{plan.badge}</span>
                    )}
                    <div>
                      <h3 className="m-0 text-xl font-bold">{plan.name}</h3>
                      <div className="text-[15px] text-calm-muted-soft">{plan.description}</div>
                    </div>
                    <div className="flex flex-wrap items-baseline gap-x-1.5">
                      <span className="font-calm text-[52px] font-extrabold leading-none tracking-[-0.02em]">{billing.price}</span>
                      <span className="text-base text-calm-muted-soft">{billing.period}</span>
                    </div>
                    <div className="flex flex-1 flex-col gap-2.5 text-base">
                      {plan.features.map((feature) => (
                        <div key={feature} className="flex items-center gap-2.5">
                          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="flex-none text-calm-accent">
                            <path d="M5 12l5 5 9-10" />
                          </svg>
                          {feature}
                        </div>
                      ))}
                    </div>
                    <a
                      href={`${WHATSAPP}?text=${encodeURIComponent(plan.whatsappPrefill)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex min-h-[52px] items-center justify-center rounded-[14px] border-2 text-[17px] font-bold ${highlighted ? 'border-calm-green bg-calm-green text-calm-on-green' : 'border-calm-accent-line text-calm-accent'}`}
                      data-track="pricing_click"
                      data-track-plan={plan.id}
                      data-track-cta="start_free_month"
                      data-track-language={language}
                    >
                      {te.pricing.startCta}
                    </a>
                  </div>
                )
              })}
            </div>

            <p className="mx-auto mt-7 max-w-[620px] text-center text-[15px] text-calm-muted-mid">{te.pricing.footnote}</p>

            <div className="mx-auto mt-12 flex max-w-[720px] flex-col gap-2.5">
              {te.pricing.faq.map((item, index) => (
                <details key={item.question} className="rounded-[14px] border border-calm-line-green bg-calm-surface px-5 py-1.5">
                  <summary
                    data-track="faq_open"
                    data-track-question-id={`faq_${index + 1}`}
                    className="list-item min-h-11 cursor-pointer py-2.5 text-[17px] font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-calm-accent focus-visible:ring-offset-2 focus-visible:ring-offset-calm-surface"
                  >
                    {item.question}
                  </summary>
                  <div className="flex flex-col gap-2 pb-3 pt-1 text-base text-calm-muted">
                    {item.answer.map((line) => (
                      <p key={line} className="m-0">{line}</p>
                    ))}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ============ CONTACT CTA ============ */}
        <section id="contact" className={`bg-calm-sand-warm ${CALM_SECTION_CLASS}`}>
          <div className="mx-auto flex max-w-[1160px] flex-wrap items-center justify-between gap-x-10 gap-y-6 px-6 py-16">
            <div className="max-w-[600px] flex-[1_1_360px]">
              <h2 className={`${CALM_HEADING_CLASS} mb-2 !text-[clamp(30px,3.6vw,42px)]`}>{te.contact.title}</h2>
              <p className="m-0 text-lg text-calm-muted-mid">{te.contact.subtitle}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={`${WHATSAPP}?text=${encodeURIComponent(te.nav.whatsappPrefill)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[54px] items-center gap-2.5 rounded-[14px] border-2 border-calm-green bg-calm-green px-6 text-[17px] font-bold text-calm-on-green"
                data-track="cta_click"
                data-track-cta-id="contact_whatsapp"
              >
                {WHATSAPP_OUTLINE_ICON}
                {te.contact.whatsappCta}
              </a>
            </div>
          </div>
        </section>

        {/* ============ HIRING STRIP ============ */}
        <section id="hiring" aria-label={te.hiring.label} className={`bg-calm-surface ${CALM_SECTION_CLASS}`}>
          <div className="mx-auto flex max-w-[1160px] flex-wrap items-center justify-between gap-x-8 gap-y-3 px-6 py-7">
            <p className="m-0 text-lg">
              <strong>{te.hiring.title}</strong> <span className="text-calm-muted-mid">{te.hiring.subtitle}</span>
            </p>
            <Link
              to="/erp/careers"
              className="inline-flex min-h-11 items-center gap-2 font-bold text-calm-accent underline underline-offset-4"
              data-track="cta_click"
              data-track-cta-id="hiring_see_job"
            >
              {te.hiring.cta}
              {HERO_BUTTON_ARROW}
            </Link>
          </div>
        </section>

      </div>
    </>
  )
}
