import { motion, useReducedMotion } from 'framer-motion'
import { Code2, Globe2, Server } from 'lucide-react'
import HoloAboutShowcase from '../components/about/HoloAboutShowcase'
import { useLanguage } from '../hooks/useLanguage'
import '../components/about/about-hologram.css'

const rowIcons = [Code2, Globe2, Server]

export default function About() {
  const reduceMotion = useReducedMotion()
  const { t, dict } = useLanguage()
  const rows = dict.about.rows

  const fadeUp = {
    initial: reduceMotion ? false : { opacity: 0, y: 20 },
    whileInView: reduceMotion ? undefined : { opacity: 1, y: 0 },
    viewport: { once: true, amount: 'some' },
  }

  const rowDelays = [0, 0.12, 0.24]

  return (
    <section id="about" className="about-holo-section">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-6 py-20 lg:grid-cols-12 lg:gap-10 lg:py-28">
        {/* ===== LEFT: editorial + numbered rows ===== */}
        <motion.div className="lg:col-span-6" {...fadeUp}>
          <div className="about-holo-left">
            <p className="about-holo-eyebrow">
              <span className="dot" aria-hidden="true" />
              {t('about.eyebrow')}
            </p>

            <h2 className="about-holo-heading">
              {t('about.headingPrefix')}{' '}
              <span className="grad">{t('about.headingHighlight')}</span>
            </h2>

            <p className="about-holo-intro">{t('about.intro')}</p>

            <div className="about-holo-rows divide-y divide-cyan-400/15 border-t border-b border-cyan-400/15">
              {rows.map((r, i) => {
                const Icon = rowIcons[i] || Code2
                return (
                  <motion.div
                    key={r.index}
                    className="about-holo-row relative py-5"
                    initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                    whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={reduceMotion ? undefined : { duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: rowDelays[i] }}
                  >
                    {/* vertical gradient divider that draws top-to-bottom on reveal */}
                    <motion.span
                      className="about-holo-row-divider"
                      initial={reduceMotion ? false : { scaleY: 0 }}
                      whileInView={reduceMotion ? undefined : { scaleY: 1 }}
                      viewport={{ once: true, amount: 'some' }}
                      transition={reduceMotion ? undefined : { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: rowDelays[i] + 0.1 }}
                      aria-hidden="true"
                    />

                    <div className="about-holo-row-head">
                      <motion.span
                        className="about-holo-row-num"
                        initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                        whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 'some' }}
                        transition={reduceMotion ? undefined : { duration: 0.5, delay: rowDelays[i] + 0.15 }}
                      >
                        {r.index}
                      </motion.span>
                      <span className="about-holo-row-icon">
                        <Icon size={18} />
                      </span>
                    </div>

                    <p className="about-holo-row-label">{r.label}</p>
                    <h3 className="about-holo-row-title">{r.title}</h3>
                    <p className="about-holo-row-text">{r.text}</p>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </motion.div>

        {/* ===== RIGHT: 3D holographic stage ===== */}
        <motion.div
          className="lg:col-span-6"
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={reduceMotion ? undefined : { duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <HoloAboutShowcase />
        </motion.div>
      </div>
    </section>
  )
}