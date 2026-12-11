import PortfolioDisclosure from '@/components/PortfolioDisclosure'
import { EXPERIENCE_GROUPS } from '@/lib/portfolio-data'

const Experience = () => (
  <section id="experience" className="portfolio-section portfolio-experience">
    <div className="portfolio-section-heading">
      <h2>Experience</h2>
    </div>

    <div className="portfolio-career">
      {EXPERIENCE_GROUPS.map((group) => (
        <article key={group.company + group.roles[0].period} className="portfolio-employer">
          <h3>{group.company}</h3>
          <div>
            {group.roles.map((experience) => {
              const [primaryBullet, ...supportingBullets] = experience.bullets

              return (
                <div key={experience.role + experience.period} className="portfolio-role">
                  <div className="portfolio-role-heading">
                    <h4>{experience.role}</h4>
                    <span className="portfolio-meta">{experience.period}</span>
                  </div>
                  <p className="portfolio-meta">{experience.location}</p>
                  <p className="portfolio-role-summary">{primaryBullet}</p>

                  <PortfolioDisclosure label="Role details">
                    {supportingBullets.length > 0 && (
                      <ul>
                        {supportingBullets.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                    )}
                    <p className="portfolio-meta">{experience.tech.join(', ')}</p>
                  </PortfolioDisclosure>
                </div>
              )
            })}
          </div>
        </article>
      ))}
    </div>
  </section>
)

export default Experience
