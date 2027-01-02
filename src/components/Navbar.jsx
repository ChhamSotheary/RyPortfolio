import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { useScrollSpy } from '../hooks/useScrollSpy'
import { useLanguage } from '../hooks/useLanguage'
import LanguageSwitcher from './LanguageSwitcher'

const linkIds = [
  'home',
  'about',
  'skills',
  'projects',
  'education',
  'certificates',
  'contact',
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const active = useScrollSpy(linkIds)
  const { t } = useLanguage()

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
        <div className="nav-actions">
          <LanguageSwitcher />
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
