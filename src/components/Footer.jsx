import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUp, ArrowUpRight, Check, Copy, MapPin } from 'lucide-react'

const links = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'contact', label: 'Contact' },
]

const socials = [
  {
    label: 'GitHub',
    href: 'https://github.com/ChhamSotheary',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/chham-sotheary-187341405/',
  },
  {
    label: 'Telegram',
    href: 'https://t.me/sothearychham20',
  },
]

const EMAIL = 'chhamsotheary99@gmail.com'

const easeOut = [0.22, 1, 0.36, 1]

export default function Footer() {
  const reduceMotion = useReducedMotion()
  const [copied, setCopied] = useState(false)
  const [activeId, setActiveId] = useState(null)
  const [hoveredId, setHoveredId] = useState(null)
  const [focusedId, setFocusedId] = useState(null)

  const indicatorId = hoveredId ?? focusedId ?? activeId

  const scrollTo = (id) => {
    setActiveId(id)
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({
        behavior: reduceMotion ? 'auto' : 'smooth',
        block: 'start',
      })
    }
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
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
    <footer
      id="site-footer"
      className="footer relative overflow-x-clip bg-[#090B16] text-slate-300"
    >
      {/* Seamless #090B16 top fade into centered indigo-to-violet divider with subtle animated sheen pulse */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#090B16] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none relative mx-auto h-px max-w-4xl overflow-hidden"
      >
        <div className="h-full w-full bg-[linear-gradient(90deg,transparent,rgba(99,102,241,0.45),rgba(139,92,246,0.5),rgba(99,102,241,0.45),transparent)]" />
        <motion.div
          aria-hidden="true"
          className="footer-divider-pulse absolute inset-0 bg-[linear-gradient(90deg,transparent,rgba(167,139,250,0.85),transparent)]"
          animate={
            reduceMotion
              ? undefined
              : {
                  opacity: [0.25, 0.85, 0.25],
                }
          }
          transition={
            reduceMotion
              ? undefined
              : { duration: 4.5, repeat: Infinity, ease: 'easeInOut' }
          }
        />
      </div>

      <div className="relative mx-auto w-full max-w-6xl px-6 py-16">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left column: Headline, clean inline nav links, social pills */}
          <div className="flex flex-col gap-6 lg:col-span-7">
            <motion.h2
              {...reveal(0)}
              className="max-w-2xl font-heading text-3xl font-bold leading-[1.15] tracking-tight text-white sm:text-4xl lg:text-[2.65rem]"
            >
              Let&apos;s build something{' '}
              <span className="bg-gradient-to-r from-[#818CF8] via-[#A78BFA] to-[#6366F1] bg-clip-text text-transparent">
                reliable together.
              </span>
            </motion.h2>

            <nav aria-label="Footer navigation">
              <ul
                className="flex flex-wrap items-center gap-x-7 gap-y-3"
                onMouseLeave={() => setHoveredId(null)}
              >
                {links.map((link, idx) => {
                  const isHighlighted = indicatorId === link.id
                  return (
                    <motion.li
                      key={link.id}
                      {...reveal(0.06 + idx * 0.04)}
                    >
                      <a
                        href={`#${link.id}`}
                        onClick={(e) => {
                          e.preventDefault()
                          scrollTo(link.id)
                        }}
                        onMouseEnter={() => setHoveredId(link.id)}
                        onFocus={() => setFocusedId(link.id)}
                        onBlur={() =>
                          setFocusedId((prev) =>
                            prev === link.id ? null : prev
                          )
                        }
                        aria-current={activeId === link.id ? 'page' : undefined}
                        className="relative inline-flex min-h-10 items-center py-1.5 text-sm font-medium text-slate-300 transition-colors duration-200 hover:text-white focus-visible:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#090B16] motion-reduce:transition-none"
                      >
                        <span>{link.label}</span>
                        {isHighlighted && (
                          <motion.span
                            layoutId="footer-nav-underline"
                            aria-hidden="true"
                            transition={
                              reduceMotion
                                ? { duration: 0 }
                                : {
                                    type: 'spring',
                                    stiffness: 420,
                                    damping: 32,
                                  }
                            }
                            className="pointer-events-none absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#6366F1] via-[#8B5CF6] to-[#A78BFA] shadow-[0_0_10px_rgba(139,92,246,0.75)]"
                          />
                        )}
                      </a>
                    </motion.li>
                  )
                })}
              </ul>
            </nav>

            <ul
              aria-label="Social links"
              className="flex flex-wrap items-center gap-3.5"
            >
              {socials.map((social, idx) => (
                <motion.li
                  key={social.label}
                  {...reveal(0.18 + idx * 0.06)}
                >
                  <motion.a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    whileHover={reduceMotion ? undefined : { y: -2 }}
                    transition={{ duration: 0.2, ease: easeOut }}
                    className="group inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-5 py-2.5 text-xs font-medium text-slate-300 backdrop-blur-sm transition-colors duration-300 hover:border-indigo-400/45 hover:bg-white/[0.07] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#090B16] motion-reduce:transition-none"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight
                      size={14}
                      className="text-slate-400 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-indigo-300 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
                      aria-hidden="true"
                    />
                  </motion.a>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Right column: Elevated glass-morphic contact dock with breathing aura */}
          <motion.div {...reveal(0.16)} className="relative lg:col-span-5">
            <motion.div
              aria-hidden="true"
              className="footer-aura pointer-events-none absolute -inset-5 rounded-3xl bg-[radial-gradient(circle_at_50%_20%,rgba(99,102,241,0.22),rgba(139,92,246,0.12)_45%,transparent_72%)] blur-2xl"
              animate={
                reduceMotion
                  ? undefined
                  : {
                      opacity: [0.35, 0.7, 0.35],
                      scale: [0.98, 1.03, 0.98],
                    }
              }
              transition={
                reduceMotion
                  ? undefined
                  : { duration: 6, repeat: Infinity, ease: 'easeInOut' }
              }
            />
            <div className="relative rounded-3xl border border-indigo-400/20 bg-gradient-to-b from-[#11172E]/85 to-[#090D1D]/95 p-6 shadow-[0_24px_80px_-24px_rgba(99,102,241,0.35)] backdrop-blur-xl transition-all duration-300 hover:border-indigo-400/40 hover:shadow-[0_24px_80px_-18px_rgba(99,102,241,0.45)] sm:p-7 motion-reduce:transition-none">
              <div className="flex items-center gap-3.5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-[#6366F1] via-[#7C3AED] to-[#8B5CF6] font-mono text-sm font-bold text-white shadow-inner shadow-white/20">
                  CS
                </span>
                <div className="min-w-0">
                  <p className="truncate font-heading text-sm font-semibold tracking-wide text-white">
                    CHHAM SOTHEARY
                  </p>
                  <p className="truncate text-xs text-slate-400">
                    Backend / Web Dev • Norton University
                  </p>
                </div>
              </div>

              <div className="mt-4 mb-4 h-px w-full bg-gradient-to-r from-transparent via-indigo-400/35 to-transparent" />

              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                Contact me
              </p>

              <div className="mt-2.5 flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-white/[0.03] px-3.5 py-2.5">
                <a
                  href={`mailto:${EMAIL}`}
                  className="min-w-0 truncate font-mono text-xs text-slate-200 transition-colors hover:text-indigo-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 motion-reduce:transition-none"
                >
                  {EMAIL}
                </a>
                <motion.button
                  type="button"
                  onClick={copyEmail}
                  whileTap={reduceMotion ? undefined : { scale: 0.95 }}
                  className="inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-indigo-400/45 hover:bg-indigo-500/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#090D1D] motion-reduce:transition-none"
                  aria-label={copied ? 'Email copied' : 'Copy email address'}
                >
                  <motion.span
                    key={copied ? 'copied' : 'copy'}
                    initial={
                      reduceMotion ? false : { scale: 0.85, opacity: 0.6 }
                    }
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.2, ease: easeOut }}
                    className="inline-flex items-center gap-1.5"
                  >
                    {copied ? (
                      <Check
                        size={14}
                        className="text-emerald-400"
                        aria-hidden="true"
                      />
                    ) : (
                      <Copy size={14} aria-hidden="true" />
                    )}
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </motion.span>
                </motion.button>
              </div>

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault()
                  scrollTo('contact')
                }}
                className="group relative mt-5 inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-indigo-500/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#090D1D] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                <span
                  aria-hidden="true"
                  className="footer-sheen pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full motion-reduce:hidden"
                />
                <span className="relative">Send a Message</span>
                <ArrowUpRight
                  size={16}
                  className="relative transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
                  aria-hidden="true"
                />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Grounded Bottom Bar */}
        <motion.div
          {...reveal(0.24)}
          className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/[0.08] py-5 text-xs text-slate-400 sm:flex-row"
        >
          <p className="flex items-center gap-2">
            <MapPin size={14} className="text-indigo-400/80" aria-hidden="true" />
            <span>Phnom Penh, Cambodia</span>
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <p>© 2027 CHHAM SOTHEARY. All rights reserved.</p>
            <motion.button
              type="button"
              onClick={() =>
                window.scrollTo({
                  top: 0,
                  behavior: reduceMotion ? 'auto' : 'smooth',
                })
              }
              whileHover={reduceMotion ? undefined : { y: -2 }}
              transition={{ duration: 0.2, ease: easeOut }}
              className="group inline-flex min-h-10 items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-slate-300 transition-colors duration-300 hover:border-indigo-400/40 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#090B16] motion-reduce:transition-none"
            >
              <span>Back to Top</span>
              <ArrowUp
                size={14}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0"
                aria-hidden="true"
              />
            </motion.button>
          </div>
        </motion.div>
      </div>

      <style>{`
        @media (prefers-reduced-motion: reduce) {
          .footer *,
          .footer-divider-pulse,
          .footer-aura,
          .footer-sheen {
            animation: none !important;
            transition: none !important;
            transform: none !important;
          }
        }
      `}</style>
    </footer>
  )
}
