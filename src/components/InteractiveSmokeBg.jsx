import { motion } from 'framer-motion'
import { useBackgroundPointer } from './backgroundContext'

// Soft, blurred radial smoke clouds (indigo / violet) that trail the pointer.
// Reduced motion or touch fall back to a static ambient glow (handled in CSS
// via `.smoke-bg.is-static` when the provider value is static).
export default function InteractiveSmokeBg() {
  const { x, y } = useBackgroundPointer()

  return (
    <div className="smoke-bg" aria-hidden="true">
      <motion.div className="smoke-follow" style={{ x, y }}>
        <span
          className="smoke-cloud"
          style={{
            '--cloud-color': 'rgba(163, 122, 252, 0.22)',
            '--cloud-size': '520px',
            '--cloud-x': '22%',
            '--cloud-y': '30%',
            '--cloud-scale': '1',
          }}
        />
        <span
          className="smoke-cloud"
          style={{
            '--cloud-color': 'rgba(99, 102, 241, 0.18)',
            '--cloud-size': '440px',
            '--cloud-x': '68%',
            '--cloud-y': '62%',
            '--cloud-scale': '1.1',
          }}
        />
        <span
          className="smoke-cloud"
          style={{
            '--cloud-color': 'rgba(139, 92, 246, 0.16)',
            '--cloud-size': '380px',
            '--cloud-x': '46%',
            '--cloud-y': '82%',
            '--cloud-scale': '0.95',
          }}
        />
      </motion.div>
      <div className="smoke-vignette" />
    </div>
  )
}