import { ArrowRight, ArrowUpRight } from 'lucide-react'
import PortfolioDisclosure from '@/components/PortfolioDisclosure'
import templatePulseDashboard from '@/content/blog/introducing-template-pulse/template-health.png'
import { PROJECTS, withBasePath } from '@/lib/portfolio-data'

const ProjectPreview = ({ title, writeUp }: { title: string; writeUp?: string }) => {
  const dashboard = title === 'Template Pulse' && (
    <div className="portfolio-project-window">
      <img
        src={templatePulseDashboard.src}
        alt="Template Pulse dashboard showing sample run counts, success rates, and run times."
        width={templatePulseDashboard.width}
        height={templatePulseDashboard.height}
        loading="lazy"
        decoding="async"
      />
    </div>
  )

  if (!writeUp) return dashboard

  return (
    <a
      className="portfolio-project-preview"
      href={withBasePath(writeUp)}
      aria-label={`Read project overview for ${title}`}
    >
      {dashboard}
      <span className="portfolio-project-caption">
        Read project overview
        <ArrowRight size={16} aria-hidden="true" />
      </span>
    </a>
  )
}

const Projects = () => (
  <section id="projects" aria-labelledby="projects-title" className="portfolio-section">
    <div className="portfolio-section-heading">
      <h2 id="projects-title">Featured project</h2>
    </div>

    {PROJECTS.map(({ title, description, tech, links, caseStudy }) => (
      <article key={title} className="portfolio-project">
        <div className="portfolio-project-copy">
          <h3>{title}</h3>
          <p>{description}</p>
          <p className="portfolio-project-stack">{tech.join(' / ')}</p>

          {(links?.live || links?.github) && (
            <div className="portfolio-project-links">
              {links.live && (
                <a
                  className="portfolio-button"
                  href={links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-umami-event="project-link-click"
                  data-umami-event-project={title}
                  data-umami-event-destination="live"
                  data-umami-event-placement="card-footer"
                >
                  Live demo
                  <ArrowUpRight size={16} aria-hidden="true" />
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
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              )}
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

        <ProjectPreview title={title} writeUp={links?.writeUp} />
      </article>
    ))}
  </section>
)

export default Projects
