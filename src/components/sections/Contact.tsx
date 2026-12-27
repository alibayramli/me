import { SITE_PROFILE } from '@/lib/portfolio-data'

const Contact = () => (
  <section id="contact" className="portfolio-contact" aria-labelledby="contact-title">
    <div>
      <h2 id="contact-title">Get in touch</h2>
      <p>{SITE_PROFILE.contactHeadline}</p>
    </div>
    <div className="portfolio-contact-links">
      <a
        className="portfolio-contact-primary"
        href={SITE_PROFILE.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        data-umami-event="profile-link-click"
        data-umami-event-platform="linkedin"
        data-umami-event-placement="contact-primary"
      >
        Connect on LinkedIn
      </a>
      <div className="portfolio-socials">
        <a href={`mailto:${SITE_PROFILE.email}`}>Email</a>
        <span aria-hidden="true" className="max-[22rem]:hidden">
          ·
        </span>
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
