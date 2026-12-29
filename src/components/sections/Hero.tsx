import { useState } from 'react'
import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react'
import { SITE_PROFILE, withBasePath } from '@/lib/portfolio-data'

const Hero = () => {
  const [imageFailed, setImageFailed] = useState(false)

  return (
    <section id="hero" className="portfolio-hero" aria-labelledby="hero-title">
      <div>
        <p className="portfolio-kicker">{SITE_PROFILE.title}</p>
        <h1 id="hero-title">{SITE_PROFILE.name}</h1>
        <p className="portfolio-intro">{SITE_PROFILE.summary}</p>
        <ul className="portfolio-stack" aria-label="Primary technologies">
          {SITE_PROFILE.primaryTechnologies.map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
        </ul>
        <div className="portfolio-hero-links">
          <a className="portfolio-button" href="#projects">
            Check out my plugin
            <ArrowDown size={17} aria-hidden="true" />
          </a>
          <div className="portfolio-socials">
            <a
              href={SITE_PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              data-umami-event="profile-link-click"
              data-umami-event-platform="linkedin"
              data-umami-event-placement="hero"
            >
              LinkedIn
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <a
              href={SITE_PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              data-umami-event="profile-link-click"
              data-umami-event-platform="github"
              data-umami-event-placement="hero"
            >
              GitHub
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      <figure className="portfolio-portrait">
        <img
          className={imageFailed ? 'portfolio-portrait-fallback' : undefined}
          src={imageFailed ? withBasePath('logo.svg') : SITE_PROFILE.profileImageUrl}
          alt={imageFailed ? '' : SITE_PROFILE.name}
          width={772}
          height={772}
          fetchPriority="high"
          decoding="async"
          onError={() => setImageFailed(true)}
        />
        <figcaption className="portfolio-meta">
          <MapPin size={15} aria-hidden="true" />
          {SITE_PROFILE.location}
        </figcaption>
      </figure>
    </section>
  )
}

export default Hero
