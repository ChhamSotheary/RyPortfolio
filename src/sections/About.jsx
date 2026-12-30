import SectionHeading from '../components/SectionHeading'
import profile from '../data/profile'
import '../styles/about.css'

const cards = [
  { title: 'Who I Am', text: 'A student and aspiring frontend developer who enjoys learning programming and creating websites.' },
  { title: 'What I Do', text: 'Build responsive and user-friendly web interfaces using modern frontend technologies.' },
  { title: "What I'm Learning", text: 'Frontend development, backend fundamentals, databases, networking, and system administration.' },
]

const qualities = ['Clean Code', 'Continuous Learning', 'Team Player', 'Problem Solver']

export default function About() {
  return (
    <section id="about" className="about-section section">
      <div className="container">
        <SectionHeading
          title="Passionate About Building for the"
          gradientWord="Web."
          description={profile.aboutParagraph}
        />
        <div className="about-grid">
          <div className="about-cards">
            {cards.map((c) => (
              <div key={c.title} className="about-card reveal">
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </div>
            ))}
          </div>
          <div className="profile-summary reveal">
            <h3>Developer Profile</h3>
            <ul className="profile-list">
              <li><span>Name</span><strong>CHHAM SOTHEARY</strong></li>
              <li><span>Position</span><strong>Frontend Developer</strong></li>
              <li><span>Level</span><strong>Junior</strong></li>
              <li><span>Location</span><strong>Cambodia</strong></li>
            </ul>
            <div className="qualities">
              {qualities.map((q) => (
                <span key={q} className="quality-badge">{q}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
