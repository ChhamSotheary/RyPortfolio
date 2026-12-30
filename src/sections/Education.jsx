import SectionHeading from '../components/SectionHeading'
import education from '../data/education'
import '../styles/education.css'

export default function Education() {
  return (
    <section id="education" className="education-page section">
      <div className="container section-grid">
        <div className="section-glow" aria-hidden="true" />
        <SectionHeading
          eyebrow="MY JOURNEY"
          title="Education"
          description="My academic journey and educational background that laid the foundation for my future."
        />
        <div className="timeline">
          {education.map((e) => (
            <div key={e.id} className={`timeline-item reveal ${e.current ? 'current' : ''}`}>
              <div className="timeline-marker" />
              <div className="timeline-content">
                <div className="card-header">
                  <h3>{e.institution}</h3>
                  <span className="period-pill">{e.period}</span>
                </div>
                <p className="timeline-level">
                  {e.level}{e.program ? ` — ${e.program}` : ''}
                </p>
                <p>{e.description}</p>
                {e.status && (
                  <span className="status-badge">
                    <span className="status-dot" aria-hidden="true" />
                    {e.status}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
