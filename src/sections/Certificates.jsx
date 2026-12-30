import { useState, useEffect } from 'react'
import SectionHeading from '../components/SectionHeading'
import certificates from '../data/certificates'
import '../styles/certificates.css'

export default function Certificates() {
  const [active, setActive] = useState(null)
  const selected = certificates.find((c) => c.id === active)

  useEffect(() => {
    if (!active) return
    const onKey = (e) => {
      if (e.key === 'Escape') setActive(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active])

  const categoryTint = (cat) => {
    if (cat === 'Programming') return 'tint-indigo'
    if (cat === 'Development') return 'tint-violet'
    return 'tint-emerald'
  }

  return (
    <section id="certificates" className="certificates-page section">
      <div className="container">
        <SectionHeading
          eyebrow="LEARNING MILESTONES"
          title="Certificates & Achievements"
          description="04 Certificates Earned"
        />
        <div className="cert-grid">
          {certificates.map((c) => (
            <div key={c.id} className="cert-card reveal">
              <div className="cert-thumb-frame">
                <button
                  className="cert-thumb-btn"
                  onClick={() => setActive(c.id)}
                  aria-label={`View ${c.title}`}
                >
                  <img src={c.image} alt={c.alt} loading="lazy" onError={(e) => { e.currentTarget.style.display = 'none' }} />
                </button>
              </div>
              <div className="cert-body">
                <span className={`cert-category ${categoryTint(c.category)}`}>
                  {c.category.toUpperCase()}
                </span>
                <h3>{c.title}</h3>
                <p className="cert-org">{c.organization}</p>
                <p className="cert-date">{c.date}</p>
                {c.credentialUrl && c.credentialUrl.startsWith('http') && (
                  <a
                    className="btn btn-cert-view"
                    href={c.credentialUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View Certificate
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
      {selected && (
        <div
          className="cert-modal-backdrop"
          onClick={() => setActive(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
        >
          <div className="cert-modal-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="cert-modal-header">
              <div className="cert-modal-info">
                <h3>{selected.title}</h3>
                <p className="cert-modal-meta">
                  {selected.organization} · {selected.date}
                </p>
              </div>
              <button
                className="cert-modal-close"
                onClick={() => setActive(null)}
                aria-label="Close"
              >
                ×
              </button>
            </div>
            <div className="cert-modal-body">
              <img src={selected.image} alt={selected.alt} onError={(e) => { e.currentTarget.style.display = 'none' }} />
            </div>
            {selected.credentialUrl && selected.credentialUrl.startsWith('http') && (
              <div className="cert-modal-footer">
                <a
                  className="btn btn-cert-action"
                  href={selected.credentialUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Open Original
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  )
}
