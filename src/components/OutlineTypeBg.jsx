// Oversized decorative outline typography sitting behind the page content.
// Transparent fill + thin outline stroke, extending past the viewport for an
// editorial feel. Purely decorative: pointer-events none, aria-hidden, and it
// never intercepts mouse interaction. The WebGL smoke layer renders behind it.
const WORDS = ['DEVELOPER', 'PORTFOLIO']

export default function OutlineTypeBg({ word = WORDS[0] }) {
  return (
    <div className="outline-type-bg" aria-hidden="true">
      <span className="outline-type-word">{word}</span>
    </div>
  )
}