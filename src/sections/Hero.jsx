import { Mail, MapPin, ArrowRight } from 'lucide-react'
import profile from '../data/profile'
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

export default function Hero() {
  return (
    <section id="home" className="hero-section section">
      <div className="hero-container">
        <div className="hero-grid">
          <div className="hero-left reveal">
            <div className="availability-badge">
              <span className="status-dot" aria-hidden="true"></span>
              AVAILABLE FOR INTERNSHIP OPPORTUNITIES
            </div>
            <h1 className="hero-title">
              <span className="hero-hi">Hi, I'm</span>{' '}
              <span className="hero-name">CHHAM</span>
              <span className="hero-name hero-name-last">SOTHEARY</span>
            </h1>
            <div className="hero-role-row">
              <span className="hero-role">{profile.role}</span>
              <span className="code-badge">&lt;student /&gt;</span>
            </div>
            <p className="hero-desc">{profile.description}</p>
            <div className="hero-buttons">
              <a className="btn btn-hero-primary" href="#projects">
                Explore My Work <ArrowRight size={16} className="btn-arrow" />
              </a>
              <a className="btn btn-hero-secondary" href="#contact">Contact Me</a>
            </div>
            <div className="hero-contact-row">
              <div className="contact-item">
                <Mail size={16} />
                <span>{profile.email}</span>
              </div>
              <div className="contact-item">
                <MapPin size={16} />
                <span>Svay Rieng, Cambodia</span>
              </div>
            </div>
          </div>
          <div className="hero-right reveal">
            <div className="portrait-glow" aria-hidden="true" />
            <div className="portrait-frame">
              <div className="portrait-card">
                <div className="portrait-image portrait-gradient">
                  <img src="/images/imageprofile.png" alt="CHHAM SOTHEARY" className="z-10 opacity-100 brightness-100 contrast-105 object-cover object-top w-full h-full" />
                </div>
                <div className="floating-badge badge-top-left">
                  <img src={techBadges[0].icon} alt={techBadges[0].name} />
                  <span>{techBadges[0].name}</span>
                </div>
                <div className="floating-badge badge-mid-right">
                  <img src={techBadges[1].icon} alt={techBadges[1].name} />
                  <span>{techBadges[1].name}</span>
                </div>
                <div className="floating-badge badge-bottom-left">
                  <img src={techBadges[2].icon} alt={techBadges[2].name} />
                  <span>{techBadges[2].name}</span>
                </div>
              </div>
              <div className="code-window">
                <div className="window-header">
                  <div className="window-dots">
                    <span className="dot dot-red" aria-hidden="true"></span>
                    <span className="dot dot-yellow" aria-hidden="true"></span>
                    <span className="dot dot-green" aria-hidden="true"></span>
                  </div>
                </div>
                <pre className="code-snippet" dangerouslySetInnerHTML={{ __html: codeTokens }} />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="scroll-indicator">
        <div className="mouse">
          <div className="wheel" aria-hidden="true" />
        </div>
        <span className="scroll-label">SCROLL</span>
      </div>
    </section>
  )
}
