import SectionHeading from '../components/SectionHeading'
import education from '../data/education'

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="MY JOURNEY"
          title="Education"
          description="My academic journey and educational background that laid the foundation for my future."
        />
        <div className="timeline">
          {education.map((e) => (
            <div key={e.id} className={`timeline-item reveal ${e.current ? 'current' : ''}`}>
              <div className="timeline-marker" />
              <div className="timeline-content card">
                <span className="timeline-period">{e.period}</span>
                <h3>{e.institution}</h3>
                <p className="timeline-level">{e.level}{e.program ? ` \u2014 ${e.program}` : ''}</p>
                <p>{e.description}</p>
                {e.status && <span className="status-badge">{e.status}</span>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
