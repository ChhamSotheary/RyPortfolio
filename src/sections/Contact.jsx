import { useState, useEffect } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  Mail,
  Send,
  AtSign,
  Code2,
  ArrowUpRight,
  ArrowRight,
  Lock,
  Copy,
  Check,
  Clock,
} from 'lucide-react'
import GhostText from '../components/GhostText'
import { useLanguage } from '../hooks/useLanguage'

const EMAIL = 'chhamsotheary99@gmail.com'

const contactMethods = [
  {
    key: 'email',
    value: EMAIL,
    href: `mailto:${EMAIL}`,
    Icon: Mail,
    copyable: true,
  },
  {
    key: 'telegram',
    value: 't.me/sothearychham20',
    href: 'https://t.me/sothearychham20',
    Icon: Send,
  },
  {
    key: 'linkedin',
    value: 'chham-sotheary',
    href: 'https://www.linkedin.com/in/chham-sotheary-187341405/',
    Icon: AtSign,
  },
  {
    key: 'github',
    value: 'ChhamSotheary',
    href: 'https://github.com/ChhamSotheary',
    Icon: Code2,
  },
]

const easeOut = [0.22, 1, 0.36, 1]

export default function Contact() {
  const reduceMotion = useReducedMotion()
  const { t } = useLanguage()
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | error | sending | sent
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (status !== 'sending') return undefined
    const t = window.setTimeout(() => setStatus('sent'), 900)
    return () => window.clearTimeout(t)
  }, [status])

  const copyEmail = async (e) => {
    e.preventDefault()
    e.stopPropagation()
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  const validate = () => {
    const nextErrors = {}
    if (!form.name.trim()) nextErrors.name = t('contact.errors.nameRequired')
    if (!form.email.trim()) nextErrors.email = t('contact.errors.emailRequired')
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = t('contact.errors.emailInvalid')
    }
    if (!form.message.trim()) nextErrors.message = t('contact.errors.messageRequired')
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleFieldChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev }
        delete copy[field]
        return copy
      })
    }
    if (status === 'error' || status === 'sent') {
      setStatus('idle')
    }
  }

  const submit = (ev) => {
    ev.preventDefault()
    if (!validate()) {
      setStatus('error')
      return
    }
    setStatus('sending')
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
      id="contact"
      className="contact-section section relative overflow-x-clip bg-transparent"
    >
      <div className="relative z-[1] mx-auto w-full max-w-6xl px-6">
        <GhostText word="HELLO" />

        {/* Header */}
        <motion.div {...reveal(0)} className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-indigo-400/25 bg-indigo-500/10 px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-indigo-300">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="contact-pulse-dot absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 motion-safe:animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            {t('contact.available')}
          </span>

          <p className="mt-5 font-mono text-xs uppercase tracking-[0.2em] text-slate-400">
            {t('contact.eyebrow')}
          </p>

          <h2 className="mt-3 font-heading text-3xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl">
            {t('contact.titlePrefix')}{' '}
            <span className="bg-gradient-to-r from-[#818CF8] via-[#A78BFA] to-[#6366F1] bg-clip-text text-transparent">
              {t('contact.titleHighlight')}
            </span>
          </h2>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300/85">
            {t('contact.subtitle')}
          </p>
        </motion.div>

        {/* Split grid with subtle breathing radial aura */}
        <div className="relative mt-12 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <motion.div
            aria-hidden="true"
            className="contact-aura pointer-events-none absolute -inset-x-6 -top-8 bottom-0 -z-10 rounded-3xl bg-[radial-gradient(ellipse_at_35%_35%,rgba(99,102,241,0.14),transparent_60%),radial-gradient(ellipse_at_75%_65%,rgba(139,92,246,0.12),transparent_60%)] blur-3xl"
            animate={
              reduceMotion
                ? undefined
                : {
                    opacity: [0.45, 0.78, 0.45],
                    scale: [0.98, 1.02, 0.98],
                  }
            }
            transition={
              reduceMotion
                ? undefined
                : { duration: 7, repeat: Infinity, ease: 'easeInOut' }
            }
          />

          {/* LEFT: Direct Contact card + compact response-time note */}
          <motion.div {...reveal(0.08)} className="flex flex-col gap-4 lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-indigo-400/20 bg-gradient-to-b from-[#11172E]/85 to-[#090D1D]/95 p-6 shadow-[0_24px_80px_-24px_rgba(99,102,241,0.3),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-xl">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.22),transparent_70%)] blur-2xl"
              />

              <h3 className="relative font-mono text-xs font-semibold uppercase tracking-[0.2em] text-indigo-300">
                {t('contact.directTitle')}
              </h3>

              <div className="relative mt-4 divide-y divide-white/[0.08]">
                {contactMethods.map((method, idx) => {
                  const Icon = method.Icon
                  const label = t(`contact.methods.${method.key}`)
                  return (
                    <motion.div
                      key={method.key}
                      {...reveal(0.12 + idx * 0.06)}
                      whileHover={reduceMotion ? undefined : { x: 4 }}
                      transition={{ duration: 0.2, ease: easeOut }}
                      className="group flex items-center gap-3 py-3.5 transition-colors first:pt-1 last:pb-1"
                    >
                      <a
                        href={method.href}
                        target={method.copyable ? undefined : '_blank'}
                        rel={method.copyable ? undefined : 'noreferrer noopener'}
                        className="flex min-w-0 flex-1 items-center gap-3.5 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#090D1D]"
                      >
                        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-indigo-400/25 bg-indigo-500/10 text-indigo-300 transition-colors duration-200 group-hover:border-indigo-400/50 group-hover:bg-indigo-500/20 group-hover:text-white motion-reduce:transition-none">
                          <Icon size={18} aria-hidden="true" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-slate-400">
                            {label}
                          </span>
                          <span className="block truncate text-sm font-medium text-slate-100 transition-colors group-hover:text-white">
                            {method.value}
                          </span>
                        </span>
                        <ArrowUpRight
                          size={16}
                          className="shrink-0 text-slate-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-indigo-300 motion-reduce:transition-none"
                          aria-hidden="true"
                        />
                      </a>

                      {method.copyable && (
                        <button
                          type="button"
                          onClick={copyEmail}
                          className="inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-indigo-400/45 hover:bg-indigo-500/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#090D1D] motion-reduce:transition-none"
                          aria-label={copied ? t('contact.copiedAria') : t('contact.copyAria')}
                        >
                          {copied ? (
                            <Check size={14} className="text-emerald-400" aria-hidden="true" />
                          ) : (
                            <Copy size={14} aria-hidden="true" />
                          )}
                          <span>{copied ? t('contact.copied') : t('contact.copy')}</span>
                        </button>
                      )}
                    </motion.div>
                  )
                })}
              </div>
            </div>

            <div className="flex items-center gap-2.5 rounded-2xl border border-white/[0.08] bg-[#0B1022]/75 px-4 py-3 text-xs text-slate-300 backdrop-blur-md">
              <Clock size={15} className="shrink-0 text-indigo-300" aria-hidden="true" />
              <span>{t('contact.replyNote')}</span>
            </div>
          </motion.div>

          {/* RIGHT: Upgraded dark-glass form card */}
          <motion.div {...reveal(0.14)} className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-3xl border border-indigo-400/25 bg-gradient-to-b from-[#11172E]/88 to-[#090D1D]/95 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_28px_90px_-28px_rgba(99,102,241,0.32)] backdrop-blur-xl sm:p-8">
              <div className="flex items-center gap-3.5">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#6366F1] to-[#8B5CF6] text-white shadow-lg shadow-indigo-500/25">
                  <Send size={19} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <h3 className="font-heading text-base font-bold tracking-wider text-white sm:text-lg">
                    {t('contact.formTitle')}
                  </h3>
                  <p className="text-xs text-slate-400 sm:text-sm">
                    {t('contact.formDesc')}
                  </p>
                </div>
              </div>

              <form className="mt-6 flex flex-col gap-5" onSubmit={submit} noValidate>
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="c-name"
                    className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-300"
                  >
                    {t('contact.nameLabel')}
                  </label>
                  <input
                    id="c-name"
                    type="text"
                    placeholder={t('contact.namePlaceholder')}
                    value={form.name}
                    onChange={(e) => handleFieldChange('name', e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    className="min-h-11 w-full rounded-xl border border-white/10 bg-[#070B18]/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-all duration-200 hover:border-indigo-400/35 focus-visible:border-indigo-400 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-indigo-500/20 motion-reduce:transition-none"
                  />
                  {errors.name && (
                    <small className="text-xs font-medium text-rose-400">{errors.name}</small>
                  )}
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="c-email"
                    className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-300"
                  >
                    {t('contact.emailLabel')}
                  </label>
                  <input
                    id="c-email"
                    type="email"
                    placeholder={t('contact.emailPlaceholder')}
                    value={form.email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    className="min-h-11 w-full rounded-xl border border-white/10 bg-[#070B18]/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-all duration-200 hover:border-indigo-400/35 focus-visible:border-indigo-400 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-indigo-500/20 motion-reduce:transition-none"
                  />
                  {errors.email && (
                    <small className="text-xs font-medium text-rose-400">{errors.email}</small>
                  )}
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="c-message"
                    className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-300"
                  >
                    {t('contact.messageLabel')}
                  </label>
                  <textarea
                    id="c-message"
                    rows={5}
                    placeholder={t('contact.messagePlaceholder')}
                    value={form.message}
                    onChange={(e) => handleFieldChange('message', e.target.value)}
                    aria-invalid={Boolean(errors.message)}
                    className="min-h-[130px] w-full resize-y rounded-xl border border-white/10 bg-[#070B18]/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-all duration-200 hover:border-indigo-400/35 focus-visible:border-indigo-400 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-indigo-500/20 motion-reduce:transition-none"
                  />
                  {errors.message && (
                    <small className="text-xs font-medium text-rose-400">{errors.message}</small>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="group relative inline-flex min-h-12 w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-indigo-500/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#090D1D] disabled:cursor-not-allowed disabled:opacity-75 disabled:hover:translate-y-0 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                >
                  <span
                    aria-hidden="true"
                    className="contact-sheen pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full motion-reduce:hidden"
                  />
                  <span className="relative">
                    {status === 'sending' ? t('contact.sending') : t('contact.sendMessage')}
                  </span>
                  {status !== 'sending' && (
                    <>
                      <Send size={16} className="relative" aria-hidden="true" />
                      <ArrowRight
                        size={16}
                        className="relative transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
                        aria-hidden="true"
                      />
                    </>
                  )}
                </button>

                <p className="flex items-center justify-center gap-2 text-xs text-slate-400">
                  <Lock size={13} aria-hidden="true" />
                  <span>{t('contact.privacy')}</span>
                </p>

                <p
                  role="status"
                  aria-live="polite"
                  className={`text-center text-xs font-medium ${
                    status === 'sent'
                      ? 'text-emerald-400'
                      : status === 'error'
                        ? 'text-rose-400'
                        : status === 'sending'
                          ? 'text-indigo-300'
                          : 'text-slate-400'
                  }`}
                >
                  {status === 'sent'
                    ? t('contact.statusSent')
                    : status === 'error'
                      ? t('contact.statusError')
                      : status === 'sending'
                        ? t('contact.statusSending')
                        : t('contact.statusIdle')}
                </p>
              </form>
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (prefers-reduced-motion: reduce) {
          .contact-section *,
          .contact-aura,
          .contact-sheen,
          .contact-pulse-dot {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>
    </section>
  )
}
