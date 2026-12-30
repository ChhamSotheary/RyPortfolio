import SectionHeading from '../components/SectionHeading'
import techCategories from '../data/skills'

export default function TechStack() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="TOOLS & TECHNOLOGIES"
          title="Tech Stack"
          description="A focused toolkit for building clean, practical web experiences."
        />
        <div className="skills-grid">
          {techCategories.map((cat) => (
            <div key={cat.id} className="card skill-card reveal">
              <h3>{cat.title}</h3>
              <p className="skill-desc">{cat.description}</p>
              <div className="tech-list">
                {cat.technologies.map((t) => (
                  <div key={t.name} className="tech-item">
                    <img src={t.icon} alt={t.name} loading="lazy" />
                    <span>{t.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
