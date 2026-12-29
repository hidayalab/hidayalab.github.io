import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { APP_URL } from './hifzqalbSeo'
import logo from '../../assets/hifzqalb/logo.svg'
import listenEn from '../../assets/hifzqalb/listen-en.webp'
import listenBn from '../../assets/hifzqalb/listen-bn.webp'
import lessonEn from '../../assets/hifzqalb/lesson-en.webp'
import lessonBn from '../../assets/hifzqalb/lesson-bn.webp'
import strengthEn from '../../assets/hifzqalb/strength-en.webp'
import strengthBn from '../../assets/hifzqalb/strength-bn.webp'
import readEn from '../../assets/hifzqalb/read-en.webp'
import readBn from '../../assets/hifzqalb/read-bn.webp'
import pointsEn from '../../assets/hifzqalb/points-en.webp'
import pointsBn from '../../assets/hifzqalb/points-bn.webp'
import rankingEn from '../../assets/hifzqalb/ranking-en.webp'
import rankingBn from '../../assets/hifzqalb/ranking-bn.webp'
import computerEn from '../../assets/hifzqalb/computer-en.webp'
import computerBn from '../../assets/hifzqalb/computer-bn.webp'

const SCREENS = {
  en: { listen: listenEn, lesson: lessonEn, strength: strengthEn, read: readEn, points: pointsEn, ranking: rankingEn, computer: computerEn },
  bn: { listen: listenBn, lesson: lessonBn, strength: strengthBn, read: readBn, points: pointsBn, ranking: rankingBn, computer: computerBn },
}
const STEP_SCREENS = ['listen', 'lesson', 'strength']
const DIGITS = { en: ['1', '2', '3'], bn: ['১', '২', '৩'] }

const WRAP = 'mx-auto w-full max-w-[1200px] px-[max(20px,4vw)]'
const PAD = 'py-[clamp(64px,8vw,112px)]'
const FOCUS = 'focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-hifz-blue'
const FOCUS_ON_DARK = 'focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-white'
const H2 = 'm-0 text-balance font-hifz text-[clamp(32px,4vw,50px)] font-extrabold leading-[1.12] tracking-[-0.025em] group-data-[lang=bn]/hq:leading-[1.3] group-data-[lang=bn]/hq:tracking-normal'
const TEXT = 'm-0 text-pretty text-xl leading-[1.6]'
const TEXT_LARGE = 'm-0 text-pretty text-[22px] leading-[1.6]'
const TEXT_LINK = `inline-flex min-h-12 items-center font-semibold underline underline-offset-4 hover:opacity-80 ${FOCUS}`

function AppButton({ label, ctaId, className = '', onClick }) {
  return (
    <a
      href={APP_URL}
      onClick={onClick}
      data-track="cta_click"
      data-track-cta-id={ctaId}
      className={`inline-flex min-h-[60px] items-center justify-center rounded-[18px] bg-hifz-ink px-[30px] py-3 text-center text-xl font-semibold text-white transition-opacity hover:opacity-85 ${FOCUS} ${className}`}
    >
      {label}
    </a>
  )
}

function LanguageLink({ language, onToggleLanguage }) {
  const next = language === 'en' ? 'bn' : 'en'
  const handleClick = (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return
    event.preventDefault()
    onToggleLanguage()
  }
  return (
    <a
      href={next === 'bn' ? '/hifzqalb?lang=bn' : '/hifzqalb?lang=en'}
      hrefLang={next}
      lang={next}
      onClick={handleClick}
      data-track="language_switch"
      data-track-from={language}
      data-track-to={next}
      className={`${TEXT_LINK} px-1 text-lg text-hifz-ink`}
    >
      {next === 'bn' ? 'বাংলা' : 'English'}
    </a>
  )
}

function PageHeader({ t, language, onToggleLanguage }) {
  const [isOpen, setIsOpen] = useState(false)
  const closeMenu = () => setIsOpen(false)
  const links = [
    { href: '#memorize', label: t.nav.memorize },
    { href: '#progress', label: t.nav.progress },
    { href: '#read', label: t.nav.read },
    { href: '#questions', label: t.nav.questions },
  ]
  return (
    <header className="bg-white">
      <div className={`${WRAP} flex min-h-20 items-center justify-between gap-4 lg:min-h-[88px]`}>
        <div className="flex items-center gap-4">
          <a href="#top" className={`flex ${FOCUS}`}>
            <img src={logo} alt="hifzQalb" width="158" height="46" className="block h-11 w-auto" />
          </a>
          <Link to="/" className={`hidden min-h-12 items-center whitespace-nowrap text-base text-hifz-grey hover:text-hifz-ink lg:inline-flex ${FOCUS}`}>
            {t.nav.by}
          </Link>
        </div>
        <nav aria-label={t.nav.label} className="hidden items-center gap-7 whitespace-nowrap lg:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className={`inline-flex min-h-12 items-center text-lg font-semibold text-hifz-ink hover:text-hifz-blue ${FOCUS}`}>
              {link.label}
            </a>
          ))}
          <LanguageLink language={language} onToggleLanguage={onToggleLanguage} />
          <AppButton label={t.nav.openApp} ctaId="nav_cta" className="!min-h-[50px] !rounded-2xl !px-[22px] !py-0 !text-lg" />
        </nav>
        <div className="flex items-center gap-2 lg:hidden">
          <LanguageLink language={language} onToggleLanguage={onToggleLanguage} />
          <button
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            aria-expanded={isOpen}
            aria-controls="hifzqalb-menu"
            aria-label={isOpen ? t.nav.close : t.nav.open}
            className={`flex h-[52px] w-[52px] items-center justify-center rounded-2xl bg-hifz-pale text-hifz-ink ${FOCUS}`}
          >
            {isOpen ? <X size={28} strokeWidth={2.4} aria-hidden="true" /> : <Menu size={28} strokeWidth={2.4} aria-hidden="true" />}
          </button>
        </div>
      </div>
      {isOpen && (
        <nav id="hifzqalb-menu" aria-label={t.nav.label} className={`${WRAP} flex flex-col pb-7 lg:hidden`}>
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              className={`flex min-h-16 items-center border-b border-[#cfe0ec] font-hifz text-[25px] font-bold text-hifz-ink ${FOCUS}`}
            >
              {link.label}
            </a>
          ))}
          <AppButton label={t.nav.openApp} ctaId="nav_cta" className="my-6 w-full" />
          <span className="text-base text-hifz-grey">{t.nav.also}</span>
          <div className="flex flex-wrap gap-x-6 text-lg text-hifz-blue">
            <Link to="/erp" className={TEXT_LINK}>HidayaERP</Link>
          </div>
        </nav>
      )}
    </header>
  )
}

function Screen({ src, alt, eager = false, className = '' }) {
  return <img src={src} alt={alt} width="720" height="1440" loading={eager ? 'eager' : 'lazy'} decoding="async" className={`block h-auto w-full ${className}`} />
}

function Phone({ src, alt, className = '' }) {
  return (
    <div className={`w-full max-w-[290px] rounded-[clamp(26px,3vw,40px)] bg-hifz-ink p-[clamp(5px,.7vw,9px)] shadow-hifz ${className}`}>
      <Screen src={src} alt={alt} className="rounded-[clamp(21px,2.4vw,32px)]" />
    </div>
  )
}

function HeroPhone({ src, alt, isLower = false }) {
  return (
    <div className={`w-full min-w-0 max-w-[290px] self-start rounded-[clamp(20px,3vw,40px)] bg-hifz-ink p-[clamp(4px,.7vw,9px)] shadow-hifz ${isLower ? 'mt-[clamp(44px,10vw,130px)]' : ''}`}>
      <Screen src={src} alt={alt} eager className="rounded-[clamp(16px,2.4vw,32px)]" />
    </div>
  )
}

function SectionIntro({ title, text }) {
  return (
    <div className="flex flex-col items-center gap-5 text-center">
      <h2 className={`${H2} max-w-[18ch] group-data-[lang=bn]/hq:max-w-[24ch]`}>{title}</h2>
      <p className={`${TEXT} max-w-[56ch]`}>{text}</p>
    </div>
  )
}

function ProgressCard({ copy, src }) {
  return (
    <figure className="m-0 flex min-w-0 max-w-[320px] flex-1 flex-col items-center gap-6">
      <Phone src={src} alt={copy.alt} />
      <figcaption className="flex flex-col gap-1.5 text-center">
        <strong className="font-hifz text-[clamp(20px,2vw,24px)] font-bold leading-tight">{copy.title}</strong>
        <span className="text-[clamp(17px,1.5vw,19px)] leading-normal">{copy.text}</span>
      </figcaption>
    </figure>
  )
}

// Pure page: all copy comes from `t.hifzqalb`, so it also renders to static HTML (src/ssr/hifzqalb.jsx).
export default function HifzQalbView({ t, language, onToggleLanguage }) {
  const screens = SCREENS[language]
  const digits = DIGITS[language]
  return (
    <div id="top" data-lang={language} className="group/hq min-h-screen bg-white font-hifz-body text-hifz-ink">
      <PageHeader t={t} language={language} onToggleLanguage={onToggleLanguage} />
      <main>
        <section id="home" className={`${WRAP} flex flex-col items-center gap-[26px] pt-[clamp(36px,5vw,72px)] text-center`}>
          <h1 className="m-0 max-w-[16ch] text-balance font-hifz text-[clamp(40px,6.4vw,86px)] font-extrabold leading-[1.04] tracking-[-0.025em] group-data-[lang=bn]/hq:max-w-[18ch] group-data-[lang=bn]/hq:text-[clamp(38px,5.6vw,74px)] group-data-[lang=bn]/hq:leading-[1.25] group-data-[lang=bn]/hq:tracking-normal">
            {t.hero.title}
          </h1>
          <p className={`${TEXT_LARGE} max-w-[46ch]`}>{t.hero.text}</p>
          <AppButton label={t.hero.cta} ctaId="hifzqalb_hero_start" />
          <p className="m-0 max-w-[46ch] text-pretty text-lg leading-[1.6]">{t.hero.note}</p>
          <div className="mt-5 flex h-[clamp(225px,46vw,620px)] w-full max-w-[1040px] items-start justify-center gap-[clamp(8px,2vw,26px)] overflow-hidden rounded-t-[520px] bg-hifz-sky px-[clamp(14px,5vw,90px)] pt-[clamp(30px,7vw,96px)]">
            <HeroPhone src={screens.lesson} alt={t.steps[1].alt} isLower />
            <HeroPhone src={screens.read} alt={t.read.phoneAlt} />
            <HeroPhone src={screens.listen} alt={t.steps[0].alt} isLower />
          </div>
        </section>

        <section id="memorize" className="bg-hifz-ink text-white">
          <div className={`${WRAP} flex flex-col items-center gap-[clamp(28px,4vw,48px)] py-[clamp(56px,6vw,88px)]`}>
            <div className="flex flex-col items-center gap-[18px] text-center">
              <h2 className={H2}>{t.daily.title}</h2>
              <p className={`${TEXT_LARGE} max-w-[40ch]`}>
                {t.daily.hadithBefore} <span lang="ar" className="font-arabic text-[1.25em] leading-none">ﷺ</span> {t.daily.hadithAfter}
              </p>
              <p className="m-0 text-[17px] text-[#c3d3e0]">{t.daily.source}</p>
            </div>
            <div className="grid w-full gap-x-6 gap-y-3 md:grid-cols-3">
              {t.daily.steps.map((step, index) => (
                <a
                  key={step}
                  href={`#step-${index + 1}`}
                  className={`flex min-h-[92px] items-center gap-[18px] rounded-[28px] bg-hifz-sky px-6 py-3.5 text-[22px] font-semibold leading-[1.3] text-hifz-ink transition-opacity hover:opacity-90 ${FOCUS_ON_DARK}`}
                >
                  <span className="font-hifz text-4xl font-extrabold">{digits[index]}</span>
                  {step}
                </a>
              ))}
            </div>
          </div>
        </section>

        <section>
          <ol className={`${WRAP} ${PAD} m-0 flex list-none flex-col gap-[clamp(64px,7vw,104px)]`}>
            {t.steps.map((step, index) => (
              <li
                key={step.title}
                id={`step-${index + 1}`}
                className={`flex scroll-mt-6 flex-col gap-[clamp(28px,6vw,90px)] md:items-center ${index % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'}`}
              >
                <div className="flex flex-1 flex-col items-start gap-[18px]">
                  <span aria-hidden="true" className="flex h-[84px] w-[84px] items-center justify-center rounded-full bg-hifz-sky font-hifz text-[42px] font-extrabold">
                    {digits[index]}
                  </span>
                  <h3 className={H2}>{step.title}</h3>
                  <p className={`${TEXT_LARGE} max-w-[34ch]`}>{step.text}</p>
                </div>
                <div className="flex w-full flex-1 justify-center rounded-[44px] bg-hifz-pale px-5 py-[clamp(28px,4vw,52px)]">
                  <Phone src={screens[STEP_SCREENS[index]]} alt={step.alt} />
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="progress" className="bg-hifz-pale">
          <div className={`${WRAP} ${PAD} flex flex-col items-center gap-[clamp(36px,5vw,60px)]`}>
            <SectionIntro title={t.progress.title} text={t.progress.text} />
            <div className="flex w-full items-start justify-center gap-[clamp(12px,5vw,72px)]">
              <ProgressCard copy={t.progress.points} src={screens.points} />
              <ProgressCard copy={t.progress.ranking} src={screens.ranking} />
            </div>
          </div>
        </section>

        <section id="read" className="overflow-hidden bg-hifz-sky">
          <div className={`${WRAP} flex flex-col gap-[clamp(36px,5vw,60px)] pt-[clamp(64px,8vw,112px)]`}>
            <SectionIntro title={t.read.title} text={t.read.text} />
            <img src={screens.computer} alt={t.read.alt} width="1800" height="1012" loading="lazy" decoding="async" className="block h-auto w-full rounded-t-[20px] shadow-hifz" />
          </div>
        </section>

        <section id="questions">
          <div className={`mx-auto flex w-full max-w-[860px] flex-col items-center gap-10 px-[max(20px,4vw)] ${PAD}`}>
            <h2 className={`${H2} text-center`}>{t.questions.title}</h2>
            <dl className="m-0 w-full">
              {t.questions.items.map((item) => (
                <div key={item.q} className="flex flex-col gap-2 border-t-2 border-hifz-ink py-6">
                  <dt className="font-hifz text-[23px] font-bold leading-[1.35]">{item.q}</dt>
                  <dd className="m-0 max-w-[52ch] text-[19px] leading-[1.6]">{item.a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="start" className="bg-hifz-pale">
          <div className={`${WRAP} ${PAD} flex flex-col items-start gap-8 md:flex-row md:items-center md:justify-between`}>
            <div className="flex flex-col gap-4">
              <h2 className={H2}>{t.end.title}</h2>
              <p className={`${TEXT} max-w-[50ch]`}>{t.end.text}</p>
            </div>
            <AppButton label={t.hero.cta} ctaId="hifzqalb_end_start" className="shrink-0" />
          </div>
        </section>
      </main>

      <footer className="bg-hifz-ink text-white">
        <div className={`${WRAP} flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-7 text-[17px]`}>
          <span>© {new Date().getFullYear()} HidayaSoft</span>
          <div className="flex flex-wrap gap-x-7">
            <Link to="/" className={`${TEXT_LINK} ${FOCUS_ON_DARK}`}>HidayaSoft</Link>
            <Link to="/#contact" className={`${TEXT_LINK} ${FOCUS_ON_DARK}`}>{t.footer.contact}</Link>
            <Link to="/hifzqalb/privacy" className={`${TEXT_LINK} ${FOCUS_ON_DARK}`}>{t.footer.privacy}</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
