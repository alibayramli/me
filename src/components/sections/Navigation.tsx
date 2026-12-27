import { useEffect, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { Moon, Sparkles, Sun } from 'lucide-react'
import { trackAnalyticsEvent } from '@/lib/analytics'
import { NAV_ITEMS, SITE_PROFILE, withBasePath } from '@/lib/portfolio-data'

type NavigationProps = {
  page: 'blog' | 'home'
}

const THEME_STORAGE_KEY = 'portfolio-theme'
const THEME_CHANGE_EVENT = 'portfolio-theme-change'
const CELEBRATION_DURATION_MS = 4400
const FIREWORK_SPARKS = Array.from(
  { length: 16 },
  (_, index): CSSProperties & { '--spark-angle': string } => ({
    '--spark-angle': `${index * 22.5}deg`,
  }),
)

const subscribeToTheme = (callback: () => void) => {
  window.addEventListener(THEME_CHANGE_EVENT, callback)
  window.addEventListener('storage', callback)

  return () => {
    window.removeEventListener(THEME_CHANGE_EVENT, callback)
    window.removeEventListener('storage', callback)
  }
}

const isDark = () => document.documentElement.classList.contains('dark')
const serverIsDark = () => false

const subscribeToSeason = (callback: () => void) => {
  window.addEventListener('focus', callback)
  return () => window.removeEventListener('focus', callback)
}

const getCelebrationYear = () => {
  const today = new Date()
  const month = today.getMonth()
  const day = today.getDate()

  if (month === 11 && day >= 26) return today.getFullYear() + 1
  if (month === 0 && day <= 16) return today.getFullYear()
  return null
}

const serverCelebrationYear = () => null

const toggleTheme = () => {
  const dark = document.documentElement.classList.toggle('dark')

  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, dark ? 'dark' : 'light')
  } catch {
    // The switch still works when storage is unavailable.
  }

  window.dispatchEvent(new Event(THEME_CHANGE_EVENT))
}

const Navigation = ({ page }: NavigationProps) => {
  const dark = useSyncExternalStore(subscribeToTheme, isDark, serverIsDark)
  const celebrationYear = useSyncExternalStore(
    subscribeToSeason,
    getCelebrationYear,
    serverCelebrationYear,
  )
  const [celebration, setCelebration] = useState(0)
  const home = page === 'home'
  const navItems = home
    ? NAV_ITEMS
    : [
        { label: 'Home', href: '' },
        { label: 'Blog', href: 'blog/' },
      ]

  useEffect(() => {
    if (celebration === 0) return

    const timeout = window.setTimeout(() => setCelebration(0), CELEBRATION_DURATION_MS)
    return () => window.clearTimeout(timeout)
  }, [celebration])

  return (
    <header className={home ? 'site-header' : 'site-header site-header-fixed'}>
      <div className="site-masthead portfolio-frame">
        <a
          className="site-monogram"
          href={home ? '#main-content' : withBasePath('')}
          aria-label={`${SITE_PROFILE.name} home`}
        >
          <img src={withBasePath('logo.svg')} alt="" width={44} height={44} />
        </a>

        <nav className="site-navigation" aria-label="Main navigation">
          {navItems.map(({ label, href }) => (
            <a
              key={href}
              href={href.startsWith('#') ? href : withBasePath(href)}
              data-astro-prefetch={href === (home ? 'blog/' : '') ? 'load' : undefined}
            >
              {label}
            </a>
          ))}
          <a
            href={SITE_PROFILE.resumePdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Resume (PDF, opens in a new tab)"
            onClick={() =>
              trackAnalyticsEvent('resume-open', {
                format: 'pdf',
                placement: 'navigation',
              })
            }
          >
            Resume
          </a>
        </nav>

        <div className="site-actions">
          {celebrationYear !== null && (
            <button
              type="button"
              className="site-new-year"
              aria-label="Play New Year celebration"
              onClick={() => setCelebration((play) => play + 1)}
            >
              <Sparkles size={18} aria-hidden="true" />
            </button>
          )}
          <button
            type="button"
            className="site-theme"
            aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
            onClick={toggleTheme}
          >
            {dark ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
          </button>
          {celebrationYear !== null && (
            <span className="sr-only" role="status">
              {celebration > 0 && `Happy New Year ${celebrationYear}!`}
            </span>
          )}
          {celebrationYear !== null && celebration > 0 && (
            <div
              key={celebration}
              className="site-new-year-show"
              style={{ animationDuration: `${CELEBRATION_DURATION_MS}ms` }}
              aria-hidden="true"
            >
              {[0, 1, 2, 3, 4, 5].map((index) => (
                <span key={index} className="site-new-year-firework">
                  {FIREWORK_SPARKS.map((spark) => (
                    <span key={spark['--spark-angle']} style={spark} />
                  ))}
                </span>
              ))}
              <div className="site-new-year-greeting">
                <span>Happy New Year</span>
                <strong>{celebrationYear}</strong>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

export default Navigation
