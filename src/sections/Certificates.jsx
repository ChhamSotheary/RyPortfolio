import { useState, useEffect } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ExternalLink, FileText, X } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import GhostText from '../components/GhostText'
import certificates from '../data/certificates'
import { useLanguage } from '../hooks/useLanguage'
import '../styles/certificates.css'

export default function Certificates() {
  const [active, setActive] = useState(null)
  const reduceMotion = useReducedMotion()
  const { t, dict } = useLanguage()
  const selected = certificates.find((c) => c.id === active)
  const selectedLoc = selected ? dict.certificates.items[selected.id] || {} : {}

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

  const isPdf = (c) => c.isPdf || (c.image || '').toLowerCase().endsWith('.pdf')

  const hasExternalLink = (c) => {
    const url = c.credentialUrl
    return Boolean(url) && (url.startsWith('http') || url.startsWith('/'))
  }

  const cardVariants = {
    hidden: reduceMotion ? false : { opacity: 0, y: 16 },
    visible: (i) =>
      reduceMotion
        ? undefined
        : {
            opacity: 1,
            y: 0,
            transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: i * 0.07 },
          },
  }

  return (
    <section id="certificates" className="certificates-page section">
      <div className="container">
        <GhostText word="CERTS" />
        <SectionHeading
          eyebrow={t('certificates.eyebrow')}
          title={t('certificates.title')}
          description={t('certificates.description')}
        />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {certificates.map((c, i) => {
            const loc = dict.certificates.items[c.id] || {}
            const title = loc.title || c.title
            const category = loc.category || c.category
            const organization = loc.organization || c.organization
            const date = loc.date || c.date
            const alt = loc.alt || c.alt
            return (
            <motion.div
              key={c.id}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 'some' }}
              whileHover={reduceMotion ? undefined : { y: -1 }}
              className="group cert-card relative flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0D1324]/85 backdrop-blur-sm transition-colors duration-300 hover:border-indigo-400/40"
            >
              <div className="cert-thumb-frame relative aspect-[16/10] w-full overflow-hidden bg-[#0B1020]">
                <button
                  className="cert-thumb-btn group relative block h-full w-full"
                  onClick={() => setActive(c.id)}
                  aria-label={`${t('certificates.viewPrefix')} ${title}`}
                >
                  {isPdf(c) ? (
                    <span className="cert-pdf-tile flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#1b1140] via-[#0D1324] to-[#0B1020]">
                      <FileText size={28} className="text-indigo-300/80" />
                      <span className="font-mono text-[10px] tracking-[0.2em] text-indigo-200/70 uppercase">PDF</span>
                    </span>
                  ) : (
                    <>
                      <img
                        src={c.image}
                        alt={alt}
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                        onError={(e) => { e.currentTarget.style.display = 'none' }}
                      />
                      <span className="cert-vignette" aria-hidden="true" />
                    </>
                  )}
                  <span className="cert-sheensweep" aria-hidden="true" />
                </button>
              </div>
              <div className="flex flex-1 flex-col gap-1.5 p-5">
                <span className={`cert-category ${categoryTint(c.category)}`}>
                  {category.toUpperCase()}
                </span>
                <h3 className="text-base font-bold leading-snug text-white">{title}</h3>
                <p className="text-sm text-slate-300/80">{organization}</p>
                <p className="font-mono text-xs text-slate-400">{date}</p>
                {hasExternalLink(c) && (
                  <a
                    className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-indigo-300 hover:text-indigo-200"
                    href={c.credentialUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {t('certificates.viewCertificate')} <ExternalLink size={14} />
                  </a>
                )}
              </div>
            </motion.div>
            )
          })}
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            key="modal"
            className="cert-modal-backdrop"
            onClick={() => setActive(null)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label={selectedLoc.title || selected.title}
          >
            <motion.div
              className="cert-modal-dialog"
              onClick={(e) => e.stopPropagation()}
              initial={{ scale: 0.96, y: 12, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.96, y: 12, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="cert-modal-header">
                <div className="cert-modal-info">
                  <h3>{selectedLoc.title || selected.title}</h3>
                  <p className="cert-modal-meta">
                    {selectedLoc.organization || selected.organization} · {selectedLoc.date || selected.date}
                  </p>
                </div>
                <button
                  className="cert-modal-close"
                  onClick={() => setActive(null)}
                  aria-label={t('certificates.close')}
                >
                  <X size={18} />
                </button>
              </div>
              <div className="cert-modal-body">
                {isPdf(selected) ? (
                  <div className="cert-pdf-preview">
                    <FileText size={40} className="text-indigo-300/80" />
                    <p className="font-mono text-xs text-slate-300/80">
                      {selected.image.split('/').pop()}
                    </p>
                    {hasExternalLink(selected) && (
                      <a
                        className="btn btn-cert-action"
                        href={selected.credentialUrl}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {t('certificates.openPdf')} <ExternalLink size={14} />
                      </a>
                    )}
                  </div>
                ) : (
                  <img
                    src={selected.image}
                    alt={selectedLoc.alt || selected.alt}
                    onError={(e) => { e.currentTarget.style.display = 'none' }}
                  />
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
