import PortfolioDisclosure from '@/components/PortfolioDisclosure'
import templatePulseDashboard from '@/content/blog/introducing-template-pulse/template-health.png'
import { PROJECTS, withBasePath } from '@/lib/portfolio-data'

const Projects = () => (
  <section
    id="projects"
    aria-labelledby="projects-title"
    className="portfolio-section portfolio-projects"
  >
    <div className="portfolio-section-heading">
      <h2 id="projects-title">Featured project</h2>
    </div>

    {PROJECTS.map(({ title, description, tech, links, caseStudy }) => (
      <article key={title} className="portfolio-project">
        <div className="portfolio-project-copy">
          <h3>{title}</h3>
          <p>{description}</p>
          <p className="portfolio-project-stack">{tech.join(' / ')}</p>

          {(links?.live || links?.github || links?.writeUp) && (
            <div className="portfolio-project-links">
              {links.live && (
                <a
                  href={links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-umami-event="project-link-click"
                  data-umami-event-project={title}
                  data-umami-event-destination="live"
                  data-umami-event-placement="card-footer"
                >
                  Try the demo
                </a>
              )}
              {links.github && (
                <a
                  href={links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-umami-event="project-link-click"
                  data-umami-event-project={title}
                  data-umami-event-destination="github"
                  data-umami-event-placement="card-footer"
                >
                  Source code
                </a>
              )}
              {links.writeUp && <a href={withBasePath(links.writeUp)}>Read the write-up</a>}
            </div>
          )}

          {caseStudy.length > 0 && (
            <PortfolioDisclosure label="Implementation details">
              <ul>
                {caseStudy.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </PortfolioDisclosure>
          )}
        </div>

        {title === 'Template Pulse' && (
          <figure className="portfolio-project-visual">
            <div className="portfolio-project-window">
              <img
                src={templatePulseDashboard.src}
                alt="Template Pulse dashboard showing template run counts, success rates, and run times."
                width={templatePulseDashboard.width}
                height={templatePulseDashboard.height}
                loading="lazy"
                decoding="async"
              />
            </div>
            <figcaption className="portfolio-project-caption">
              Template Pulse dashboard · Demo data
            </figcaption>
          </figure>
        )}
      </article>
    ))}
  </section>
)

export default Projects
