import { SITE_PROFILE } from '@/lib/portfolio-data'

const Footer = () => (
  <footer className="portfolio-footer portfolio-frame">
    &copy; {new Date().getFullYear()} {SITE_PROFILE.name}
  </footer>
)

export default Footer
