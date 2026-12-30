import profile from '../data/profile'

const chips = ['React', 'JavaScript', 'Bootstrap']

const [firstName, lastName] = profile.name.split(' ')

export default function Hero() {
  return (
    <section id="home" className="section hero">
      <div className="container hero-grid">
        <div className="hero-left reveal">
          <span className="availability-badge">AVAILABLE FOR INTERNSHIP</span>
          <span className="hero-eyebrow">{profile.intro}</span>
          <h1 className="hero-title">
            <span className="hero-first">{firstName}</span>
            <span className="hero-last">{lastName}</span>
          </h1>
          <p className="hero-role">Frontend Developer</p>
          <span className="code-badge">&lt;student /&gt;</span>
          <p className="hero-desc">{profile.description}</p>
          <div className="hero-buttons">
            <a className="btn btn-primary" href="#projects">Explore My Work</a>
            <a className="btn btn-secondary" href="#contact">Contact Me</a>
          </div>
          <div className="hero-info">
            <span>Cambodia</span>
            <span>Frontend Developer</span>
            <span>Student / Junior</span>
          </div>
        </div>
        <div className="hero-right reveal">
          <div className="portrait-frame">
            <div className="portrait-card">
              <img src="/images/imagemy.png" alt="CHHAM SOTHEARY" />
              <div className="chips">
                {chips.map((c) => (
                  <span key={c} className="chip">{c}</span>
                ))}
              </div>
            </div>
            <div className="snippet-card">
              <pre><code>{profile.heroSnippet}</code></pre>
            </div>
          </div>
        </div>
      </div>
      <div className="scroll-indicator">
        <span />
      </div>
    </section>
  )
}
