import { EXPERIENCE_GROUPS } from '@/lib/portfolio-data'

const Experience = () => (
  <section id="experience" className="portfolio-section">
    <div className="portfolio-section-heading">
      <h2>Experience</h2>
    </div>

    <div>
      {EXPERIENCE_GROUPS.map((group) => (
        <article key={group.company + group.roles[0].period} className="portfolio-employer">
          <h3>{group.company}</h3>
          <div>
            {group.roles.map(({ role, period, location, bullets, tech }) => (
              <div key={role + period} className="portfolio-role">
                <div className="portfolio-role-heading">
                  <h4>{role}</h4>
                  <span className="portfolio-meta">{period}</span>
                </div>
                <p className="portfolio-meta">{location}</p>
                {bullets.length === 1 ? (
                  <p className="portfolio-role-summary">{bullets[0]}</p>
                ) : (
                  <ul className="portfolio-role-summary">
                    {bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}
                <ul className="portfolio-role-stack portfolio-meta" aria-label="Technologies">
                  {tech.map((technology) => (
                    <li key={technology}>{technology}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </article>
      ))}
    </div>
  </section>
)

export default Experience
