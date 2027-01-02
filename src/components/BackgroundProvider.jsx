import { useEffect, useRef } from 'react'
import { useMotionValue, useSpring, useReducedMotion } from 'framer-motion'
import { BackgroundContext } from './backgroundContext'

export function BackgroundProvider({ children }) {
  const reduceMotion = useReducedMotion()
  const rawX = useRef(0.5)
  const rawY = useRef(0.5)
  const x = useMotionValue(0.5)
  const y = useMotionValue(0.5)
  const sx = useSpring(x, { stiffness: 40, damping: 16, mass: 0.9 })
  const sy = useSpring(y, { stiffness: 40, damping: 16, mass: 0.9 })
  const frame = useRef(null)

  useEffect(() => {
    if (reduceMotion) return undefined

    const handleMove = (event) => {
      rawX.current = event.clientX / window.innerWidth
      rawY.current = event.clientY / window.innerHeight
    }

    const tick = () => {
      // rAF-driven lerp toward the raw pointer so effects trail naturally.
      x.set(rawX.current)
      y.set(rawY.current)
      frame.current = requestAnimationFrame(tick)
    }

    window.addEventListener('pointermove', handleMove, { passive: true })
    frame.current = requestAnimationFrame(tick)
    return () => {
      window.removeEventListener('pointermove', handleMove)
      if (frame.current) cancelAnimationFrame(frame.current)
    }
  }, [reduceMotion, x, y])

  const value = reduceMotion ? { x: 0.5, y: 0.5 } : { x: sx, y: sy }

  return (
    <BackgroundContext.Provider value={value}>
      {children}
    </BackgroundContext.Provider>
  )
}