import 'bootstrap/dist/css/bootstrap.min.css'
import './styles/global.css'
import './styles/navbar.css'
import './styles/layout.css'
import Navbar from './components/Navbar'
import WebGLSmokeBg from './components/WebGLSmokeBg'
import OutlineTypeBg from './components/OutlineTypeBg'
import { BackgroundProvider } from './components/BackgroundProvider'
import Hero from './sections/Hero'
import TechStack from './sections/TechStack'
import About from './sections/About'
import Education from './sections/Education'
import Projects from './sections/Projects'
import Certificates from './sections/Certificates'
import Contact from './sections/Contact'
import Footer from './components/Footer'
import { useReveal } from './hooks/useReveal'

export default function App() {
  useReveal()
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <WebGLSmokeBg />
      <OutlineTypeBg word="DEVELOPER" />
      <BackgroundProvider>
      <div className="min-h-screen overflow-x-clip">
      <Navbar />
      <main id="main-content">
        <Hero />
        <TechStack />
        <About />
        <Education />
        <Projects />
        <Certificates />
        <Contact />
      </main>
      <Footer />
      </div>
      </BackgroundProvider>
    </>
  )
}
