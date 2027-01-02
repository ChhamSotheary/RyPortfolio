import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useScrollSpy } from '../hooks/useScrollSpy'
import { useLanguage } from '../hooks/useLanguage'

const linkIds = [
  'home',
  'about',
  'skills',
  'projects',
  'education',
  'certificates',
  'contact',
]

const languages = [
  { code: 'en', label: 'EN', ariaLabel: 'Switch to English' },
  { code: 'km', label: 'ខ្មែរ', ariaLabel: 'ប្តូរទៅភាសាខ្មែរ' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const active = useScrollSpy(linkIds)
  const { language, setLanguage, t } = useLanguage()
  const reduceMotion = useReducedMotion()

  const go = (id) => {
    setOpen(false)
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav className="navbar">
      <div className="container nav-inner">
        <button className="brand" onClick={() => go('home')}>
          <span className="brand-logo">CS</span>
          <span className="brand-name">{t('nav.brandName')}</span>
        </button>
        <ul className={`nav-links ${open ? 'open' : ''}`}>
          {linkIds.map((id) => (
            <li key={id}>
              <button
                className={`nav-link ${active === id ? 'active' : ''}`}
                onClick={() => go(id)}
              >
                {t(`nav.${id}`)}
              </button>
            </li>
          ))}
        </ul>
        <div className="nav-actions gap-2.5">
          <div
            role="group"
            aria-label={t('nav.languageLabel', 'Language switcher')}
            className="inline-flex shrink-0 items-center rounded-full border border-white/12 bg-[#0B1022]/85 p-1 backdrop-blur-md"
          >
            {languages.map((opt) => {
              const isActive = language === opt.code
              return (
                <motion.button
                  key={opt.code}
                  type="button"
                  onClick={() => setLanguage(opt.code)}
                  aria-pressed={isActive}
                  aria-label={opt.ariaLabel}
                  whileTap={reduceMotion ? undefined : { scale: 0.96 }}
                  className={`relative inline-flex items-center justify-center rounded-full px-3 py-1 text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#090B16] motion-reduce:transition-none ${
                    isActive
                      ? 'text-white'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navbar-lang-pill"
                      aria-hidden="true"
                      transition={
                        reduceMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 420, damping: 32 }
                      }
                      className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-r from-indigo-500/90 to-violet-500/90 shadow-[0_0_16px_rgba(99,102,241,0.45)]"
                    />
                  )}
                  <span className="relative z-[1]">{opt.label}</span>
                </motion.button>
              )
            })}
          </div>
          <button className="btn btn-primary nav-cta" onClick={() => go('contact')}>
            {t('nav.cta')}
          </button>
          <button
            className="menu-toggle"
            onClick={() => setOpen((v) => !v)}
            aria-label={t('nav.toggleMenu')}
            aria-expanded={open}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </nav>
  )
}
