import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import {
  Package,
  ShoppingCart,
  Truck,
  ArrowLeftRight,
  ShieldCheck,
  BarChart3,
  CheckCircle2,
  Mail,
  UserCog,
  Building2,
  Eye,
  Users,
  Layers,
  CalendarCheck,
  Store,
  LayoutTemplate,
  Languages,
  ShoppingBag,
  Wallet,
  RefreshCw,
  ArrowRight,
} from 'lucide-react'
import Reveal from '../components/Reveal'
import WhatsAppIcon from '../components/WhatsAppIcon'
import { useLanguage } from '../contexts/LanguageContext'
import { EMAIL, WHATSAPP } from '../constants/contact'

const HIDAYAERP_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': 'https://hidayasoft.com/erp#webpage',
      url: 'https://hidayasoft.com/erp',
      name: 'HidayaERP: Inventory Software & Online Shop for Bangladesh Sellers',
      isPartOf: { '@id': 'https://hidayasoft.com/#website' },
      description: 'HidayaERP is inventory, sales and purchases software for sellers in Bangladesh who sell on Facebook, Instagram, TikTok, WhatsApp or in a shop: gadgets, fashion, cosmetics, jewellery, perfume, attar and decants. Unit conversion handles items bought by the bottle or carton and sold by the millilitre or piece. An optional online shop adds templates, a free yourshop.hidayasoft.com address or your own domain, bKash, Nagad and bank payments you review, and orders that update stock.',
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
        { '@type': 'Offer', name: 'ERP Only', price: '8000', priceCurrency: 'BDT', eligibleRegion: { '@type': 'Country', name: 'Bangladesh' },
          description: '1-month free trial with no payment. If you continue: one-time ৳5,000 setup fee, then ৳1,000/month (no minimum term) or ৳8,000/year.',
          priceSpecification: [
            { '@type': 'UnitPriceSpecification', priceComponentType: 'https://schema.org/Subscription', price: '1000', priceCurrency: 'BDT', billingDuration: 'P1M', unitCode: 'MON', referenceQuantity: { '@type': 'QuantitativeValue', value: 1, unitCode: 'MON' } },
            { '@type': 'UnitPriceSpecification', priceComponentType: 'https://schema.org/Subscription', price: '8000', priceCurrency: 'BDT', billingDuration: 'P1Y', unitCode: 'ANN', referenceQuantity: { '@type': 'QuantitativeValue', value: 1, unitCode: 'ANN' } },
            { '@type': 'UnitPriceSpecification', priceComponentType: 'https://schema.org/ActivationFee', price: '5000', priceCurrency: 'BDT' },
          ] },
        { '@type': 'Offer', name: 'ERP + Storefront', price: '20000', priceCurrency: 'BDT', eligibleRegion: { '@type': 'Country', name: 'Bangladesh' },
          description: '1-month free trial with no payment. If you continue: one-time ৳5,000 setup fee, then ৳2,000/month (no minimum term) or ৳20,000/year. Hosted shop, multiple templates, free hidayasoft.com subdomain or own domain.',
          priceSpecification: [
            { '@type': 'UnitPriceSpecification', priceComponentType: 'https://schema.org/Subscription', price: '2000', priceCurrency: 'BDT', billingDuration: 'P1M', unitCode: 'MON', referenceQuantity: { '@type': 'QuantitativeValue', value: 1, unitCode: 'MON' } },
            { '@type': 'UnitPriceSpecification', priceComponentType: 'https://schema.org/Subscription', price: '20000', priceCurrency: 'BDT', billingDuration: 'P1Y', unitCode: 'ANN', referenceQuantity: { '@type': 'QuantitativeValue', value: 1, unitCode: 'ANN' } },
            { '@type': 'UnitPriceSpecification', priceComponentType: 'https://schema.org/ActivationFee', price: '5000', priceCurrency: 'BDT' },
          ] },
      ],
      description: 'Inventory, sales and purchases software for online and small retail sellers in Bangladesh, with supplier ledgers, team roles, unit conversion (bottle or carton to millilitre or piece) and your own delivery charges, VAT/tax and rounding. Optional online shop for sellers moving from Facebook, Instagram, TikTok or WhatsApp to their own website: templates, customisable layout, a free yourshop.hidayasoft.com address or your own domain, bKash/Nagad/bank payments reviewed by you, and orders that update ERP stock. Setup and onboarding with the HidayaSoft team.',
      url: 'https://hidayasoft.com/erp',
      featureList: [
        'Real-time inventory management',
        'Sales, refunds and returns',
        'Purchases and supplier ledgers',
        'Buy-in-bulk, sell-by-piece unit conversion',
        'Custom team roles with view/edit/delete permissions',
        'Reports and insights',
        'Customisable delivery charges, VAT/tax and rounding',
        'Optional hosted online storefront with multiple templates',
        'Customisable storefront look and layout',
        'Free hidayasoft.com subdomain for your storefront',
        'Connect your own domain',
        'Storefront stock and order sync with the ERP',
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

const FEATURE_ICONS = [Package, ShoppingCart, Truck, ArrowLeftRight, ShieldCheck, BarChart3]
const STOREFRONT_ICONS = [Store, LayoutTemplate, Languages, ShoppingBag, Wallet, RefreshCw]
const ROLE_ICONS = [UserCog, Building2, Eye, Users]

function StatTile({ label, value, tone = 'default' }) {
  const toneClass =
    tone === 'up'
      ? 'text-primary-700 dark:text-primary-300'
      : tone === 'down'
        ? 'text-red-500 dark:text-red-400'
        : 'text-ink-900 dark:text-white'
  return (
    <div className="rounded-xl bg-[#f6f2ea] dark:bg-ink-700/50 px-3.5 py-3 sm:px-4 sm:py-3.5">
      <div className="text-[11px] sm:text-xs text-ink-500 dark:text-ink-400 mb-1">{label}</div>
      <div className={`text-sm sm:text-base font-display font-bold ${toneClass}`}>{value}</div>
    </div>
  )
}

/** Hero mockup — dashboard overview snippet */
function DashboardMock() {
  const tabs = ['Overview', 'Sales', 'Purchases', 'Statement']
  const items = [
    { name: 'Earbuds Pro', pct: 92 },
    { name: 'Cotton Panjabi', pct: 74 },
    { name: 'Rose Attar 12ml', pct: 58 },
  ]
  return (
    <div className="rounded-2xl sm:rounded-3xl border border-ink-100 dark:border-ink-700 bg-white dark:bg-ink-800 shadow-soft p-4 sm:p-6">
      <div className="flex items-center justify-between gap-3 mb-4 sm:mb-5">
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          {tabs.map((tab, i) => (
            <span
              key={tab}
              className={`shrink-0 text-[11px] sm:text-xs font-medium px-2.5 sm:px-3 py-1.5 rounded-full ${
                i === 0
                  ? 'bg-primary-700 text-white'
                  : 'text-ink-500 dark:text-ink-400'
              }`}
            >
              {tab}
            </span>
          ))}
        </div>
        <span className="shrink-0 text-[10px] sm:text-xs font-medium text-ink-400 dark:text-ink-500">This month</span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3 mb-4 sm:mb-5">
        <StatTile label="Sales total" value="৳6,16,480" tone="up" />
        <StatTile label="Purchases total" value="৳12,20,000" />
        <StatTile label="Payments received" value="৳3,62,400" tone="up" />
        <StatTile label="Customer dues" value="৳2,42,430" tone="down" />
        <StatTile label="Supplier payables" value="৳9,88,300" tone="down" />
        <StatTile label="Gross profit" value="৳2,41,800" tone="up" />
      </div>

      <div className="rounded-xl border border-ink-100 dark:border-ink-700 p-3.5 sm:p-4">
        <div className="text-[11px] sm:text-xs font-semibold text-ink-500 dark:text-ink-400 mb-2.5 sm:mb-3">
          Top selling items
        </div>
        <div className="space-y-2.5">
          {items.map((it) => (
            <div key={it.name} className="flex items-center gap-2.5 sm:gap-3">
              <span className="text-[11px] sm:text-xs text-ink-600 dark:text-ink-300 w-24 sm:w-28 shrink-0 truncate">
                {it.name}
              </span>
              <div className="h-1.5 flex-1 rounded-full bg-ink-100 dark:bg-ink-700 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-primary-500 to-primary-700"
                  style={{ width: `${it.pct}%` }}
                />
              </div>
              <span className="text-[10px] sm:text-[11px] font-semibold text-ink-500 dark:text-ink-400 w-8 text-right">
                {it.pct}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/** Unit-conversion section mockup — add-sale item row */
function OrderFormMock() {
  return (
    <div className="mx-auto max-w-sm rounded-2xl sm:rounded-3xl border border-ink-100 dark:border-ink-700 bg-white dark:bg-ink-800 shadow-soft p-4 sm:p-5">
      <div className="flex items-center justify-between mb-3.5 sm:mb-4">
        <span className="text-xs sm:text-sm font-display font-bold text-ink-900 dark:text-white">Add item</span>
        <span className="chip bg-primary-50 text-primary-700 dark:bg-primary-500/15 dark:text-primary-300 !text-[10px]">
          Line 01
        </span>
      </div>

      <div className="rounded-xl bg-[#f6f2ea] dark:bg-ink-700/40 px-3.5 py-2.5 sm:px-4 sm:py-3 mb-3">
        <div className="text-[10px] sm:text-[11px] text-ink-500 dark:text-ink-400 mb-1">Item</div>
        <div className="text-xs sm:text-sm font-semibold text-ink-900 dark:text-white">USB-C Charger — Carton of 50</div>
      </div>

      <div className="grid grid-cols-2 gap-2.5 sm:gap-3 mb-3">
        <div className="rounded-xl border border-ink-100 dark:border-ink-700 px-3 py-2 sm:px-3.5 sm:py-2.5">
          <div className="text-[10px] sm:text-[11px] text-ink-500 dark:text-ink-400 mb-1">Purchase unit</div>
          <div className="text-xs sm:text-sm font-semibold text-ink-900 dark:text-white">1 Carton</div>
        </div>
        <div className="rounded-xl border-2 border-primary-500 px-3 py-2 sm:px-3.5 sm:py-2.5 bg-primary-50/60 dark:bg-primary-500/10">
          <div className="text-[10px] sm:text-[11px] text-primary-700 dark:text-primary-300 mb-1">Sale unit</div>
          <div className="text-xs sm:text-sm font-semibold text-ink-900 dark:text-white">3 Pcs</div>
        </div>
      </div>

      <div className="flex items-center gap-2 mb-3.5 sm:mb-4 text-[10px] sm:text-[11px] text-ink-500 dark:text-ink-400">
        <ArrowLeftRight className="h-3.5 w-3.5 text-primary-600 dark:text-primary-400 shrink-0" />
        Converted automatically — 3 pcs deducted from a carton of 50
      </div>

      <div className="flex items-center justify-between pt-3 sm:pt-3.5 border-t border-ink-100 dark:border-ink-700">
        <span className="text-[11px] sm:text-xs text-ink-500 dark:text-ink-400">Line total</span>
        <span className="text-sm sm:text-base font-display font-bold text-ink-900 dark:text-white">৳1,350.00</span>
      </div>
    </div>
  )
}

/** Transaction-detail section mockup — sales order page */
function OrderDetailMock() {
  const rows = [
    { item: 'Cotton Panjabi — M', qty: '1 pc', total: '৳750' },
    { item: 'Oud Attar 4ml', qty: '4 ml', total: '৳320' },
  ]
  return (
    <div className="rounded-2xl sm:rounded-3xl border border-ink-100 dark:border-ink-700 bg-white dark:bg-ink-800 shadow-soft p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4 sm:mb-5">
        <div>
          <div className="text-[10px] sm:text-[11px] text-ink-400 dark:text-ink-500">Sales / SO-2026-104</div>
          <div className="flex items-center gap-2 mt-1">
            <span className="chip bg-primary-100 text-primary-700 dark:bg-primary-500/15 dark:text-primary-300 !text-[10px]">
              Confirmed
            </span>
          </div>
        </div>
        <div className="flex flex-wrap gap-1.5 sm:gap-2">
          {['Add payment', 'Refund', 'Return'].map((label) => (
            <span
              key={label}
              className="text-[10px] sm:text-[11px] font-medium text-ink-600 dark:text-ink-300 border border-ink-100 dark:border-ink-600 rounded-full px-2.5 py-1"
            >
              {label}
            </span>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-ink-100 dark:border-ink-700 overflow-hidden mb-4 sm:mb-5">
        {rows.map((row, i) => (
          <div
            key={row.item}
            className={`flex items-center justify-between px-3.5 py-2.5 sm:px-4 sm:py-3 text-xs sm:text-sm ${
              i !== rows.length - 1 ? 'border-b border-ink-100 dark:border-ink-700' : ''
            }`}
          >
            <span className="text-ink-800 dark:text-ink-200 truncate">{row.item}</span>
            <span className="text-ink-400 dark:text-ink-500 shrink-0 mx-2">{row.qty}</span>
            <span className="font-semibold text-ink-900 dark:text-white shrink-0">{row.total}</span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
        <StatTile label="Paid" value="৳700" tone="up" />
        <StatTile label="Due" value="৳370" tone="down" />
        <StatTile label="Net profit" value="৳310" tone="up" />
      </div>
    </div>
  )
}

const PAGE_URL = 'https://hidayasoft.com/erp'
const PAGE_URL_BN = 'https://hidayasoft.com/erp?lang=bn'

export default function HidayaERPPage() {
  const { t, language } = useLanguage()
  const isBangla = language === 'bn'
  const te = t.hidayaerp
  const location = useLocation()

  useEffect(() => {
    if (location.hash) {
      const el = document.querySelector(location.hash)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }
  }, [location.hash, location.key])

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
        <meta property="og:image" content="https://hidayasoft.com/logo.png" />
        <meta property="og:image:alt" content="HidayaERP — Inventory & sales ERP by HidayaSoft" />
        <meta property="og:locale" content={isBangla ? 'bn_BD' : 'en_US'} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content="https://hidayasoft.com/logo.png" />
        <link rel="canonical" href={pageUrl} />
        <link rel="alternate" href={PAGE_URL} hrefLang="en" />
        <link rel="alternate" href={PAGE_URL_BN} hrefLang="bn" />
        <link rel="alternate" href={PAGE_URL} hrefLang="x-default" />
        <script type="application/ld+json">{JSON.stringify(HIDAYAERP_LD)}</script>
      </Helmet>

      <div className="pt-16 md:pt-[72px] min-h-screen bg-white dark:bg-ink-950 transition-colors duration-300">

        {/* ============ HERO ============ */}
        <section id="top" className="relative overflow-hidden hero-radial dot-grid">
          <div className="aurora bg-primary-400 h-72 w-72 -top-10 left-1/4" />
          <div className="aurora bg-gold-300 h-64 w-64 top-20 right-10" />

          <div className="container-custom relative py-14 sm:py-20 md:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
              <Reveal>
                <span className="eyebrow mb-5 glass px-4 py-1.5 rounded-full">{te.hero.badge}</span>
                <h1 className="heading-xl text-3xl sm:text-4xl md:text-5xl leading-[1.12] mb-5 text-wrap-pretty">
                  {te.hero.title}
                </h1>
                <p className="text-base sm:text-lg text-ink-600 dark:text-ink-300 max-w-xl mb-8 text-wrap-pretty">
                  {te.hero.subtitle}
                </p>
                <div className="flex flex-wrap gap-3 mb-3">
                  <a href={`mailto:${EMAIL}`} className="btn-primary">
                    <Mail className="h-4 w-4" />
                    {te.hero.emailUs}
                  </a>
                  <a href={`${WHATSAPP}?text=${encodeURIComponent(te.nav.whatsappPrefill)}`} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                    <WhatsAppIcon />
                    {te.hero.whatsappUs}
                  </a>
                </div>
                <p className="text-sm text-ink-600 dark:text-ink-300 mb-9">{te.hero.trialNote}</p>
                <div>
                  <div className="text-xs font-semibold text-ink-500 dark:text-ink-400 mb-2.5">
                    {te.hero.builtFor}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {te.hero.tags.map((tag) => (
                      <span
                        key={tag}
                        className="chip bg-white dark:bg-ink-800 border border-ink-100 dark:border-ink-700 text-ink-600 dark:text-ink-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>

              <Reveal delay={160}>
                <DashboardMock />
              </Reveal>
            </div>
          </div>
        </section>

        {/* ============ FEATURES ============ */}
        <section id="features" className="scroll-mt-20 section-padding">
          <div className="container-custom">
            <Reveal className="max-w-2xl mx-auto text-center mb-12 sm:mb-16">
              <span className="eyebrow justify-center mb-5">{te.features.eyebrow}</span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl leading-[1.1] text-ink-900 dark:text-white mb-4">
                {te.features.title}
              </h2>
              <p className="text-base sm:text-lg text-ink-600 dark:text-ink-300">{te.features.subtitle}</p>
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
              {te.features.items.map((feature, i) => {
                const Icon = FEATURE_ICONS[i]
                return (
                  <Reveal key={feature.title} delay={(i % 3) * 100} className="h-full">
                    <div className="card card-hover h-full p-6">
                      <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary-50 dark:bg-ink-700 mb-5">
                        <Icon className="h-5 w-5 text-primary-600 dark:text-primary-300" />
                      </div>
                      <h3 className="font-serif text-lg sm:text-xl text-ink-900 dark:text-white mb-2">
                        {feature.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-ink-600 dark:text-ink-300">
                        {feature.description}
                      </p>
                    </div>
                  </Reveal>
                )
              })}
            </div>
          </div>
        </section>

        {/* ============ ONLINE SHOP ============ */}
        <section id="storefront" className="scroll-mt-20 section-padding section-alt border-y border-ink-100 dark:border-ink-800">
          <div className="container-custom">
            <Reveal className="max-w-2xl mx-auto text-center mb-12 sm:mb-16">
              <span className="eyebrow justify-center mb-5">{te.storefront.eyebrow}</span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl leading-[1.1] text-ink-900 dark:text-white mb-4 text-balance">{te.storefront.title}</h2>
              <p className="text-base sm:text-lg text-ink-600 dark:text-ink-300">{te.storefront.subtitle}</p>
            </Reveal>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
              {te.storefront.items.map((item, i) => {
                const Icon = STOREFRONT_ICONS[i]
                return (
                  <Reveal key={item.title} delay={(i % 3) * 100} className="h-full">
                    <div className="card h-full p-6">
                      <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary-50 dark:bg-ink-700 mb-5">
                        <Icon aria-hidden="true" className="h-5 w-5 text-primary-600 dark:text-primary-300" />
                      </div>
                      <h3 className="font-serif text-lg sm:text-xl text-ink-900 dark:text-white mb-2">{item.title}</h3>
                      <p className="text-sm leading-relaxed text-ink-600 dark:text-ink-300">{item.description}</p>
                    </div>
                  </Reveal>
                )
              })}
            </div>
            <Reveal>
              <div className="mt-8 sm:mt-10 max-w-3xl mx-auto text-center space-y-3">
                <p className="text-sm sm:text-base text-ink-600 dark:text-ink-300">{te.storefront.alsoIncluded}</p>
                <p className="text-sm sm:text-base text-ink-700 dark:text-ink-200">
                  {te.storefront.planNote}{' '}
                  <a href="#pricing" className="inline-flex items-center gap-1 font-semibold text-primary-700 dark:text-primary-300 underline underline-offset-4 hover:text-primary-800 dark:hover:text-primary-200 py-2">
                    {te.storefront.pricingLink}<ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </a>
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ============ UNIT CONVERSION ============ */}
        <section id="unit-conversion" className="scroll-mt-20 section-padding">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
              <Reveal className="order-2 lg:order-1">
                <OrderFormMock />
              </Reveal>
              <Reveal delay={100} className="order-1 lg:order-2">
                <span className="eyebrow mb-5">{te.unitConversion.eyebrow}</span>
                <h2 className="font-serif text-3xl sm:text-4xl leading-[1.12] text-ink-900 dark:text-white mb-5 text-wrap-pretty">
                  {te.unitConversion.title}
                </h2>
                <p className="text-base text-ink-600 dark:text-ink-300 mb-6 leading-relaxed">
                  {te.unitConversion.description}
                </p>
                <div className="flex flex-col gap-3.5">
                  {te.unitConversion.points.map((point) => (
                    <div key={point} className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary-600 dark:text-primary-400 shrink-0 mt-0.5" />
                      <p className="text-sm sm:text-[15px] text-ink-700 dark:text-ink-300 leading-relaxed">
                        {point}
                      </p>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ============ TRANSACTION DETAIL ============ */}
        <section id="transaction-detail" className="scroll-mt-20 section-padding border-t border-ink-100 dark:border-ink-800">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
              <Reveal>
                <span className="eyebrow mb-5">{te.transactionDetail.eyebrow}</span>
                <h2 className="font-serif text-3xl sm:text-4xl leading-[1.12] text-ink-900 dark:text-white mb-5 text-wrap-pretty">
                  {te.transactionDetail.title}
                </h2>
                <p className="text-base text-ink-600 dark:text-ink-300 mb-6 leading-relaxed">
                  {te.transactionDetail.description}
                </p>
                <div className="flex flex-col gap-3.5">
                  {te.transactionDetail.points.map((point) => (
                    <div key={point} className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary-600 dark:text-primary-400 shrink-0 mt-0.5" />
                      <p className="text-sm sm:text-[15px] text-ink-700 dark:text-ink-300 leading-relaxed">
                        {point}
                      </p>
                    </div>
                  ))}
                </div>
              </Reveal>
              <Reveal delay={100}>
                <OrderDetailMock />
              </Reveal>
            </div>
          </div>
        </section>

        {/* ============ ROLES & TEAM ============ */}
        <section id="roles" className="scroll-mt-20 section-padding section-alt border-y border-ink-100 dark:border-ink-800">
          <div className="container-custom">
            <Reveal className="max-w-2xl mx-auto text-center mb-12 sm:mb-16">
              <span className="eyebrow justify-center mb-5">{te.roles.eyebrow}</span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl leading-[1.1] text-ink-900 dark:text-white mb-4 text-balance">
                {te.roles.title}
              </h2>
              <p className="text-base sm:text-lg text-ink-600 dark:text-ink-300">{te.roles.subtitle}</p>
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {te.roles.items.map((role, i) => {
                const Icon = ROLE_ICONS[i]
                return (
                  <Reveal key={role.title} delay={(i % 4) * 90} className="h-full">
                    <div className={`card h-full p-6${i === 0 ? ' border-primary-300 dark:border-primary-700' : ''}`}>
                      <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50 dark:bg-ink-700 mb-4">
                        <Icon aria-hidden="true" className="h-5 w-5 text-primary-600 dark:text-primary-300" />
                      </div>
                      <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-gold-600 dark:text-gold-400 mb-2">
                        {role.tag}
                      </div>
                      <h3 className="font-serif text-lg text-ink-900 dark:text-white mb-2">{role.title}</h3>
                      <p className="text-sm leading-relaxed text-ink-600 dark:text-ink-300">
                        {role.description}
                      </p>
                    </div>
                  </Reveal>
                )
              })}
            </div>

            <Reveal><p className="mt-8 sm:mt-10 max-w-3xl mx-auto flex items-start justify-center gap-2 text-sm sm:text-base text-ink-600 dark:text-ink-300">
              <Layers aria-hidden="true" className="h-4 w-4 sm:h-5 sm:w-5 mt-0.5 shrink-0 text-primary-600 dark:text-primary-300" />
              <span>{te.roles.note}</span></p></Reveal>
          </div>
        </section>

        {/* ============ PRICING ============ */}
        <section id="pricing" className="scroll-mt-20 section-padding">
          <div className="container-custom">
            <Reveal className="max-w-2xl mx-auto text-center mb-8 sm:mb-10">
              <span className="eyebrow justify-center mb-5">{te.pricing.eyebrow}</span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl leading-[1.1] text-ink-900 dark:text-white mb-4">
                {te.pricing.title}
              </h2>
              <p className="text-base sm:text-lg text-ink-600 dark:text-ink-300">{te.pricing.subtitle}</p>
            </Reveal>

            <Reveal>
              <div className="max-w-4xl mx-auto mb-8 sm:mb-10 flex items-start sm:items-center gap-3 rounded-2xl border border-primary-200 dark:border-primary-800 bg-primary-50 dark:bg-primary-900/30 px-4 py-3.5 sm:px-6 sm:py-4">
                <CalendarCheck aria-hidden="true" className="h-5 w-5 shrink-0 mt-0.5 sm:mt-0 text-primary-700 dark:text-primary-300" />
                <p className="text-sm sm:text-base leading-relaxed text-ink-700 dark:text-ink-200">
                  <span className="font-semibold text-ink-900 dark:text-white">{te.pricing.trialTitle}</span>{' '}
                  {te.pricing.trialText}
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-4xl mx-auto mb-6 items-stretch">
              {te.pricing.plans.map((plan, i) => {
                const highlighted = Boolean(plan.badge)
                return (
                  <Reveal key={plan.name} delay={(i % 2) * 100} className="h-full">
                    <div
                      className={`card h-full p-5 sm:p-7 flex flex-col relative overflow-visible ${
                        highlighted ? 'border-2 border-primary-500 dark:border-primary-500' : ''
                      }`}
                    >
                      {plan.badge && (
                        <span className="chip absolute -top-3 left-6 bg-primary-700 text-white !text-[10px]">
                          {plan.badge}
                        </span>
                      )}
                      <h3 className="font-display font-bold text-sm text-ink-900 dark:text-white mb-1">
                        {plan.name}
                      </h3>
                      <div className="grid grid-cols-2 gap-2 sm:gap-3 mt-3">
                        <div className="rounded-xl border border-ink-100 dark:border-ink-700 p-3 sm:p-4 flex flex-col">
                          <div className="text-xs font-semibold text-ink-500 dark:text-ink-400">{te.pricing.monthlyLabel}</div>
                          <p aria-hidden="true" className="invisible mt-1 text-sm leading-5 select-none">&nbsp;</p>
                          <div className="font-display text-2xl sm:text-3xl font-extrabold text-ink-900 dark:text-white">{plan.monthly.price}</div>
                          <div className="text-xs text-ink-500 dark:text-ink-400">{plan.monthly.period}</div>
                        </div>
                        <div className="rounded-xl border border-primary-200 dark:border-primary-700 bg-primary-50 dark:bg-primary-900/30 p-3 sm:p-4 flex flex-col">
                          <div className="text-xs font-semibold text-primary-700 dark:text-primary-300">{te.pricing.yearlyLabel}</div>
                          <p className="mt-1 text-sm leading-5 text-ink-500 dark:text-ink-400">
                            <span className="sr-only">{plan.yearly.compareSr}</span>
                            <s aria-hidden="true" className="decoration-ink-400 dark:decoration-ink-500">{plan.yearly.compare}</s>
                          </p>
                          <div className="font-display text-2xl sm:text-3xl font-extrabold text-ink-900 dark:text-white">{plan.yearly.price}</div>
                          <div className="text-xs text-ink-500 dark:text-ink-400">{plan.yearly.period}</div>
                          <span className="mt-2 self-start rounded-lg bg-primary-100 dark:bg-primary-800/60 text-primary-800 dark:text-primary-100 text-[11px] font-semibold px-2 py-0.5">{plan.yearly.save}</span>
                        </div>
                      </div>
                      <p className="mt-4 text-sm leading-relaxed text-ink-600 dark:text-ink-300 mb-5">
                        {plan.description}
                      </p>
                      <ul className="flex flex-col gap-2 flex-1">
                        {plan.features.map((feature) => (
                          <li key={feature} className="flex items-start gap-2.5 text-sm text-ink-700 dark:text-ink-300">
                            <CheckCircle2 className="h-4 w-4 text-primary-600 dark:text-primary-400 shrink-0 mt-0.5" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Reveal>
                )
              })}
            </div>

            <ul className="max-w-4xl mx-auto text-sm text-ink-500 dark:text-ink-400 space-y-1 mb-10 md:text-center">
              {te.pricing.notes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>

            <Reveal>
              <div className="max-w-4xl mx-auto rounded-2xl bg-[#f6f2ea] dark:bg-ink-900/60 p-7 sm:p-8 grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div>
                  <div className="text-sm font-bold text-ink-900 dark:text-white mb-3.5">
                    {te.pricing.includesTitle}
                  </div>
                  <div className="flex flex-col gap-2">
                    {te.pricing.includes.map((line) => (
                      <div key={line} className="flex items-start gap-2.5 text-sm text-ink-700 dark:text-ink-300">
                        <CheckCircle2 className="h-4 w-4 text-primary-600 dark:text-primary-400 shrink-0 mt-0.5" />
                        {line}
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="text-sm font-bold text-ink-900 dark:text-white mb-3.5">
                    {te.pricing.flexibleTitle}
                  </div>
                  <div className="flex flex-col gap-2">
                    {te.pricing.flexible.map((line) => (
                      <div key={line} className="flex items-start gap-2.5 text-sm text-ink-700 dark:text-ink-300">
                        <CheckCircle2 className="h-4 w-4 text-primary-600 dark:text-primary-400 shrink-0 mt-0.5" />
                        {line}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ============ CONTACT CTA ============ */}
        <section id="contact" className="scroll-mt-20 relative overflow-hidden bg-gradient-to-br from-primary-700 to-primary-900">
          <div className="container-custom relative py-16 sm:py-24 text-center">
            <Reveal className="max-w-2xl mx-auto">
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl leading-[1.1] text-white mb-5">
                {te.contact.title}
              </h2>
              <p className="text-base sm:text-lg text-primary-100 mb-9">{te.contact.subtitle}</p>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <a
                  href={`mailto:${EMAIL}`}
                  className="inline-flex items-center gap-2 rounded-full bg-white text-primary-800 font-semibold py-3.5 px-7 transition-all duration-300 hover:-translate-y-0.5 shadow-soft"
                >
                  <Mail className="h-4 w-4" />
                  {te.contact.emailCta}
                </a>
                <a
                  href={`${WHATSAPP}?text=${encodeURIComponent(te.nav.whatsappPrefill)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/15 text-white font-semibold py-3.5 px-7 border border-white/30 transition-all duration-300 hover:-translate-y-0.5"
                >
                  <WhatsAppIcon />
                  {te.contact.whatsappCta}
                </a>
              </div>
              <p className="mt-6 text-sm text-primary-100">{te.contact.trialNote}</p>
            </Reveal>
          </div>
        </section>

      </div>
    </>
  )
}
