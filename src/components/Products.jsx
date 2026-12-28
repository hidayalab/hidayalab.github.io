import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Reveal from './Reveal'
import { LaptopFrame, NightBackdrop, StudioBackdrop, TabletFrame } from './DeviceFrames'
import { useLanguage } from '../contexts/LanguageContext'
import erpScreen from '../assets/products/studio-noor.webp'
import amanaScreen from '../assets/products/amana-fund.webp'
import amanaBackdrop from '../assets/products/amana-backdrop.webp'
import hifzScreen from '../assets/products/hifzqalb.webp'

const STATUS_STYLES = {
  Live: 'bg-primary-700 text-primary-50',
  Building: 'bg-primary-100 text-primary-800 dark:bg-primary-500/15 dark:text-primary-300',
  'In progress': 'bg-gold-100 text-gold-800 dark:bg-gold-500/15 dark:text-gold-300',
}

const PHOTO_BACKDROP = <img src={amanaBackdrop} alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover dark:brightness-50" />

// Same order as translations.*.products.items (ERP first). A product without a screen is shown as a plain row.
const META = [
  { id: 'erp', status: 'Live', slug: 'erp', Frame: LaptopFrame, screen: { src: erpScreen, width: 1059, height: 662 }, backdrop: <StudioBackdrop /> },
  { id: 'amana_fund', status: 'Live', href: 'https://www.amanafund.org/', external: true, Frame: LaptopFrame, screen: { src: amanaScreen, width: 1200, height: 750 }, backdrop: PHOTO_BACKDROP },
  { id: 'hifzqalb', status: 'Live', slug: 'hifzqalb', Frame: TabletFrame, screen: { src: hifzScreen, width: 1245, height: 983 }, backdrop: <NightBackdrop /> },
  { id: 'school_management', status: 'Building' },
]

const CARD_CLASS = 'overflow-hidden rounded-[28px] bg-[#ece7d9] dark:bg-ink-900'
const TITLE_CLASS = 'font-serif text-primary-900 dark:text-white'
const TAGLINE_CLASS = 'mt-1.5 font-semibold text-gold-800 dark:text-gold-400'
const TEXT_CLASS = 'text-base leading-relaxed text-ink-700 dark:text-ink-300'
const TEXT_LINK_CLASS = 'group mt-3 inline-flex min-h-11 items-center gap-2 font-semibold text-primary-800 underline underline-offset-4 dark:text-primary-300'
const BUTTON_CLASS = 'group mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-primary-800 px-6 font-semibold text-white transition-colors duration-200 hover:bg-primary-700'

function StatusChip({ status, label }) {
  return <span className={`chip !text-[13px] ${STATUS_STYLES[status]}`}>{label}</span>
}

function ProductLink({ product, label, className }) {
  const trackProps = {
    'data-track': 'product_card_click',
    'data-track-slug': product.id,
    'data-track-link-type': product.external ? 'external' : 'internal',
  }
  const content = (
    <>
      {label}
      <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
    </>
  )
  if (product.slug) {
    return (
      <Link to={`/${product.slug}`} aria-label={`${label}: ${product.title}`} className={className} {...trackProps}>
        {content}
      </Link>
    )
  }
  return (
    <a
      href={product.href || '#contact'}
      aria-label={`${label}: ${product.title}`}
      className={className}
      {...trackProps}
      {...(product.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {content}
    </a>
  )
}

function ProductScreen({ product, className, frameClassName }) {
  const { Frame, screen, backdrop, screenAlt } = product
  return (
    <div className={`relative flex items-center justify-center overflow-hidden ${className}`}>
      {backdrop}
      <div className={`relative ${frameClassName}`}>
        <Frame {...screen} alt={screenAlt} />
      </div>
    </div>
  )
}

export default function Products() {
  const { t } = useLanguage()
  const products = t.products.items.map((item, i) => ({ ...item, ...META[i] }))
  const [featured, ...others] = products.filter((product) => product.screen)
  const upcoming = products.filter((product) => !product.screen)

  return (
    <section id="products" className="section-padding bg-[#f6f2ea] dark:bg-ink-950">
      <div className="container-custom">
        <Reveal className="max-w-3xl mb-12 md:mb-14">
          <span className="eyebrow mb-5 !text-gold-800 dark:!text-gold-400">{t.products.eyebrow}</span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-[3.4rem] leading-[1.1] text-primary-900 dark:text-white [text-wrap:balance]">
            {t.products.title}
          </h2>
        </Reveal>

        <div className="flex flex-col gap-6 lg:gap-7">
          <Reveal>
            <article className={`${CARD_CLASS} lg:grid lg:grid-cols-[1.75fr_1fr]`}>
              <ProductScreen product={featured} className="px-3 py-8 sm:px-10 sm:py-14" frameClassName="w-full max-w-[660px]" />
              <div className="flex flex-col items-start justify-center p-7 sm:p-10 lg:p-12">
                <StatusChip status={featured.status} label={t.products.status[featured.status]} />
                <h3 className={`${TITLE_CLASS} mt-5 text-4xl`}>{featured.title}</h3>
                <p className={TAGLINE_CLASS}>{featured.tagline}</p>
                <p className={`${TEXT_CLASS} mt-4`}>{featured.description}</p>
                <ProductLink product={featured} label={t.products.learnMore} className={BUTTON_CLASS} />
              </div>
            </article>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-7">
            {others.map((product, index) => (
              <Reveal key={product.id} delay={index * 100} className="h-full">
                <article className={`${CARD_CLASS} flex h-full flex-col`}>
                  <ProductScreen product={product} className="aspect-[594/430]" frameClassName={product.Frame === TabletFrame ? 'w-[68%]' : 'w-[84%]'} />
                  <div className="flex flex-1 flex-col items-start p-7 lg:p-9">
                    <StatusChip status={product.status} label={t.products.status[product.status]} />
                    <h3 className={`${TITLE_CLASS} mt-4 text-3xl`}>{product.title}</h3>
                    <p className={TAGLINE_CLASS}>{product.tagline}</p>
                    <p className={`${TEXT_CLASS} mt-3`}>{product.description}</p>
                    <ProductLink product={product} label={t.products.learnMore} className={TEXT_LINK_CLASS} />
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {upcoming.map((product) => (
            <Reveal key={product.id}>
              <article className="flex flex-col items-start justify-between gap-x-10 gap-y-2 rounded-[28px] border-[1.5px] border-[#d8d0bc] p-7 dark:border-ink-700 md:flex-row md:items-center lg:px-9">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className={`${TITLE_CLASS} text-2xl`}>{product.title}</h3>
                    <StatusChip status={product.status} label={t.products.status[product.status]} />
                  </div>
                  <p className={`${TEXT_CLASS} mt-2`}>{product.description}</p>
                </div>
                <ProductLink product={product} label={t.products.talkToUs} className={`${TEXT_LINK_CLASS} shrink-0 md:!mt-0`} />
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
