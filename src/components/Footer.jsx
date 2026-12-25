import { Link, useLocation } from 'react-router-dom'
import BrandMark from './BrandMark'
import FacebookIcon from './FacebookIcon'
import { FACEBOOK } from '../constants/contact'
import { useLanguage } from '../contexts/LanguageContext'

export default function Footer() {
  const currentYear = new Date().getFullYear()
  const { t } = useLanguage()
  const location = useLocation()
  const showHifzqalbPrivacyLink = location.pathname.startsWith('/hifzqalb')

  const footerLinkClassName = 'inline-block py-2.5 md:py-0 text-ink-200 hover:text-primary-300 transition-colors duration-200'

  const renderFooterLink = (item) => {
    const label = t.footer.items[item.name] || item.name
    if (item.href.startsWith('/')) {
      return (
        <Link to={item.href} className={footerLinkClassName}>
          {label}
        </Link>
      )
    }
    const isExternal = item.href.startsWith('http')
    return (
      <a
        href={item.href}
        target={isExternal ? '_blank' : undefined}
        rel={isExternal ? 'noopener noreferrer' : undefined}
        className={footerLinkClassName}
      >
        {label}
      </a>
    )
  }

  const columns = [
    {
      title: t.footer.productsTitle,
      items: [
        { name: 'Amana Fund', href: 'https://www.amanafund.org/' },
        { name: 'HifzQalb', href: 'https://hifzqalb.hidayasoft.com/' },
        { name: 'HidayaERP', href: '/erp' },
        { name: 'School Management', href: '/#products' },
      ],
    },
    {
      title: t.footer.connectTitle,
      items: [
        { name: 'Careers', href: '/erp/careers' },
        { name: 'About', href: '/#about' },
        { name: 'Contact', href: '/#contact' },
      ],
    },
  ]

  return (
    <footer className="footer-dark">
      <div className="container-custom py-16 md:py-20">
        <div className="grid grid-cols-[3fr_2fr] md:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10 md:gap-x-10 lg:gap-8">
          <div className="col-span-2 md:col-span-1 lg:col-span-2 max-w-md">
            <Link to="/#home" className="flex items-center gap-2.5 mb-5">
              <BrandMark className="h-9 w-9" />
              <span className="text-2xl font-display font-extrabold text-white">
                HidayaSoft
              </span>
            </Link>
            <p className="text-ink-200 text-lg mb-4">{t.footer.tagline}</p>
            <p className="text-ink-400 leading-relaxed">{t.footer.note}</p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={FACEBOOK}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t.footer.facebookLabel}
                title="Facebook"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink-800 text-ink-200 hover:text-primary-300 hover:border-primary-300/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-300 focus-visible:ring-offset-2 focus-visible:ring-offset-ink-950 transition-colors duration-200"
              >
                <FacebookIcon size={18} />
              </a>
            </div>
          </div>

          {columns.map((section) => (
            <div key={section.title}>
              <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-400 mb-5">
                {section.title}
              </h4>
              <ul className="-my-2.5 md:my-0 md:space-y-3.5">
                {section.items.map((item) => (
                  <li key={item.name}>
                    {renderFooterLink(item)}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-ink-800 pt-7 mt-14">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-ink-400 text-sm">
              © {currentYear} {t.footer.copyright}
            </p>
            <div className="flex items-center gap-6">
              <Link
                to="/privacy"
                className="inline-block py-2 text-ink-400 hover:text-primary-300 text-sm transition-colors"
              >
                {t.footer.privacyLink}
              </Link>
              {showHifzqalbPrivacyLink && (
                <Link
                  to="/hifzqalb/privacy"
                  className="inline-block py-2 text-ink-400 hover:text-primary-300 text-sm transition-colors"
                >
                  {t.footer.hifzqalbPrivacyLink}
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}