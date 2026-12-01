import { WHATSAPP } from '../constants/contact'

const ERP_PATH = '/erp'

function isErpPath(pathname) {
  return pathname === ERP_PATH || pathname.startsWith(`${ERP_PATH}/`)
}

function getErpHeaderConfig(t) {
  const nav = t.hidayaerp.nav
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
      { name: nav.roles, href: '#roles' },
      { name: nav.pricing, href: '#pricing' },
    ],
    cta: {
      label: nav.cta,
      href: `${WHATSAPP}?text=${encodeURIComponent(nav.whatsappPrefill)}`,
      external: true,
      icon: 'whatsapp',
    },
    backLink: { to: '/', label: nav.backToHidayaSoft },
    menuLabel: nav.menuLabel,
    breakpoint: 'lg',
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
  if (isErpPath(pathname)) return getErpHeaderConfig(t)
  return getHidayaSoftHeaderConfig(t)
}
