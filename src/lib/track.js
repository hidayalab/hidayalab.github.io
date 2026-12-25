// Google Tag Manager dataLayer helpers. No personal data: never send phone numbers, emails or free text.
// Events are described in docs/analytics.md.

const SCROLL_DEPTHS = [25, 50, 75, 100]
const SECTION_VIEW_IDS = ['familiar', 'features', 'unit-conversion', 'transaction-detail', 'roles', 'storefront', 'discoverable', 'regulars', 'couriers', 'how-it-works', 'pricing', 'contact']
const SECTION_VIEW_OPTIONS = { threshold: 0, rootMargin: '0px 0px -40% 0px' } // fires once the section top is in the upper 60% of the screen, works for tall sections on phones
const ERP_PATH = '/erp'
const CAREERS_PATH = '/erp/careers' // job applications, not sales leads
const LOCATION_BY_SECTION_ID = { top: 'hero', home: 'hero', pricing: 'pricing', contact: 'contact' }
const SOCIAL_HOSTS = ['facebook.com']

export function track(event, params = {}) {
  if (typeof window === 'undefined' || !Array.isArray(window.dataLayer)) return
  window.dataLayer.push({ event, ...params })
}

function getLocationLabel(element) {
  if (element.closest('header')) return 'nav'
  if (element.closest('footer')) return 'footer'
  const section = element.closest('section[id]')
  if (!section) return 'other'
  return LOCATION_BY_SECTION_ID[section.id] || section.id
}

function getContactChannel(url) {
  if (url.protocol === 'mailto:') return 'email'
  if (url.protocol === 'tel:') return 'phone'
  if (url.hostname === 'wa.me') return 'whatsapp'
  if (SOCIAL_HOSTS.some((host) => url.hostname.endsWith(host))) return 'facebook'
  return null
}

// data-track-cta-id -> { cta_id }. Only data-track-* attributes are read.
function getDataTrackParams(element) {
  const params = {}
  Object.entries(element.dataset).forEach(([key, value]) => {
    if (!key.startsWith('track') || key === 'track') return
    const name = key.slice('track'.length).replace(/([a-z])([A-Z])/g, '$1_$2').toLowerCase().replace(/^_/, '')
    params[name] = value
  })
  return params
}

function getAnchorUrl(anchor) {
  try {
    return new URL(anchor.href, window.location.href)
  } catch {
    return null
  }
}

function trackAnchorClick(anchor, location) {
  const url = getAnchorUrl(anchor)
  if (!url) return
  const channel = getContactChannel(url)
  if (channel) {
    track('contact_click', { channel, location })
    const page = window.location.pathname
    const isErpLead = page.startsWith(ERP_PATH) && !page.startsWith(CAREERS_PATH) && (channel === 'whatsapp' || channel === 'email')
    if (isErpLead) track('demo_request', { channel, source: location })
    return
  }
  const isHttp = url.protocol === 'http:' || url.protocol === 'https:'
  if (isHttp && url.hostname !== window.location.hostname) {
    track('outbound_click', { link_domain: url.hostname, location })
  }
}

// A click on an open <details> summary closes it, so only opening counts as faq_open.
function isClosingFaq(element) {
  return element.dataset.track === 'faq_open' && element.parentElement?.open === true
}

function handleDocumentClick(event) {
  if (!(event.target instanceof Element)) return
  const clickable = event.target.closest('a, button, summary')
  if (!clickable) return

  const location = clickable.dataset.trackLocation || getLocationLabel(clickable)
  const page = window.location.pathname

  // Only tagged elements are tracked; untagged clicks never send page text.
  if (clickable.dataset.track && !isClosingFaq(clickable)) {
    track(clickable.dataset.track, { location, page, ...getDataTrackParams(clickable) })
  }

  if (clickable.tagName === 'A') trackAnchorClick(clickable, location)
}

let isClickTrackingStarted = false

export function startClickTracking() {
  if (isClickTrackingStarted || typeof document === 'undefined') return
  isClickTrackingStarted = true
  document.addEventListener('click', handleDocumentClick)
}

// /erp only: section_view, pricing_section_view and scroll_depth, each once per page view.
export function startErpPageTracking() {
  const firedEvents = new Set()
  const fireOnce = (key, event, params) => {
    if (firedEvents.has(key)) return
    firedEvents.add(key)
    track(event, params)
  }

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        const sectionId = entry.target.id
        fireOnce(`section:${sectionId}`, 'section_view', { section_id: sectionId })
        if (sectionId === 'pricing') {
          fireOnce('pricing_section_view', 'pricing_section_view', { language: document.documentElement.lang })
        }
      })
    },
    SECTION_VIEW_OPTIONS,
  )
  SECTION_VIEW_IDS.forEach((sectionId) => {
    const section = document.getElementById(sectionId)
    if (section) sectionObserver.observe(section)
  })

  const handleScroll = () => {
    const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight
    if (scrollableHeight <= 0) return
    const percentScrolled = Math.round((window.scrollY / scrollableHeight) * 100)
    SCROLL_DEPTHS.filter((depth) => percentScrolled >= depth).forEach((depth) => {
      fireOnce(`scroll:${depth}`, 'scroll_depth', { percent: depth })
    })
  }
  window.addEventListener('scroll', handleScroll, { passive: true })

  return () => {
    sectionObserver.disconnect()
    window.removeEventListener('scroll', handleScroll)
  }
}
