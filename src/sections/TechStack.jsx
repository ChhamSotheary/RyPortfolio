import SectionHeading from '../components/SectionHeading'
import GhostText from '../components/GhostText'
import techCategories from '../data/skills'
import { useLanguage } from '../hooks/useLanguage'
import '../styles/tech-stack.css'

const categoryClass = (id) => `skill-card--${id}`

const monogram = (name) => {
  const letter = name.trim().charAt(0).toUpperCase()
  return (
    <svg
      className="tech-fallback"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect width="16" height="16" rx="4" fill="#171e32" />
      <text
        x="8"
        y="11.5"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontSize="10"
        fontWeight="700"
        fill="#f8fafc"
        textAnchor="middle"
      >
        {letter}
      </text>
    </svg>
  )
}

export default function TechStack() {
  const { t, dict } = useLanguage()

  return (
    <section id="skills" className="tech-stack-page section">
      <div className="container section-grid">
        <GhostText word="TECH" />
        <div className="section-glow" aria-hidden="true" />
        <SectionHeading
          eyebrow={t('skills.eyebrow')}
          title={t('skills.title')}
          gradientWord={t('skills.gradientWord')}
          description={t('skills.description')}
        />
        <div className="skills-grid">
          {techCategories.map((cat) => {
            const count = cat.technologies.length
            const localized = dict.skills.categories[cat.id]
            const note = localized?.note
            return (
              <div
                key={cat.id}
                className={`skill-card reveal ${categoryClass(cat.id)}`}
              >
                <div className="card-header">
                  <h3>{localized?.title || cat.title}</h3>
                  <span className="count-pill">{count}</span>
                </div>
                <p className="skill-desc">{localized?.description || cat.description}</p>
                <div className="tech-list">
                  {cat.technologies.map((t) => (
                    <div key={t.name} className="tech-item">
                      <span className="tech-icon-wrap">
                        {t.icon ? (
                          <img
                            src={t.icon}
                            alt={t.name}
                            width="16"
                            height="16"
                            loading="lazy"
                            onError={(e) => {
                              const img = e.currentTarget
                              const fb = img.nextElementSibling
                              img.style.display = 'none'
                              if (fb && fb.classList.contains('tech-fallback')) {
                                fb.style.display = 'inline-flex'
                              }
                            }}
                          />
                        ) : null}
                        {monogram(t.name)}
                      </span>
                      <span>{t.name}</span>
                    </div>
                  ))}
                </div>
                {note && <p className="helper-note">{note}</p>}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
