import { useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import GhostText from '../components/GhostText'
import education from '../data/education'
import { useLanguage } from '../hooks/useLanguage'

const easeOut = [0.22, 1, 0.36, 1]

export default function Education() {
  const [openId, setOpenId] = useState(null)
  const reduceMotion = useReducedMotion()
  const frameRef = useRef(null)
  const { t, dict } = useLanguage()

  const toggle = (id) => setOpenId((current) => (current === id ? null : id))

  const handleTilt = (event) => {
    const el = frameRef.current
    if (!el || reduceMotion || window.matchMedia('(pointer: coarse)').matches) return
    const rect = el.getBoundingClientRect()
    const px = (event.clientX - rect.left) / rect.width - 0.5
    const py = (event.clientY - rect.top) / rect.height - 0.5
    el.style.transform = `perspective(900px) rotateY(${px * 6}deg) rotateX(${-py * 6}deg)`
  }

  const resetTilt = () => {
    if (frameRef.current) frameRef.current.style.transform = ''
  }

  const reveal = (delay = 0) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 'some' },
          transition: { duration: 0.55, ease: easeOut, delay },
        }

  return (
    <section
      id="education"
      className="education-page section relative overflow-x-clip bg-transparent"
    >
      <div className="relative z-[1] mx-auto grid w-full max-w-6xl grid-cols-1 items-start gap-10 px-6 py-20 lg:grid-cols-12 lg:gap-14">
        <GhostText word="EDUCATION" />

        {/* Left column: Header + Education cards */}
        <div className="space-y-5 lg:col-span-7">
          <motion.div {...reveal(0)} className="mb-6">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-indigo-300">
              {t('education.eyebrow')}
            </p>
            <h2 className="mt-2.5 inline-flex items-center gap-2.5 font-heading text-3xl font-bold tracking-tight text-white sm:text-5xl">
              <span>{t('education.title')}</span>
              <span
                className="inline-block h-2 w-2 rounded-full bg-gradient-to-br from-[#6366F1] to-[#8B5CF6]"
                aria-hidden="true"
              />
            </h2>
            <motion.span
              aria-hidden="true"
              initial={reduceMotion ? false : { scaleX: 0 }}
              whileInView={reduceMotion ? undefined : { scaleX: 1 }}
              viewport={{ once: true, amount: 'some' }}
              transition={
                reduceMotion ? undefined : { duration: 0.6, ease: easeOut, delay: 0.1 }
              }
              className="mt-4 block h-0.5 w-full max-w-[16rem] origin-left rounded-full bg-gradient-to-r from-[#6366F1] to-[#8B5CF6]"
            />
          </motion.div>

          <ol className="space-y-5">
            {education.map((item, idx) => {
              const expanded = openId === item.id
              const loc = dict.education.items[item.id] || {}
              const institution = loc.institution || item.institution
              const level = loc.level || item.level
              const program = loc.program || item.program
              const status = loc.status || item.status
              const period = loc.period || item.period
              const description = loc.description || item.description
              const viewDetails = loc.viewDetails || item.viewDetails
              return (
                <motion.li
                  key={item.id}
                  {...reveal(0.06 + idx * 0.06)}
                  whileHover={reduceMotion ? undefined : { y: -2 }}
                  transition={{ duration: 0.25, ease: easeOut }}
                  className={`rounded-2xl border bg-[#0B1022]/75 p-4 backdrop-blur-md transition-colors duration-300 hover:border-indigo-400/40 hover:shadow-[0_16px_44px_-16px_rgba(99,102,241,0.3)] sm:p-5 motion-reduce:transition-none ${
                    item.current
                      ? 'border-indigo-400/25 shadow-[0_12px_36px_-18px_rgba(99,102,241,0.28)]'
                      : 'border-white/[0.08]'
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <h3 className="font-heading text-base font-semibold leading-snug text-white sm:text-lg">
                        {institution}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-indigo-300/90 sm:text-sm">
                        {level}
                        {program ? ` — ${program}` : ''}
                      </p>
                      {status && (
                        <p className="mt-2 inline-flex items-center gap-2 rounded-full border border-indigo-400/25 bg-indigo-500/10 px-2.5 py-0.5 text-xs font-medium text-indigo-300/90 sm:text-sm">
                          <span
                            className="h-1.5 w-1.5 rounded-full bg-indigo-400 shadow-[0_0_8px_rgba(129,140,248,0.8)]"
                            aria-hidden="true"
                          />
                          {status}
                        </p>
                      )}
                    </div>

                    <div className="flex shrink-0 items-center gap-2.5">
                      <span className="font-mono text-xs font-medium text-indigo-300/90 sm:text-sm">
                        {period}
                      </span>
                      {viewDetails && (
                        <button
                          type="button"
                          onClick={() => toggle(item.id)}
                          aria-expanded={expanded}
                          aria-controls={`education-detail-${item.id}`}
                          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-indigo-400/30 bg-indigo-500/10 text-indigo-300 transition-colors hover:border-indigo-400/60 hover:bg-indigo-500/20 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1022] motion-reduce:transition-none"
                        >
                          <ChevronDown
                            size={16}
                            className={`transition-transform duration-300 motion-reduce:transition-none ${
                              expanded ? 'rotate-180' : ''
                            }`}
                            aria-hidden="true"
                          />
                          <span className="sr-only">
                            {expanded
                              ? `${t('education.hideDetailsLabel')} ${institution}`
                              : `${t('education.viewDetailsLabel')} ${institution}`}
                          </span>
                        </button>
                      )}
                    </div>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                    {description}
                  </p>

                  {viewDetails && (
                    <motion.div
                      id={`education-detail-${item.id}`}
                      initial={false}
                      animate={{
                        height: expanded ? 'auto' : 0,
                        opacity: expanded ? 1 : 0,
                      }}
                      transition={{
                        duration: reduceMotion ? 0 : 0.3,
                        ease: easeOut,
                      }}
                      className="overflow-hidden"
                    >
                      <div className="pt-3.5">
                        <p className="border-l-2 border-indigo-400/45 pl-3.5 text-sm leading-relaxed text-slate-300/90 sm:text-[15px]">
                          {viewDetails}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </motion.li>
              )
            })}
          </ol>
        </div>

        {/* Right column: Sticky graduation portrait card */}
        <div className="lg:sticky lg:top-24 lg:col-span-5">
          <motion.div {...reveal(0.14)} className="relative">
            <motion.div
              aria-hidden="true"
              className="education-aura pointer-events-none absolute -inset-5 -z-10 rounded-3xl bg-[radial-gradient(circle_at_50%_35%,rgba(99,102,241,0.26),rgba(139,92,246,0.12)_50%,transparent_75%)] blur-2xl"
              animate={
                reduceMotion
                  ? undefined
                  : {
                      opacity: [0.45, 0.78, 0.45],
                      scale: [0.97, 1.03, 0.97],
                    }
              }
              transition={
                reduceMotion
                  ? undefined
                  : { duration: 6, repeat: Infinity, ease: 'easeInOut' }
              }
            />

            <div
              ref={frameRef}
              onMouseMove={handleTilt}
              onMouseLeave={resetTilt}
              className="group relative aspect-[4/5] overflow-hidden rounded-3xl border border-indigo-400/20 bg-[#0B1022] shadow-[0_24px_70px_-24px_rgba(99,102,241,0.35)] transition-colors duration-300 hover:border-indigo-400/40 motion-reduce:transition-none"
            >
              <img
                src={`${import.meta.env.BASE_URL}images/nortonimage.png`}
                alt={t('education.portraitAlt')}
                className="education-img h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                width={1200}
                height={1200}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090B16]/75 via-transparent to-indigo-500/10"
              />
            </div>

            <p className="mt-3 flex items-center gap-2 font-mono text-xs text-slate-400 sm:text-sm">
              <span
                className="h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400"
                aria-hidden="true"
              />
              <span>{t('education.caption')}</span>
            </p>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (prefers-reduced-motion: reduce) {
          .education-page *,
          .education-aura {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>
    </section>
  )
}
