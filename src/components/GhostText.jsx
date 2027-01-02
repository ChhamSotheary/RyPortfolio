import { useBackgroundPointer } from './backgroundContext'

// Oversized, ultra-low-opacity watermark word layered behind section content.
// `word` is configurable per section. Parallax lags the pointer via the shared
// spring-backed background position (GPU transform only). Pointer-events
// disabled / text unselectable. Reduced motion falls back to a static word.
export default function GhostText({ word = 'HELLO', className = '' }) {
  const { x, y } = useBackgroundPointer()

  return (
    <div
      className={`ghost-text ${className}`.trim()}
      aria-hidden="true"
      style={{ x, y }}
    >
      <span className="ghost-text-word">{word}</span>
    </div>
  )
}