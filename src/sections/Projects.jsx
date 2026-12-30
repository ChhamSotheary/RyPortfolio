import SectionHeading from '../components/SectionHeading'
import projects from '../data/projects'

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="THINGS I'VE BEEN BUILDING"
          title="Featured Projects"
          description="A small selection of projects I've built and am continuing to develop."
        />
        <div className="projects-grid">
          {projects.map((p) => (
            <div key={p.id} className="card project-card reveal">
              <div className="project-image">
                <img src={p.image} alt={p.alt} loading="lazy" />
                {p.status && <span className="coming-soon">{p.status}</span>}
              </div>
              <div className="project-body">
                <span className="project-number">{p.number ? `PROJECT ${p.number}` : ''}</span>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <div className="tags">
                  {p.tags.map((t) => (
                    <span key={t} className="tag">{t}</span>
                  ))}
                </div>
                <div className="project-actions">
                  {p.liveUrl && (
                    <a className="btn btn-primary" href={p.liveUrl} target="_blank" rel="noreferrer">
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
