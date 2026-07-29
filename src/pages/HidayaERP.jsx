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
  Building2,
  Eye,
  Users,
  Layers,
} from 'lucide-react'
import Reveal from '../components/Reveal'
import { useLanguage } from '../contexts/LanguageContext'

const EMAIL = 'hidayasoft@gmail.com'
const WHATSAPP = 'https://wa.me/601114243024'

const HIDAYAERP_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': 'https://hidayasoft.com/hidaya-erp#webpage',
      url: 'https://hidayasoft.com/hidaya-erp',
      name: 'HidayaERP — Inventory, Sales & Purchases for Online Sellers',
      isPartOf: { '@id': 'https://hidayasoft.com/#website' },
      description: 'HidayaERP is an inventory, sales and purchases ERP built for sellers who buy in one unit and sell in another — bottles to millilitres, cartons to pieces.',
      inLanguage: ['en-US', 'bn-BD'],
    },
    {
      '@type': 'SoftwareApplication',
      '@id': 'https://hidayasoft.com/hidaya-erp#app',
      name: 'HidayaERP',
      applicationCategory: 'BusinessApplication',
      applicationSubCategory: 'Inventory & Sales Management',
      operatingSystem: 'Web',
      offers: { '@type': 'Offer', price: '8000', priceCurrency: 'BDT' },
      description: 'Inventory management, sales, purchases, supplier ledgers, team roles and unit-conversion support for online sellers and small businesses.',
      url: 'https://hidayasoft.com/hidaya-erp',
      featureList: [
        'Real-time inventory management',
        'Sales, refunds and returns',
        'Purchases and supplier ledgers',
        'Buy-in-bulk, sell-by-piece unit conversion',
        'Team roles and permissions',
        'Reports and insights',
      ],
      author: { '@id': 'https://hidayasoft.com/#organization' },
      publisher: { '@id': 'https://hidayasoft.com/#organization' },
      inLanguage: ['en', 'bn'],
      keywords: 'ERP software, inventory management, small business ERP, unit conversion, perfume decant business, wholesale retail software, Bangladesh ERP',
    },
  ],
}

const FEATURE_ICONS = [Package, ShoppingCart, Truck, ArrowLeftRight, ShieldCheck, BarChart3]
const ROLE_ICONS = [Building2, Eye, Users, Layers]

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
    { name: 'Rose Attar 12ml', pct: 92 },
    { name: 'Oud Bottle 750ml', pct: 74 },
    { name: 'Musk Vial 6ml', pct: 58 },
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
          Box 01
        </span>
      </div>

      <div className="rounded-xl bg-[#f6f2ea] dark:bg-ink-700/40 px-3.5 py-2.5 sm:px-4 sm:py-3 mb-3">
        <div className="text-[10px] sm:text-[11px] text-ink-500 dark:text-ink-400 mb-1">Item</div>
        <div className="text-xs sm:text-sm font-semibold text-ink-900 dark:text-white">Oud Attar — 100ml Bottle</div>
      </div>

      <div className="grid grid-cols-2 gap-2.5 sm:gap-3 mb-3">
        <div className="rounded-xl border border-ink-100 dark:border-ink-700 px-3 py-2 sm:px-3.5 sm:py-2.5">
          <div className="text-[10px] sm:text-[11px] text-ink-500 dark:text-ink-400 mb-1">Purchase unit</div>
          <div className="text-xs sm:text-sm font-semibold text-ink-900 dark:text-white">1 Bottle</div>
        </div>
        <div className="rounded-xl border-2 border-primary-500 px-3 py-2 sm:px-3.5 sm:py-2.5 bg-primary-50/60 dark:bg-primary-500/10">
          <div className="text-[10px] sm:text-[11px] text-primary-700 dark:text-primary-300 mb-1">Sale unit</div>
          <div className="text-xs sm:text-sm font-semibold text-ink-900 dark:text-white">15 ML</div>
        </div>
      </div>

      <div className="flex items-center gap-2 mb-3.5 sm:mb-4 text-[10px] sm:text-[11px] text-ink-500 dark:text-ink-400">
        <ArrowLeftRight className="h-3.5 w-3.5 text-primary-600 dark:text-primary-400 shrink-0" />
        Converted automatically — stock deducted 15ml from a 100ml bottle
      </div>

      <div className="flex items-center justify-between pt-3 sm:pt-3.5 border-t border-ink-100 dark:border-ink-700">
        <span className="text-[11px] sm:text-xs text-ink-500 dark:text-ink-400">Line total</span>
        <span className="text-sm sm:text-base font-display font-bold text-ink-900 dark:text-white">৳750.00</span>
      </div>
    </div>
  )
}

/** Transaction-detail section mockup — sales order page */
function OrderDetailMock() {
  const rows = [
    { item: 'Oud Attar 100ml', qty: '15 ML', total: '৳750' },
    { item: 'Rose Vial 6ml', qty: '2 pcs', total: '৳320' },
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

export default function HidayaERPPage() {
  const { t, language } = useLanguage()
  const isBangla = language === 'bn'
  const te = t.hidayaerp

  const title = isBangla
    ? 'হিদায়াERP — অনলাইন বিক্রেতা ও ছোট ব্যবসার জন্য ইনভেন্টরি ও সেলস সিস্টেম | HidayaSoft'
    : 'HidayaERP — Inventory, Sales & Purchases for Online Sellers | HidayaSoft'
  const description = isBangla
    ? 'হিদায়াERP একটি ইনভেন্টরি, বিক্রয় ও ক্রয় ব্যবস্থাপনা সিস্টেম, যারা বোতল কিনে মিলিলিটার বিক্রি করেন বা কার্টন কিনে পিস বিক্রি করেন তাদের জন্য তৈরি।'
    : 'HidayaERP is an inventory, sales and purchases ERP for sellers who buy in one unit and sell in another — bottles to millilitres, cartons to pieces. Team roles, supplier ledgers and reports included.'

  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="keywords" content="HidayaERP, ERP software Bangladesh, inventory management software, small business ERP, unit conversion inventory, perfume decant business software, wholesale retail ERP, HidayaSoft" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://hidayasoft.com/hidaya-erp" />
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
        <link rel="canonical" href="https://hidayasoft.com/hidaya-erp" />
        <link rel="alternate" href="https://hidayasoft.com/hidaya-erp" hrefLang="en" />
        <link rel="alternate" href="https://hidayasoft.com/hidaya-erp?lang=bn" hrefLang="bn" />
        <link rel="alternate" href="https://hidayasoft.com/hidaya-erp" hrefLang="x-default" />
        <script type="application/ld+json">{JSON.stringify(HIDAYAERP_LD)}</script>
      </Helmet>

      <div className="pt-16 md:pt-[72px] min-h-screen bg-white dark:bg-ink-950 transition-colors duration-300">

        {/* ============ HERO ============ */}
        <section className="relative overflow-hidden hero-radial dot-grid">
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
                <div className="flex flex-wrap gap-3 mb-9">
                  <a href={`mailto:${EMAIL}`} className="btn-primary">
                    <Mail className="h-4 w-4" />
                    {te.hero.emailUs}
                  </a>
                  <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.72 14.14c-.24.68-1.42 1.3-1.96 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.17-4.93-4.36-.14-.19-1.18-1.57-1.18-3 0-1.42.75-2.12 1.02-2.41.27-.29.58-.36.78-.36.19 0 .39 0 .56.01.18.01.42-.07.65.5.24.58.82 2 .89 2.15.07.15.12.32.02.51-.09.19-.14.31-.28.48-.14.17-.29.37-.42.5-.14.14-.28.29-.12.57.16.28.7 1.16 1.51 1.88 1.04.93 1.91 1.22 2.19 1.36.28.14.44.12.6-.07.16-.19.68-.79.86-1.06.18-.27.36-.22.6-.13.24.09 1.53.72 1.79.85.26.13.43.19.5.3.07.11.07.63-.17 1.31z" />
                    </svg>
                    {te.hero.whatsappUs}
                  </a>
                </div>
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

        {/* ============ UNIT CONVERSION ============ */}
        <section id="unit-conversion" className="scroll-mt-20 section-padding section-alt">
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
        <section className="section-padding">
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
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl leading-[1.1] text-ink-900 dark:text-white mb-4">
                {te.roles.title}
              </h2>
              <p className="text-base sm:text-lg text-ink-600 dark:text-ink-300">{te.roles.subtitle}</p>
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {te.roles.items.map((role, i) => {
                const Icon = ROLE_ICONS[i]
                return (
                  <Reveal key={role.title} delay={(i % 4) * 90} className="h-full">
                    <div className="card h-full p-6">
                      <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50 dark:bg-ink-700 mb-4">
                        <Icon className="h-5 w-5 text-primary-600 dark:text-primary-300" />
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
          </div>
        </section>

        {/* ============ PRICING ============ */}
        <section id="pricing" className="scroll-mt-20 section-padding">
          <div className="container-custom">
            <Reveal className="max-w-2xl mx-auto text-center mb-12 sm:mb-16">
              <span className="eyebrow justify-center mb-5">{te.pricing.eyebrow}</span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl leading-[1.1] text-ink-900 dark:text-white mb-4">
                {te.pricing.title}
              </h2>
              <p className="text-base sm:text-lg text-ink-600 dark:text-ink-300">{te.pricing.subtitle}</p>
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-5">
              {te.pricing.tiers.map((tier, i) => (
                <Reveal key={tier.name} delay={(i % 3) * 100} className="h-full">
                  <div className="card h-full p-7">
                    <h3 className="font-display font-bold text-sm text-ink-900 dark:text-white mb-1">
                      {tier.name}
                    </h3>
                    <div className="font-display text-3xl font-extrabold text-ink-900 dark:text-white mt-3">
                      {tier.price}
                    </div>
                    <div className="text-xs text-ink-400 dark:text-ink-500 mb-4">{tier.period}</div>
                    <p className="text-sm leading-relaxed text-ink-600 dark:text-ink-300">
                      {tier.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-10">
              {te.pricing.bundles.map((bundle, i) => (
                <Reveal key={bundle.name} delay={(i % 2) * 100} className="h-full">
                  <div className="card h-full p-7 border-2 border-primary-500 dark:border-primary-500 relative overflow-visible">
                    <span className="chip absolute -top-3 left-6 bg-primary-700 text-white !text-[10px]">
                      {bundle.badge}
                    </span>
                    <h3 className="font-display font-bold text-sm text-ink-900 dark:text-white mt-2 mb-1">
                      {bundle.name}
                    </h3>
                    <div className="font-display text-3xl font-extrabold text-ink-900 dark:text-white mt-3">
                      {bundle.price}
                    </div>
                    <div className="text-xs text-ink-400 dark:text-ink-500 mb-4">{bundle.period}</div>
                    <p className="text-sm leading-relaxed text-ink-600 dark:text-ink-300">
                      {bundle.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal>
              <div className="rounded-2xl bg-[#f6f2ea] dark:bg-ink-900/60 p-7 sm:p-8 grid grid-cols-1 sm:grid-cols-2 gap-8">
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
                    {te.pricing.renewalTitle}
                  </div>
                  <p className="text-sm leading-relaxed text-ink-700 dark:text-ink-300">
                    {te.pricing.renewalText}
                  </p>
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
                  href={WHATSAPP}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/15 text-white font-semibold py-3.5 px-7 border border-white/30 transition-all duration-300 hover:-translate-y-0.5"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.72 14.14c-.24.68-1.42 1.3-1.96 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.17-4.93-4.36-.14-.19-1.18-1.57-1.18-3 0-1.42.75-2.12 1.02-2.41.27-.29.58-.36.78-.36.19 0 .39 0 .56.01.18.01.42-.07.65.5.24.58.82 2 .89 2.15.07.15.12.32.02.51-.09.19-.14.31-.28.48-.14.17-.29.37-.42.5-.14.14-.28.29-.12.57.16.28.7 1.16 1.51 1.88 1.04.93 1.91 1.22 2.19 1.36.28.14.44.12.6-.07.16-.19.68-.79.86-1.06.18-.27.36-.22.6-.13.24.09 1.53.72 1.79.85.26.13.43.19.5.3.07.11.07.63-.17 1.31z" />
                  </svg>
                  {te.contact.whatsappCta}
                </a>
              </div>
            </Reveal>
          </div>
        </section>

      </div>
    </>
  )
}
