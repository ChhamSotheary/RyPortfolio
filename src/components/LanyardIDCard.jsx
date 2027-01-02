import React, { useEffect, useRef, useState } from 'react'

// Portrait source. Guarded so an empty/missing value never renders src="".
const portraitImg = `${import.meta.env.BASE_URL}images/photo_2026-12-28_21-51-35.jpg`
const portraitFallback = `${import.meta.env.BASE_URL}images/imageprofile.png`

const TRAIT_PILLS = [
  'Clean Code',
  'Continuous Learning',
  'Backend Track',
  'Problem Solver',
]

const CLAMP_X = 85
const CLAMP_Y_TOP = -14
const CLAMP_Y_BOTTOM = 64

// Holographic titanium lanyard ID card.
// Drag is driven by Pointer Events + a requestAnimationFrame spring-damper loop
// (useRef/useState transform) — no Framer `drag` prop. The SVG strap endpoint is
// computed from the card's live x/y/rotate so it stays locked to the metal clip.
export function LanyardIDCard({ className = '' }) {
  const [prefersReducedMotion, setPrefersReducedMotion] = React.useState(false)
  const [drag, setDrag] = useState({ x: 0, y: 0, rot: 0, tiltX: 0, tiltY: 0, sheen: 50 })
  const [isDragging, setIsDragging] = useState(false)
  const cardRef = useRef(null)
  const pointerState = useRef(null)
  const target = useRef({ x: 0, y: 0, rot: 0, tiltX: 0, tiltY: 0, sheen: 50 })
  const startRef = useRef({ x: 0, y: 0, rot: 0, tiltX: 0, tiltY: 0, sheen: 50, pointerX: 0, pointerY: 0 })
  // Release oscillation state (damped rotational swing after release).
  const settleRef = useRef({ active: false, t: 0 })

  // Reduced motion
  React.useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setPrefersReducedMotion(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

// Spring-damper loop (only when not reduced motion). Eases `drag` toward
    // `target`; on release we keep the card where it was dropped (no reset to
    // origin) and let `rot` settle with a damped oscillation. Idle pendulum
    // sway (Math.sin) is layered on while not dragging and not settling.
    useEffect(() => {
      if (prefersReducedMotion) return undefined
      let raf = 0
      let last = performance.now()
      const tick = (now) => {
        const dt = Math.min(0.05, (now - last) / 1000)
        last = now
        const s = 1 - Math.exp(-14 * dt)
        setDrag((prev) => {
          const next = {
            x: prev.x + (target.current.x - prev.x) * s,
            y: prev.y + (target.current.y - prev.y) * s,
            rot: prev.rot + (target.current.rot - prev.rot) * s,
            tiltX: prev.tiltX + (target.current.tiltX - prev.tiltX) * s,
            tiltY: prev.tiltY + (target.current.tiltY - prev.tiltY) * s,
            sheen: prev.sheen + (target.current.sheen - prev.sheen) * s,
          }
          if (settleRef.current.active) {
            settleRef.current.t += dt
            const t = settleRef.current.t
            const decay = Math.exp(-3.2 * t)
            next.rot = Math.sin(t * 9) * decay * 3
            if (t > 2.2) settleRef.current.active = false
          } else if (!isDragging) {
            // Gentle idle pendulum sway.
            next.rot = Math.sin(now / 1000 * 1.4) * 1.6
          }
          return next
        })
        raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
      return () => cancelAnimationFrame(raf)
    }, [prefersReducedMotion, isDragging])

  const clamp = (v, min, max) => Math.max(min, Math.min(max, v))

  // Guard: never emit an empty src (prevents a 404 request).
  const safePortraitSrc = portraitImg || undefined
  const portraitFallbackSrc = portraitFallback || undefined

  const handlePointerDown = (e) => {
    if (prefersReducedMotion) return
    const el = e.currentTarget
    el.setPointerCapture?.(e.pointerId)
    pointerState.current = { pointerId: e.pointerId, pointerX: e.clientX, pointerY: e.clientY }
    startRef.current = { ...drag, pointerX: e.clientX, pointerY: e.clientY }
    setIsDragging(true)
  }

  const handlePointerMove = (e) => {
    if (prefersReducedMotion) return
    const rect = cardRef.current?.getBoundingClientRect()
    const px = rect ? (e.clientX - rect.left) / rect.width - 0.5 : 0
    const py = rect ? (e.clientY - rect.top) / rect.height - 0.5 : 0
    if (!pointerState.current || e.pointerId !== pointerState.current.pointerId) {
      // Hover tilt / sheen.
      setDrag((prev) => ({
        ...prev,
        tiltX: py * -8,
        tiltY: px * 8,
        sheen: 50 + px * 80,
      }))
      return
    }
    // Dragging: accumulate delta from pointerdown, clamped.
    const dx = e.clientX - pointerState.current.pointerX
    const dy = e.clientY - pointerState.current.pointerY
    target.current = {
      x: clamp(startRef.current.x + dx, -CLAMP_X, CLAMP_X),
      y: clamp(startRef.current.y + dy, CLAMP_Y_TOP, CLAMP_Y_BOTTOM),
      rot: startRef.current.rot,
      tiltX: py * -8,
      tiltY: px * 8,
      sheen: 50 + px * 80,
    }
  }

  const endDrag = (e) => {
    if (!pointerState.current) return
    if (e && e.pointerId !== pointerState.current.pointerId) return
    pointerState.current = null
    setIsDragging(false)
    // Do NOT reset the card to its original screen position: keep it where it
    // was dropped, settle tilt/sheen, and let `rot` oscillate into a hang.
    target.current = {
      x: drag.x,
      y: drag.y,
      rot: 0,
      tiltX: 0,
      tiltY: 0,
      sheen: 50,
    }
    settleRef.current = { active: true, t: 0 }
  }

  const handlePointerUp = (e) => endDrag(e)
  const handlePointerCancel = (e) => endDrag(e)

  const handleNudge = () => {
    if (prefersReducedMotion || isDragging) return
    target.current = { x: 18, y: 0, rot: 0, tiltX: 0, tiltY: 0, sheen: 50 }
  }

  // SVG strap geometry: fixed anchor at top centre; the card clip hangs below
  // the card. The card translate is (drag.x, drag.y); rotation pivots near the
  // clip. We mirror the clip offset so the strap stays locked.
  const anchorX = 170
  const anchorY = 12
  // Card top sits below the root's pt-16 (64px) + the card's mt-[58px] (58px),
  // so the clip (~12px above the card top) lines up with the SVG strap.
  const cardTopY = 122 + drag.y
  const clipX = anchorX + drag.x
  const clipY = cardTopY - 12 + drag.rot * 0.4
  // Strap from anchor to clip, with a slight control-point pull for flow.
  const midX = anchorX + (clipX - anchorX) * 0.5
  const midY = anchorY + (clipY - anchorY) * 0.5
  const strapPath = `M ${anchorX} ${anchorY} Q ${midX} ${midY} ${clipX} ${clipY}`

  const sheenBackground = `linear-gradient(115deg, transparent ${drag.sheen - 26}%, rgba(129,140,248,0.18) ${drag.sheen}%, transparent ${drag.sheen + 26}%)`

  return (
    <div
      className={`relative mx-auto flex w-full max-w-[340px] flex-col items-center overflow-visible pt-16 select-none lanyard-id-card ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-14 left-1/2 z-0 h-[420px] w-[420px] -translate-x-1/2 rounded-full"
        style={{
          background:
            'radial-gradient(circle at 50% 40%, rgba(129,140,248,0.30), transparent 62%), radial-gradient(circle at 65% 70%, rgba(139,92,246,0.22), transparent 65%), radial-gradient(circle at 35% 60%, rgba(56,189,248,0.16), transparent 60%)',
          filter: 'blur(48px)',
        }}
      />

      <svg
        aria-hidden="true"
        viewBox="0 0 340 140"
        className="pointer-events-none absolute top-0 left-1/2 z-10 h-[140px] w-[340px] -translate-x-1/2 overflow-visible"
      >
        {/* Brushed-metal ring / clasp anchoring the strap */}
        <defs>
          <linearGradient id="metalGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#e2e8f0" />
            <stop offset="45%" stopColor="#94a3b8" />
            <stop offset="100%" stopColor="#475569" />
          </linearGradient>
        </defs>
        <rect
          x={anchorX - 20}
          y={-2}
          width={40}
          height={16}
          rx={8}
          fill="url(#metalGrad)"
          stroke="rgba(255,255,255,0.25)"
          strokeWidth={1}
        />
        {/* Indigo-stitched woven strap (two rails + stitch dashes) */}
        <path
          d={strapPath}
          fill="none"
          stroke="rgba(49,46,129,0.9)"
          strokeWidth={11}
          strokeLinecap="round"
        />
        <path
          d={strapPath}
          fill="none"
          stroke="rgba(99,102,241,0.85)"
          strokeWidth={3}
          strokeDasharray="2 5"
          strokeLinecap="round"
        />
        <path
          d={strapPath}
          fill="none"
          stroke="rgba(199,210,254,0.35)"
          strokeWidth={1.2}
          strokeDasharray="1 7"
          strokeLinecap="round"
        />
      </svg>

      <div
        ref={cardRef}
        data-testid="lanyard-card"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
        onClick={handleNudge}
        className="lanyard-card relative z-20 mt-[58px] w-full cursor-grab touch-none rounded-[24px] p-5"
        style={{
          transform: `translate3d(${drag.x}px, ${drag.y}px, 0) rotate(${drag.rot}deg) perspective(1000px) rotateX(${drag.tiltX}deg) rotateY(${drag.tiltY}deg)`,
          transformOrigin: '50% -56px',
        }}
      >
        <div
          aria-hidden="true"
          className="mx-auto -mt-8 mb-3 flex w-16 flex-col items-center"
        >
          <div className="lanyard-clip-body">
            <div className="lanyard-clip-plate" />
            <div className="lanyard-clip-hub" />
          </div>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-30 rounded-2xl"
          style={{ background: sheenBackground }}
        />

        <div className="relative z-10 mb-3.5 flex items-center justify-between gap-2 border-b border-white/10 pb-2.5">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.2em] text-indigo-300/90 uppercase">
              DEV ID • 2024–2027
            </p>
            <p className="text-[11px] text-slate-400">Norton University</p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-medium text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            AVAILABLE
          </span>
        </div>

        <div className="relative z-10 mx-auto mb-4 flex h-36 w-36 items-center justify-center">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-[-18%] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.45),transparent_68%)] blur-md"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-[-18%] rounded-full border border-sky-300/50"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-[-8%] rounded-full border border-violet-400/40"
          />
          <div className="relative h-full w-full overflow-hidden rounded-full border border-white/10 bg-[#090B16]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-40"
              style={{
                backgroundImage:
                  'radial-gradient(circle, rgba(148,163,184,0.5) 1px, transparent 1px)',
                backgroundSize: '7px 7px',
              }}
            />
            {safePortraitSrc && (
              <img
                src={safePortraitSrc}
                alt="Chham Sotheary"
                draggable={false}
                className="relative z-10 h-full w-full object-cover object-top"
                loading="eager"
                onError={(event) => {
                  if (portraitFallbackSrc) event.target.src = portraitFallbackSrc
                }}
              />
            )}
          </div>
        </div>

        <div className="relative z-10 space-y-2 border-b border-white/10 pb-3.5 text-xs">
          <div className="flex items-center justify-between gap-3">
            <span className="tracking-wider text-slate-400 uppercase">Name</span>
            <span className="font-semibold text-white">CHHAM SOTHEARY</span>
          </div>
          <div className="flex items-center justify-between gap-3">
            <span className="tracking-wider text-slate-400 uppercase">Position</span>
            <span className="text-indigo-200">Backend / Web Dev</span>
          </div>
          <div className="flex items-center justify-between gap-3">
            <span className="tracking-wider text-slate-400 uppercase">Level</span>
            <span className="text-slate-200">Junior</span>
          </div>
          <div className="flex items-center justify-between gap-3">
            <span className="tracking-wider text-slate-400 uppercase">Location</span>
            <span className="text-slate-200">Cambodia</span>
          </div>
        </div>

        <div className="relative z-10 mt-3.5 grid grid-cols-2 gap-1.5">
          {TRAIT_PILLS.map((pill) => (
            <span
              key={pill}
              className="whitespace-nowrap rounded-md border border-indigo-400/20 bg-indigo-500/10 px-2.5 py-1 text-[11px] font-medium text-indigo-100"
            >
              {pill}
            </span>
          ))}
        </div>

        <div className="relative z-10 mt-4 flex items-center justify-between border-t border-white/10 pt-2.5">
          <div
            aria-hidden="true"
            className="flex h-5 items-end gap-[2px] opacity-65"
          >
            {[2, 1, 3, 1, 2, 1, 1, 3, 2, 1, 2, 3, 1, 2, 1, 2].map((w, idx) => (
              <span
                key={idx}
                className="inline-block h-full bg-indigo-200"
                style={{ width: `${w}px` }}
              />
            ))}
          </div>
          <span className="font-mono text-[10px] tracking-[0.18em] text-slate-400">
            CS-FE-2026
          </span>
        </div>
      </div>
    </div>
  )
}

export default LanyardIDCard