export default function Footer() {
  const go = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <div className="brand">
            <span className="brand-logo">CS</span>
            <span className="brand-name">CHHAM SOTHEARY</span>
          </div>
          <p className="footer-desc">Frontend Developer. Building clean, practical web experiences.</p>
        </div>
        <div className="footer-links">
          {['home','about','skills','projects','education','certificates','contact'].map((id) => (
            <button key={id} onClick={() => go(id)}>{id.charAt(0).toUpperCase() + id.slice(1)}</button>
          ))}
        </div>
        <div className="footer-social">
          <a href="https://github.com/ChhamSotheary" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/chham-sotheary-187341405/" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="https://t.me/sothearychham20" target="_blank" rel="noreferrer">Telegram</a>
          <a href="mailto:chhamsotheary99@gmail.com">Email</a>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2026 CHHAM SOTHEARY. All rights reserved.</p>
        <button className="back-to-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          Back to Top
        </button>
      </div>
    </footer>
  )
}
