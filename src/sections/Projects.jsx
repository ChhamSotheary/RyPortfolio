import { ExternalLink } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import SectionHeading from '../components/SectionHeading'
import GhostText from '../components/GhostText'
import projects from '../data/projects'
import '../styles/projects.css'

export default function Projects() {
  const reduceMotion = useReducedMotion()

  return (
    <section id="projects" className="projects-page section">
      <div className="container section-grid">
        <GhostText word="WORK" />
        <div className="section-glow" aria-hidden="true" />
        <SectionHeading
          eyebrow="THINGS I'VE BEEN BUILDING"
          title="Featured Projects"
          description="A small selection of projects I've built and am continuing to develop."
        />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {projects.map((p, i) => (
            <motion.div
              key={p.id}
              className="group project-card flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0D1324]/85 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-indigo-400/40 hover:shadow-[0_20px_50px_rgba(79,70,229,0.16)]"
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={
                reduceMotion
                  ? undefined
                  : { duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: i * 0.08 }
              }
            >
              <div className="project-thumb relative aspect-[16/10] w-full overflow-hidden bg-[#0B1020]">
                {p.status ? (
                  <>
                    <div className="project-preview-coming project-blueprint" aria-hidden="true">
                      <div className="project-shimmer" aria-hidden="true" />
                    </div>
                    <span className="coming-soon-badge">{p.status}</span>
                  </>
                ) : (
                  <>
                    <img
                      src={p.image}
                      alt={p.alt}
                      loading="lazy"
                      draggable={false}
                      onError={(e) => { e.currentTarget.style.display = 'none' }}
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="project-vignette" aria-hidden="true" />
                  </>
                )}
              </div>
              <div className="flex flex-1 flex-col gap-3 p-5">
                <span className="font-mono text-[11px] tracking-[0.2em] text-indigo-300/85 uppercase">
                  {p.number ? `PROJECT ${p.number}` : ''}
                </span>
                <h3 className="text-lg font-bold leading-snug text-white">{p.title}</h3>
                <p className="text-sm leading-relaxed text-slate-300/80">{p.description}</p>
                <div className="flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs font-medium text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-auto flex flex-wrap items-center gap-3 pt-2">
                  {p.liveUrl ? (
                    <a
                      className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-indigo-500 to-violet-500 px-4 py-2 text-sm font-semibold text-white transition-transform duration-200 hover:-translate-y-0.5"
                      href={p.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <span className="group/link inline-flex items-center gap-1.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        Live Demo
                      </span>
                      <ExternalLink size={14} />
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-semibold text-slate-400">
                      In Progress
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
