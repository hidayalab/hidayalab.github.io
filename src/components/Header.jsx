import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import ThemeToggle from './ThemeToggle'
import LanguageToggle from './LanguageToggle'
import BrandMark from './BrandMark'
import WhatsAppIcon from './WhatsAppIcon'
import { getHeaderConfig } from './headerConfig'
import { useLanguage } from '../contexts/LanguageContext'

// Full static class strings per breakpoint so Tailwind does not purge them.
const BREAKPOINT_CLASSES = {
  md: {
    desktopNav: 'hidden md:flex md:items-center md:gap-1',
    mobileControls: 'md:hidden flex items-center gap-2',
    mobileMenu: 'md:hidden animate-fade-in',
  },
  lg: {
    desktopNav: 'hidden lg:flex lg:items-center lg:gap-1',
    mobileControls: 'lg:hidden flex items-center gap-2',
    mobileMenu: 'lg:hidden animate-fade-in',
  },
}

const DESKTOP_LINK_CLASS =
  'relative whitespace-nowrap px-4 py-2 text-sm font-medium text-ink-600 dark:text-ink-300 hover:text-primary-700 dark:hover:text-primary-300 transition-colors duration-200'
const MOBILE_LINK_CLASS =
  'block px-4 py-3 rounded-xl text-base font-medium text-ink-700 dark:text-ink-200 hover:bg-primary-50 dark:hover:bg-ink-800 hover:text-primary-700 dark:hover:text-primary-300 transition-colors duration-200'
const DESKTOP_CTA_CLASS = 'btn-primary ml-2 !py-2 !px-5 text-sm whitespace-nowrap'
const MOBILE_CTA_CLASS = 'btn-primary w-full mt-2'
const MOBILE_CTA_TOP_CLASS = 'btn-primary w-full mb-2'
// Calm design (/erp): mint bar that scrolls away, nav wraps instead of a hamburger menu.
const CALM_STYLES = {
  header: 'bg-calm-mint text-calm-ink',
  inner: 'mx-auto flex max-w-[1160px] flex-wrap items-center justify-between gap-4 px-6 py-3.5',
  brandRow: 'flex w-full items-center justify-between lg:w-auto',
  toggleMobile: 'lg:hidden',
  toggleDesktop: 'hidden lg:inline-flex',
  brandLink: 'flex items-center gap-2.5',
  brandText: 'font-calm text-[21px] font-extrabold tracking-[-0.01em] text-calm-ink',
  brandMark: 'h-[34px] w-[34px] rounded-[10px] bg-calm-surface p-[3px] object-contain',
  nav: 'flex flex-wrap items-center gap-[22px] font-calm-body text-[15px] font-medium',
  link: 'whitespace-nowrap text-calm-muted hover:text-calm-accent transition-colors duration-200',
  linkCurrent: 'whitespace-nowrap font-bold text-calm-accent',
  cta: 'inline-flex min-h-11 items-center whitespace-nowrap rounded-xl bg-calm-green px-[18px] font-bold text-calm-on-green',
}
const BRAND_TEXT_CLASS = 'text-lg sm:text-xl font-display font-extrabold tracking-tight text-ink-900 dark:text-white'
const BRAND_MARK_CLASS = 'h-9 w-9 transition-transform duration-300 group-hover:rotate-[18deg]'

function normalizePath(pathname) {
  if (pathname.length > 1 && pathname.endsWith('/')) return pathname.slice(0, -1)
  return pathname
}

// Section link: plain anchor when already on the target page, router link otherwise.
function SectionLink({ href, home, isAtHome, className, onClick, trackCtaId, children }) {
  const trackProps = trackCtaId ? { 'data-track': 'cta_click', 'data-track-cta-id': trackCtaId } : {}
  if (isAtHome) {
    return (
      <a href={href} className={className} onClick={onClick} {...trackProps}>
        {children}
      </a>
    )
  }
  return (
    <Link to={`${home}${href}`} className={className} onClick={onClick} {...trackProps}>
      {children}
    </Link>
  )
}

function CtaLink({ cta, home, isAtHome, className, onClick }) {
  if (cta.mailto) {
    return (
      <a href={cta.href} className={className} onClick={onClick} data-track="cta_click" data-track-cta-id="nav_apply">
        {cta.label}
      </a>
    )
  }
  if (cta.external) {
    return (
      <a href={cta.href} target="_blank" rel="noopener noreferrer" className={className} onClick={onClick} data-track="cta_click" data-track-cta-id="nav_cta">
        {cta.icon === 'whatsapp' && <WhatsAppIcon />}
        {cta.label}
      </a>
    )
  }
  return (
    <SectionLink href={cta.href} home={home} isAtHome={isAtHome} className={className} onClick={onClick} trackCtaId="nav_cta">
      {cta.label}
    </SectionLink>
  )
}

function CalmHeader({ config, isAtHome }) {
  const { brand, links, cta } = config
  return (
    <header className={CALM_STYLES.header}>
      <div className={CALM_STYLES.inner}>
        <div className={CALM_STYLES.brandRow}>
          <SectionLink href={brand.anchor} home={brand.home} isAtHome={isAtHome} className={CALM_STYLES.brandLink}>
            <img src={`${import.meta.env.BASE_URL}erp-logo-mark.png`} width="34" height="34" className={CALM_STYLES.brandMark} alt="" />
            <span className={CALM_STYLES.brandText}>
              {brand.label}
              {brand.accent}
            </span>
          </SectionLink>
          <span className={CALM_STYLES.toggleMobile}>
            <ThemeToggle calm />
          </span>
        </div>
        <nav aria-label="Main" className={CALM_STYLES.nav}>
          {links.map((item) =>
            item.to ? (
              <Link key={item.to} to={item.to} aria-current={item.isCurrent ? 'page' : undefined} className={item.isCurrent ? CALM_STYLES.linkCurrent : CALM_STYLES.link}>
                {item.name}
              </Link>
            ) : (
              <SectionLink key={item.href} href={item.href} home={brand.home} isAtHome={isAtHome} className={CALM_STYLES.link}>
                {item.name}
              </SectionLink>
            ),
          )}
          <LanguageToggle calm />
          <span className={CALM_STYLES.toggleDesktop}>
            <ThemeToggle calm />
          </span>
          <CtaLink cta={cta} home={brand.home} isAtHome={isAtHome} className={CALM_STYLES.cta} />
        </nav>
      </div>
    </header>
  )
}

export default function Header() {
  const { t } = useLanguage()
  const location = useLocation()
  const config = getHeaderConfig(location.pathname, t)
  const isAtHome = normalizePath(location.pathname) === config.brand.home
  if (config.calm) return <CalmHeader config={config} isAtHome={isAtHome} />
  return <DefaultHeader config={config} location={location} isAtHome={isAtHome} />
}

function DefaultHeader({ config, location, isAtHome }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  const { brand, links, cta, backLink, menuLabel } = config
  const breakpointClasses = BREAKPOINT_CLASSES[config.breakpoint]
  const isCtaFirstInMenu = Boolean(backLink)
  const closeMenu = () => setIsMenuOpen(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setIsMenuOpen(false)
  }, [location.pathname, location.hash, location.key])

  useEffect(() => {
    if (!isMenuOpen) return undefined
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setIsMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isMenuOpen])

  const brandContent = (
    <>
      <BrandMark className={BRAND_MARK_CLASS} />
      <span className={BRAND_TEXT_CLASS}>
        {brand.label}
        <span className="text-gradient">{brand.accent}</span>
      </span>
    </>
  )

  return (
    <header
      className={`fixed w-full top-0 z-50 transition-shadow duration-300 header-blur ${scrolled ? 'shadow-soft' : ''}`}
    >
      <nav className="container-custom !px-4 sm:!px-6 lg:!px-8">
        <div className="flex items-center justify-between h-16 md:h-18">
          <div className="flex items-center gap-3 min-w-0">
            <SectionLink
              href={brand.anchor}
              home={brand.home}
              isAtHome={isAtHome}
              className="flex items-center gap-2.5 group shrink-0"
            >
              {brandContent}
            </SectionLink>
            {brand.parentLink && (
              <Link
                to={brand.parentLink.to}
                className="hidden sm:inline lg:hidden xl:inline whitespace-nowrap text-xs text-ink-500 dark:text-ink-400 hover:text-primary-700 dark:hover:text-primary-300 transition-colors duration-200"
              >
                {brand.parentLink.label}
              </Link>
            )}
          </div>

          <div className={breakpointClasses.desktopNav}>
            {links.map((item) => (
              <SectionLink
                key={item.href}
                href={item.href}
                home={brand.home}
                isAtHome={isAtHome}
                className={DESKTOP_LINK_CLASS}
              >
                {item.name}
              </SectionLink>
            ))}
            <div className="mx-2 h-6 w-px bg-ink-100 dark:bg-ink-700" />
            <LanguageToggle />
            <ThemeToggle />
            <CtaLink cta={cta} home={brand.home} isAtHome={isAtHome} className={DESKTOP_CTA_CLASS} />
          </div>

          <div className={breakpointClasses.mobileControls}>
            <LanguageToggle />
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center h-11 w-11 rounded-xl text-ink-700 dark:text-ink-200 hover:bg-primary-50 dark:hover:bg-ink-800 transition-colors duration-200"
              aria-label={menuLabel}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div id="mobile-menu" className={breakpointClasses.mobileMenu}>
            <div className="px-2 pt-2 pb-4 space-y-1 border-t border-ink-100 dark:border-ink-800">
              {isCtaFirstInMenu && (
                <CtaLink
                  cta={cta}
                  home={brand.home}
                  isAtHome={isAtHome}
                  className={MOBILE_CTA_TOP_CLASS}
                  onClick={closeMenu}
                />
              )}
              {links.map((item) => (
                <SectionLink
                  key={item.href}
                  href={item.href}
                  home={brand.home}
                  isAtHome={isAtHome}
                  className={MOBILE_LINK_CLASS}
                  onClick={closeMenu}
                >
                  {item.name}
                </SectionLink>
              ))}
              {!isCtaFirstInMenu && (
                <CtaLink
                  cta={cta}
                  home={brand.home}
                  isAtHome={isAtHome}
                  className={MOBILE_CTA_CLASS}
                  onClick={closeMenu}
                />
              )}
              {backLink && (
                <Link to={backLink.to} className={MOBILE_LINK_CLASS} onClick={closeMenu}>
                  {backLink.label}
                </Link>
              )}
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
