import { useState } from 'react'
import SectionHeading from '../components/SectionHeading'
import certificates from '../data/certificates'

export default function Certificates() {
  const [active, setActive] = useState(null)
  const selected = certificates.find((c) => c.id === active)

  return (
    <section id="certificates" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="LEARNING MILESTONES"
          title="Certificates & Achievements"
          description="04 Certificates Earned"
        />
        <div className="cert-grid">
          {certificates.map((c) => (
            <div key={c.id} className="card cert-card reveal">
              <button className="cert-image" onClick={() => setActive(c.id)}>
                <img src={c.image} alt={c.alt} loading="lazy" />
              </button>
              <div className="cert-body">
                <span className="cert-category">{c.category}</span>
                <h3>{c.title}</h3>
                <p className="cert-org">{c.organization}</p>
                <p className="cert-date">{c.date}</p>
                {c.credentialUrl && c.credentialUrl.startsWith('http') && (
                  <a className="btn btn-secondary" href={c.credentialUrl} target="_blank" rel="noreferrer">
                    View Certificate
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
      {selected && (
        <div className="modal-overlay" onClick={() => setActive(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setActive(null)} aria-label="Close">
              ✕
            </button>
            <img src={selected.image} alt={selected.alt} />
          </div>
        </div>
      )}
    </section>
  )
}
