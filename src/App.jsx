import './App.css'
import Navbar from './Components/Navbar'
import Hero from './Components/Hero'
import Skills from './Components/Skills'
import Experience from './Components/Experience'
import Education from './Components/Education'
import AboutMe from './Components/AboutMe'
import Projects from './Components/Projects'
import Contact from './Components/Contact'
import CursorFire from './Components/cursorFire'
import Footer from './Components/Footer'
import IntroScreen from './Components/IntroScreen'

function App() {
  return (
    <div className='bg-black min-h-screen w-full'>
      <IntroScreen />
      <CursorFire />
      <Navbar />

      <main>
        <Hero />
        <hr className='border-white/10' />
        <Projects />
        <hr className='border-white/10' />
        <Experience />
        <hr className='border-white/10' />
        <Skills />
        <hr className='border-white/10' />
        <AboutMe />
        <hr className='border-white/10' />
        <Education />
        <hr className='border-white/10' />
        <Contact />
      </main>

      <Footer />
    </div>
  )
}

export default App
