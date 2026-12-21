import { Sun, Moon } from 'lucide-react'
import { useTheme } from '../contexts/ThemeContext'

const CALM_BUTTON_CLASS = 'relative inline-flex h-11 w-11 items-center justify-center rounded-xl bg-calm-tint text-calm-accent transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-calm-accent'
const DEFAULT_BUTTON_CLASS = 'relative inline-flex items-center justify-center w-10 h-10 rounded-xl bg-primary-50 hover:bg-primary-100 dark:bg-ink-800 dark:hover:bg-ink-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:focus:ring-offset-ink-950'

export default function ThemeToggle({ calm = false }) {
  const { theme, toggleTheme, isDark } = useTheme()

  return (
    <button
      onClick={toggleTheme}
      className={calm ? CALM_BUTTON_CLASS : DEFAULT_BUTTON_CLASS}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      data-track="theme_toggle"
      data-track-to={isDark ? 'light' : 'dark'}
    >
      {/* Sun icon for light mode */}
      <Sun 
        className={`absolute h-5 w-5 ${calm ? 'text-calm-accent' : 'text-gold-500'} transition-all duration-300 ${
          isDark ? 'rotate-90 scale-0 opacity-0' : 'rotate-0 scale-100 opacity-100'
        }`}
      />
      
      {/* Moon icon for dark mode */}
      <Moon 
        className={`absolute h-5 w-5 ${calm ? 'text-calm-accent' : 'text-primary-300'} transition-all duration-300 ${
          isDark ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-0 opacity-0'
        }`}
      />
    </button>
  )
}