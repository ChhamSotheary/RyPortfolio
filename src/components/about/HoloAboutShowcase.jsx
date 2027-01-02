import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'
import { useLanguage } from '../../hooks/useLanguage'

/**
 * HolographicAboutShowcase — right-side 3D holographic developer stage.
 * Pure CSS 3D transforms + SVG-free DOM. Mouse parallax writes --mx/--my CSS
 * variables directly onto the stage (no per-frame React state). Disabled on
 * coarse pointers and under prefers-reduced-motion.
 */
export default function HoloAboutShowcase() {
  const stageRef = useRef(null)
  const reduceMotion = useReducedMotion()
  const { t } = useLanguage()

  useEffect(() => {
    if (reduceMotion) return undefined
    const el = stageRef.current
    if (!el) return undefined
    if (window.matchMedia('(pointer: coarse)').matches) return undefined

    let raf = 0
    let mx = 0
    let my = 0
    let tx = 0
    let ty = 0

    const loop = () => {
      mx += (tx - mx) * 0.08
      my += (ty - my) * 0.08
      el.style.setProperty('--mx', mx.toFixed(4))
      el.style.setProperty('--my', my.toFixed(4))
      raf = requestAnimationFrame(loop)
    }

    const onMove = (ev) => {
      const r = el.getBoundingClientRect()
      tx = ((ev.clientX - r.left) / r.width - 0.5) * 2
      ty = ((ev.clientY - r.top) / r.height - 0.5) * 2
    }
    const onLeave = () => {
      tx = 0
      ty = 0
    }

    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerleave', onLeave)
    raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerleave', onLeave)
    }
  }, [reduceMotion])

  return (
    <div className="about-holo-stage" ref={stageRef} aria-label={t('about.holo.ariaLabel')}>
      <div className="about-holo-rig">
        {/* ambient glow behind the portrait */}
        <div className="about-holo-ambient" aria-hidden="true" />

        {/* 3D orbital rings */}
        <div className="about-holo-rings" aria-hidden="true">
          <div className="about-ring about-ring--vertical" />
          <div className="about-ring about-ring--outer" />
          <div className="about-ring about-ring--ellipse" />
        </div>

        {/* projection platform */}
        <div className="about-holo-platform" aria-hidden="true">
          <div className="about-platform-base" />
          <div className="about-platform-ring about-platform-ring--1" />
          <div className="about-platform-ring about-platform-ring--2" />
          <div className="about-platform-beam" />
        </div>

        {/* portrait with bottom fade + edge glow + scan beam */}
        <div className="about-portrait-frame">
          <img
            className="about-portrait"
            src={`${import.meta.env.BASE_URL}images/imageprofile.png`}
            alt={t('about.holo.portraitAlt')}
            draggable={false}
          />
          <div className="about-portrait-fade" aria-hidden="true" />
          <div className="about-scan-beam" aria-hidden="true" />
          <div className="about-portrait-shine" aria-hidden="true" />
        </div>

        {/* Panel A — upper-left */}
        <div className="about-panel about-panel--a">
          <span className="about-panel-label">{t('about.holo.roleLabel')}</span>
          <span className="about-panel-value">{t('about.holo.roleValue')}</span>
        </div>

        {/* Panel B — upper-right with green dot + 4-segment bar */}
        <div className="about-panel about-panel--b">
          <div className="about-panel-row">
            <span className="about-status-dot" aria-hidden="true" />
            <span className="about-panel-label">{t('about.holo.statusLabel')}</span>
          </div>
          <div className="about-bar" aria-hidden="true">
            <span className="about-bar-seg" />
            <span className="about-bar-seg" />
            <span className="about-bar-seg" />
            <span className="about-bar-seg" />
          </div>
        </div>

        {/* Panel C — right: technologies */}
        <div className="about-panel about-panel--c">
          <span className="about-panel-label">{t('about.holo.techLabel')}</span>
          <div className="about-tech-list">
            <span className="about-tech">REACT.JS</span>
            <span className="about-tech">JAVASCRIPT</span>
            <span className="about-tech">CSS3</span>
            <span className="about-tech">HTML5</span>
          </div>
        </div>

        {/* Panel D — lower-left: code symbol */}
        <div className="about-panel about-panel--d">
          <span className="about-code-symbol" aria-hidden="true">
            &lt;/&gt;
          </span>
        </div>
      </div>
    </div>
  )
}