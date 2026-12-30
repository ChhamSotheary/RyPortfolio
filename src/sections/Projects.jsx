import { ExternalLink } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import projects from '../data/projects'
import '../styles/projects.css'

export default function Projects() {
  return (
    <section id="projects" className="projects-page section">
      <div className="container section-grid">
        <div className="section-glow" aria-hidden="true" />
        <SectionHeading
          eyebrow="THINGS I'VE BEEN BUILDING"
          title="Featured Projects"
          description="A small selection of projects I've built and am continuing to develop."
        />
        <div className="projects-grid">
          {projects.map((p) => (
            <div key={p.id} className="project-card reveal">
              <div className="project-thumb">
                <img src={p.image} alt={p.alt} loading="lazy" onError={(e) => { e.currentTarget.style.display = 'none' }} />
                {p.status ? (
                  <>
                    <div className="project-preview-coming" aria-hidden="true" />
                    <span className="coming-soon-badge">{p.status}</span>
                  </>
                ) : (
                  <div className="project-vignette" aria-hidden="true" />
                )}
              </div>
              <div className="project-body">
                <span className="project-eyebrow">
                  {p.number ? `PROJECT ${p.number}` : ''}
                </span>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <div className="tags">
                  {p.tags.map((t) => (
                    <span key={t} className="tag">{t}</span>
                  ))}
                </div>
                <div className="project-actions">
                  {p.liveUrl ? (
                    <a
                      className="btn-project-primary"
                      href={p.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Live Demo <ExternalLink size={14} />
                    </a>
                  ) : (
                    <span className="btn-project-disabled">In Progress</span>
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
