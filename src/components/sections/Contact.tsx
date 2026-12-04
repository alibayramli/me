import { SITE_PROFILE } from '@/lib/portfolio-data'

const Contact = () => (
  <section id="contact" className="portfolio-contact" aria-labelledby="contact-title">
    <div>
      <h2 id="contact-title">Get in touch</h2>
      <p>{SITE_PROFILE.contactHeadline}</p>
    </div>
    <div className="portfolio-contact-links">
      <a
        className="portfolio-email"
        href={`mailto:${SITE_PROFILE.email}`}
        data-umami-event="email-click"
        data-umami-event-placement="contact-primary"
      >
        {SITE_PROFILE.email}
      </a>
      <div className="portfolio-socials">
        <a
          href={SITE_PROFILE.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          data-umami-event="profile-link-click"
          data-umami-event-platform="linkedin"
          data-umami-event-placement="contact-secondary"
        >
          LinkedIn
        </a>
        <a
          href={SITE_PROFILE.github}
          target="_blank"
          rel="noopener noreferrer"
          data-umami-event="profile-link-click"
          data-umami-event-platform="github"
          data-umami-event-placement="contact-secondary"
        >
          GitHub
        </a>
      </div>
    </div>
  </section>
)

export default Contact
