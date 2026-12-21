import { useSyncExternalStore } from 'react'
import { Download, Moon, Sun } from 'lucide-react'
import { trackAnalyticsEvent } from '@/lib/analytics'
import { NAV_ITEMS, SITE_PROFILE, withBasePath } from '@/lib/portfolio-data'

type NavigationProps = {
  page: 'blog' | 'home'
}

const THEME_STORAGE_KEY = 'portfolio-theme'
const THEME_CHANGE_EVENT = 'portfolio-theme-change'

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
  const home = page === 'home'
  const navItems = home
    ? NAV_ITEMS
    : [
        { label: 'Home', href: '' },
        { label: 'Blog', href: 'blog/' },
      ]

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
            <a key={href} href={href.startsWith('#') ? href : withBasePath(href)}>
              {label}
            </a>
          ))}
        </nav>

        <div className="site-actions">
          <a
            className="site-resume site-resume-desktop"
            href={SITE_PROFILE.resumePdfUrl}
            download
            onClick={() =>
              trackAnalyticsEvent('resume-download', {
                format: 'pdf',
                placement: 'navigation-desktop',
              })
            }
          >
            <Download size={16} aria-hidden="true" />
            Resume
          </a>
          <a
            className="site-resume site-resume-mobile"
            href={SITE_PROFILE.resumePdfUrl}
            download
            onClick={() =>
              trackAnalyticsEvent('resume-download', {
                format: 'pdf',
                placement: 'navigation-mobile',
              })
            }
          >
            <Download size={16} aria-hidden="true" />
            Resume
          </a>
          <button
            type="button"
            className="site-theme"
            aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
            onClick={toggleTheme}
          >
            {dark ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  )
}

export default Navigation
