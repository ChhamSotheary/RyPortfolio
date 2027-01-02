import { useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import GhostText from '../components/GhostText'
import education from '../data/education'
import '../styles/education.css'

export default function Education() {
  const [openId, setOpenId] = useState(null)
  const reduceMotion = useReducedMotion()
  const frameRef = useRef(null)

  const toggle = (id) => setOpenId((current) => (current === id ? null : id))

  const handleTilt = (event) => {
    const el = frameRef.current
    if (!el || reduceMotion || window.matchMedia('(pointer: coarse)').matches) return
    const rect = el.getBoundingClientRect()
    const px = (event.clientX - rect.left) / rect.width - 0.5
    const py = (event.clientY - rect.top) / rect.height - 0.5
    el.style.transform = `perspective(800px) rotateY(${px * 8}deg) rotateX(${-py * 8}deg)`
  }

  const resetTilt = () => {
    if (frameRef.current) frameRef.current.style.transform = ''
  }

  const heading = {
    hidden: { scaleX: 0 },
    visible: { scaleX: 1, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
  }

  const rowVariants = {
    hidden: { opacity: 0, y: 14 },
    visible: (i) =>
      reduceMotion
        ? undefined
        : {
            opacity: 1,
            y: 0,
            transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: i * 0.06 },
          },
  }

  const frameVariants = {
    hidden: { opacity: 0, scale: 0.98 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
  }

  return (
    <section id="education" className="education-page section">
      <div className="container education-container">
        <GhostText word="EDUCATION" />
        <div className="section-glow" aria-hidden="true" />

        <div className="education-grid grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="education-copy lg:col-span-6">
            <p className="education-eyebrow">MY JOURNEY</p>
            <h2 className="education-title">
              Education<span className="education-title-dot" aria-hidden="true" />
            </h2>
            <motion.span
              className="education-rule"
              aria-hidden="true"
              initial={reduceMotion ? false : 'hidden'}
              whileInView={reduceMotion ? undefined : 'visible'}
              viewport={{ once: true, amount: 0.4 }}
              variants={heading}
              style={{
                backgroundImage: 'linear-gradient(90deg, #6366F1, #8B5CF6)',
                ...(reduceMotion ? { transform: 'scaleX(1)' } : {}),
              }}
            />

            <ol className="education-list">
              {education.map((e, i) => {
                const expanded = openId === e.id
                return (
                  <li key={e.id} className="education-item">
                    <motion.div
                      className="education-row"
                      variants={rowVariants}
                      initial={reduceMotion ? false : 'hidden'}
                      whileInView={reduceMotion ? undefined : 'visible'}
                      viewport={{ once: true, amount: 'some' }}
                      custom={i}
                    >
                      <div className="education-row-head">
                        <div className="education-row-main">
                          <h3 className="education-institution">{e.institution}</h3>
                          <p className="education-level">
                            {e.level}
                            {e.program ? ` — ${e.program}` : ''}
                          </p>
                          {e.status && (
                            <p className="education-status">
                              <span className="education-dot" aria-hidden="true" />
                              {e.status}
                            </p>
                          )}
                        </div>
                        <div className="education-row-side">
                          <span className="education-period">{e.period}</span>
                          {e.viewDetails && (
                            <button
                              type="button"
                              className="education-toggle"
                              onClick={() => toggle(e.id)}
                              aria-expanded={expanded}
                              aria-controls={`education-detail-${e.id}`}
                            >
                              <ChevronDown
                                size={16}
                                className={`education-chevron ${expanded ? 'is-open' : ''}`}
                                aria-hidden="true"
                              />
                              <span className="sr-only">
                                {expanded ? 'Hide' : 'View'} details for {e.institution}
                              </span>
                            </button>
                          )}
                        </div>
                      </div>

                      <p className="education-desc">{e.description}</p>

                      {e.viewDetails && (
                        <motion.div
                          id={`education-detail-${e.id}`}
                          className="education-detail"
                          initial={false}
                          animate={{ height: expanded ? 'auto' : 0, opacity: expanded ? 1 : 0 }}
                          transition={{ duration: reduceMotion ? 0 : 0.32, ease: [0.22, 1, 0.36, 1] }}
                        >
                          <div className="education-detail-inner">
                            <p className="education-detail-text">{e.viewDetails}</p>
                          </div>
                        </motion.div>
                      )}
                    </motion.div>
                  </li>
                )
              })}
            </ol>
          </div>

          <div className="education-visual lg:col-span-6">
            <motion.div
              ref={frameRef}
              className="education-frame"
              onMouseMove={handleTilt}
              onMouseLeave={resetTilt}
              initial={reduceMotion ? false : 'hidden'}
              whileInView={reduceMotion ? undefined : 'visible'}
              viewport={{ once: true, amount: 0.3 }}
              variants={frameVariants}
            >
              <div className="education-frame-glow" aria-hidden="true" />
              <img
                src={`${import.meta.env.BASE_URL}images/nortonimage.png`}
                alt="Norton University"
                className="education-img"
                width={1200}
                height={1200}
              />
              <span className="education-vignette" aria-hidden="true" />
            </motion.div>
            <p className="education-caption">
              <span className="education-caption-dot" aria-hidden="true" />
              Norton University — CS degree, 2024–2028
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}