
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Certifications from './components/Certifications'
import Contact from './components/Contact'
import { profile } from './data/portfolio'

export default function App() {
  return (
    <div className="min-h-screen bg-[#111111] text-[#F5F5F5]">
      <Navbar />

      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Experience />
        <Certifications />
        <Contact />
      </main>

      <footer className="border-t border-white/10 py-6 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} {profile.name}. 
        Built with React & Tailwind CSS.
      </footer>
    </div>
  )
}
