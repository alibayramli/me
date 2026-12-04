import { useState } from 'react'
import { SITE_PROFILE } from '@/lib/portfolio-data'

const Hero = () => {
  const [imageFailed, setImageFailed] = useState(false)

  return (
    <section id="hero" className="portfolio-hero" aria-labelledby="hero-title">
      <div className="portfolio-hero-copy">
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
            View work
          </a>
          <div className="portfolio-socials">
            <a
              href={`mailto:${SITE_PROFILE.email}`}
              data-umami-event="email-click"
              data-umami-event-placement="hero"
            >
              Email
            </a>
            <a
              href={SITE_PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              data-umami-event="profile-link-click"
              data-umami-event-platform="linkedin"
              data-umami-event-placement="hero"
            >
              LinkedIn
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
            </a>
          </div>
        </div>
      </div>

      <figure className="portfolio-portrait">
        <div className="portfolio-portrait-mount">
          {imageFailed ? (
            <span className="portfolio-portrait-fallback" aria-hidden="true">
              AB
            </span>
          ) : (
            <img
              src={SITE_PROFILE.profileImageUrl}
              alt={SITE_PROFILE.name}
              width={772}
              height={772}
              fetchPriority="high"
              decoding="async"
              onError={() => setImageFailed(true)}
            />
          )}
        </div>
        <figcaption className="portfolio-meta">{SITE_PROFILE.location}</figcaption>
      </figure>
    </section>
  )
}

export default Hero
