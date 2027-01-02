import { motion, useReducedMotion } from 'framer-motion'
import { Code2, Globe2, Server } from 'lucide-react'
import HoloAboutShowcase from '../components/about/HoloAboutShowcase'
import '../components/about/about-hologram.css'

const rows = [
  {
    index: '01',
    label: 'WHO I AM',
    title: 'Student & Aspiring Developer',
    text: 'A student and aspiring frontend developer who enjoys learning programming and creating websites.',
    Icon: Code2,
  },
  {
    index: '02',
    label: 'WHAT I DO',
    title: 'Web Interfaces',
    text: 'Build responsive and user-friendly web interfaces using modern frontend technologies.',
    Icon: Globe2,
  },
  {
    index: '03',
    label: "WHAT I'M LEARNING",
    title: 'Backend & Full-Stack Path',
    text: 'Focusing on backend fundamentals, APIs, and databases now, with the goal of becoming a complete web developer.',
    Icon: Server,
  },
]

export default function About() {
  const reduceMotion = useReducedMotion()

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
              ABOUT • 2024–2027
            </p>

            <h2 className="about-holo-heading">
              Passionate About Building for the{' '}
              <span className="grad">Web.</span>
            </h2>

            <p className="about-holo-intro">
              I&apos;m currently developing my knowledge of programming, frontend development, databases,
              networking, and system administration. I enjoy building websites, exploring new
              technologies, and improving my development skills through practical projects.
            </p>

            <div className="about-holo-rows divide-y divide-cyan-400/15 border-t border-b border-cyan-400/15">
              {rows.map((r, i) => {
                const Icon = r.Icon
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