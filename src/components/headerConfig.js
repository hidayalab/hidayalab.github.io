import { JOB_APPLICATION_MAILTO } from '../constants/contact'

const ERP_PATH = '/erp'
const CAREERS_PATH = '/erp/careers'

function isErpPath(pathname) {
  return pathname === ERP_PATH || pathname.startsWith(`${ERP_PATH}/`)
}

function getErpHeaderConfig(pathname, t) {
  const nav = t.hidayaerp.nav
  const isCareersPage = pathname.startsWith(CAREERS_PATH)
  return {
    brand: {
      label: 'Hidaya',
      accent: 'ERP',
      home: ERP_PATH,
      anchor: '#top',
      parentLink: { to: '/', label: nav.byHidayaSoft },
    },
    links: [
      { name: nav.features, href: '#features' },
      { name: nav.storefront, href: '#storefront' },
      { name: nav.pricing, href: '#pricing' },
      { name: nav.careers, to: CAREERS_PATH, isCurrent: isCareersPage },
    ],
    // Applicants get an apply button instead of the trial CTA.
    cta: isCareersPage
      ? { label: t.hidayaerp.careers.applyCta, href: JOB_APPLICATION_MAILTO, mailto: true }
      : { label: nav.cta, href: '#pricing', external: false },
    backLink: { to: '/', label: nav.backToHidayaSoft },
    menuLabel: nav.menuLabel,
    breakpoint: 'lg',
    calm: true,
  }
}

function getHidayaSoftHeaderConfig(t) {
  return {
    brand: { label: 'Hidaya', accent: 'Soft', home: '/', anchor: '#home' },
    links: [
      { name: t.nav.home, href: '#home' },
      { name: t.nav.about, href: '#about' },
      { name: t.nav.products, href: '#products' },
      { name: t.nav.impact, href: '#impact' },
      { name: t.nav.contact, href: '#contact' },
    ],
    cta: { label: t.nav.getInTouch, href: '#contact', external: false },
    menuLabel: t.nav.menuLabel,
    breakpoint: 'lg',
  }
}

// `/` and `/hifzqalb*` intentionally share the HidayaSoft header (unchanged behaviour).
export function getHeaderConfig(pathname, t) {
  if (isErpPath(pathname)) return getErpHeaderConfig(pathname, t)
  return getHidayaSoftHeaderConfig(t)
}
