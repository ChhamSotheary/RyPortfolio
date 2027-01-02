import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion'
import { Mail, MapPin, ArrowRight } from 'lucide-react'
import GhostText from '../components/GhostText'
import profile from '../data/profile'
import { useLanguage } from '../hooks/useLanguage'
import '../styles/hero.css'

const techBadges = [
  { name: 'React', icon: 'https://cdn.simpleicons.org/react/61DAFB' },
  { name: 'JavaScript', icon: 'https://cdn.simpleicons.org/javascript/F7DF1E' },
  { name: 'Bootstrap', icon: 'https://cdn.simpleicons.org/bootstrap/7952B3' },
]

const codeTokens = `\
<span class="kw">const</span> <span class="id">dev</span> <span class="punc">=</span> {
  <span class="id">role</span><span class="punc">:</span> <span class="str">'Frontend'</span><span class="punc">,</span>
  <span class="id">from</span><span class="punc">:</span> <span class="str">'Cambodia'</span><span class="punc">,</span>
  <span class="id">learning</span><span class="punc">:</span> <span class="bool">true</span>
<span class="punc">};</span>`

function PortraitHero({ altText }) {
  const reduceMotion = useReducedMotion()
  const ref = useRef(null)

  // Pointer-driven tilt (clamped to +/-4deg), smoothed with springs.
  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const springRx = useSpring(rx, { stiffness: 120, damping: 20, mass: 0.6 })
  const springRy = useSpring(ry, { stiffness: 120, damping: 20, mass: 0.6 })

  // Parallax for the code card: slightly opposite to the portrait tilt.
  const codeX = useTransform(springRy, (v) => -v * 0.5)
  const codeY = useTransform(springRx, (v) => -v * 0.5)

  function handleMove(event) {
    if (reduceMotion) return
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const px = (event.clientX - rect.left) / rect.width - 0.5
    const py = (event.clientY - rect.top) / rect.height - 0.5
    ry.set(px * 8)
    rx.set(py * 8)
  }

  function handleLeave() {
    rx.set(0)
    ry.set(0)
  }

  // Idle float (GPU transform/opacity only); skipped under reduced motion.
  const floatAnim = reduceMotion
    ? {}
    : {
        y: [-4, 4, -4],
        transition: { duration: 6, ease: 'easeInOut', repeat: Infinity },
      }

  // Ring pulse: scale only, skipped under reduced motion.
  const ringAnim = reduceMotion
    ? {}
    : {
        scale: [1, 1.03, 1],
        transition: { duration: 7, ease: 'easeInOut', repeat: Infinity },
      }

  // Badge float: out of phase per badge; skipped under reduced motion.
  const badgeAnim = (phase) =>
    reduceMotion
      ? {}
      : {
          y: [-3, 3, -3],
          transition: { duration: 5 + phase, ease: 'easeInOut', repeat: Infinity, delay: phase },
        }

  return (
    <div
      ref={ref}
      className="portrait-3d"
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      <motion.div
        className="portrait-ring"
        aria-hidden="true"
        animate={ringAnim}
      />
      <div className="portrait-glow" aria-hidden="true" />

      <motion.div
        className="portrait-tilt"
        style={{ rotateX: springRx, rotateY: springRy }}
      >
        <motion.div
          className="portrait-float"
          animate={floatAnim}
        >
          <div className="portrait-card">
            <img src={`${import.meta.env.BASE_URL}images/imageprofile.png`} alt={altText} className="relative z-10 w-full h-full object-cover object-top opacity-100 visible" />
            <motion.div className="floating-badge badge-top-left" animate={badgeAnim(0)}>
              <img src={techBadges[0].icon} alt={techBadges[0].name} width="16" height="16" onError={(e) => { e.currentTarget.style.display = 'none' }} />
              <span>{techBadges[0].name}</span>
            </motion.div>
            <motion.div className="floating-badge badge-mid-right" animate={badgeAnim(1)}>
              <img src={techBadges[1].icon} alt={techBadges[1].name} width="16" height="16" onError={(e) => { e.currentTarget.style.display = 'none' }} />
              <span>{techBadges[1].name}</span>
            </motion.div>
            <motion.div className="floating-badge badge-bottom-left" animate={badgeAnim(2)}>
              <img src={techBadges[2].icon} alt={techBadges[2].name} width="16" height="16" onError={(e) => { e.currentTarget.style.display = 'none' }} />
              <span>{techBadges[2].name}</span>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        className="code-window"
        style={{ x: codeX, y: codeY }}
      >
        <div className="window-header">
          <div className="window-dots">
            <span className="dot dot-red" aria-hidden="true"></span>
            <span className="dot dot-yellow" aria-hidden="true"></span>
            <span className="dot dot-green" aria-hidden="true"></span>
          </div>
        </div>
        <pre className="code-snippet" dangerouslySetInnerHTML={{ __html: codeTokens }} />
      </motion.div>
    </div>
  )
}

export default function Hero() {
  const { t } = useLanguage()

  return (
    <section id="home" className="hero-section section">
      <div className="hero-container">
        <GhostText word="HELLO" />
        <div className="hero-grid">
          <div className="hero-left reveal">
            <div className="availability-badge">
              <span className="status-dot" aria-hidden="true"></span>
              {t('hero.availability')}
            </div>
            <h1 className="hero-title">
              <span className="hero-hi">{t('hero.greeting')}</span>{' '}
              <span className="hero-name">{t('hero.firstName')}</span>
              <span className="hero-name hero-name-last">{t('hero.lastName')}</span>
            </h1>
            <div className="hero-role-row">
              <span className="hero-role">{t('hero.role')}</span>
              <span className="code-badge">{t('hero.studentBadge')}</span>
            </div>
            <p className="hero-desc">{t('hero.description')}</p>
            <div className="hero-buttons">
              <a className="btn btn-hero-primary" href="#projects">
                {t('hero.exploreCta')} <ArrowRight size={16} className="btn-arrow" />
              </a>
              <a className="btn btn-hero-secondary" href="#contact">{t('hero.contactCta')}</a>
            </div>
            <div className="hero-contact-row">
              <div className="contact-item">
                <Mail size={16} />
                <span>{profile.email}</span>
              </div>
              <div className="contact-item">
                <MapPin size={16} />
                <span>{t('hero.location')}</span>
              </div>
            </div>
          </div>
          <div className="hero-right reveal">
            <PortraitHero altText={t('hero.portraitAlt')} />
          </div>
        </div>
      </div>
      <div className="scroll-indicator">
        <div className="mouse">
          <div className="wheel" aria-hidden="true" />
        </div>
        <span className="scroll-label">{t('hero.scrollLabel')}</span>
      </div>
    </section>
  )
}
