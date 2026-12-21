import { useLanguage } from '../contexts/LanguageContext'

const CALM_BUTTON_CLASS = 'min-h-9 rounded-full px-3 py-1 text-[13px] font-semibold cursor-pointer'
const CALM_ACTIVE_CLASS = 'bg-calm-green text-calm-on-green'
const CALM_INACTIVE_CLASS = 'bg-transparent text-calm-muted'

// Calm design: EN | বাংলা pill group. Same tracking as the default toggle, on the inactive button.
function CalmLanguageToggle({ language, toggleLanguage }) {
  const isEnglish = language === 'en'
  const switchProps = {
    onClick: toggleLanguage,
    'data-track': 'language_switch',
    'data-track-from': language,
    'data-track-to': isEnglish ? 'bn' : 'en',
  }
  return (
    <div role="group" aria-label={isEnglish ? 'Language' : 'ভাষা'} className="flex gap-0.5 rounded-full border border-calm-line-green p-[3px]">
      <button
        type="button"
        aria-pressed={isEnglish}
        lang="en"
        className={`${CALM_BUTTON_CLASS} ${isEnglish ? CALM_ACTIVE_CLASS : CALM_INACTIVE_CLASS}`}
        {...(isEnglish ? {} : switchProps)}
      >
        EN
      </button>
      <button
        type="button"
        aria-pressed={!isEnglish}
        lang="bn"
        className={`${CALM_BUTTON_CLASS} font-bangla ${isEnglish ? CALM_INACTIVE_CLASS : CALM_ACTIVE_CLASS}`}
        {...(isEnglish ? switchProps : {})}
      >
        বাংলা
      </button>
    </div>
  )
}

export default function LanguageToggle({ calm = false }) {
  const { language, toggleLanguage } = useLanguage()
  if (calm) return <CalmLanguageToggle language={language} toggleLanguage={toggleLanguage} />
  const nextLabel = language === 'en' ? 'বাংলায় দেখুন' : 'View in English'

  return (
    <button
      onClick={toggleLanguage}
      className="relative inline-flex items-center justify-center h-10 px-3 rounded-xl bg-primary-50 hover:bg-primary-100 dark:bg-ink-800 dark:hover:bg-ink-700 text-sm font-semibold text-ink-700 dark:text-ink-200 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:focus:ring-offset-ink-950"
      aria-label={nextLabel}
      title={nextLabel}
      data-track="language_switch"
      data-track-from={language}
      data-track-to={language === 'en' ? 'bn' : 'en'}
    >
      <span className={language === 'en' ? 'text-primary-700 dark:text-primary-300' : 'opacity-60'}>
        EN
      </span>
      <span className="mx-1 text-ink-300 dark:text-ink-600">/</span>
      <span
        className={`font-bangla ${language === 'bn' ? 'text-primary-700 dark:text-primary-300' : 'opacity-60'}`}
      >
        বাং
      </span>
    </button>
  )
}
