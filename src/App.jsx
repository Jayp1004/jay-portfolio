import { useState, useCallback } from 'react'
import BootLoader   from './components/BootLoader'
import Cursor       from './components/Cursor'
import Navbar       from './components/Navbar'
import Hero         from './components/Hero'
import TechMarquee  from './components/TechMarquee'
import About        from './components/About'
import Skills       from './components/Skills'
import Projects     from './components/Projects'
import Experience   from './components/Experience'
import Contact      from './components/Contact'
import Footer       from './components/Footer'
import GamePage     from './components/GamePage'

export default function App() {
  const [booted, setBooted] = useState(false)
  const [page,   setPage]   = useState('home')

  const openGame = useCallback(() => {
    window.scrollTo({ top: 0 })
    setPage('game')
  }, [])

  const closeGame = useCallback(() => {
    setPage('home')
    window.scrollTo({ top: 0 })
  }, [])

  return (
    <>
      {/* Custom cursor — always on top */}
      <Cursor />

      {/* Boot loader — hides once onComplete fires */}
      {!booted && <BootLoader onComplete={() => setBooted(true)} />}

      {/* Main site fades in after boot */}
      <div
        className={`min-h-screen bg-[#030a06] text-slate-300 antialiased transition-opacity duration-700 ${booted ? 'opacity-100' : 'opacity-0'}`}
      >
        {page === 'game' ? (
          <GamePage onBack={closeGame} />
        ) : (
          <>
            <Navbar onGame={openGame} />
            <Hero />
            <TechMarquee />
            <About />
            <Skills />
            <Projects />
            <Experience />
            <Contact />
            <Footer onGame={openGame} />
          </>
        )}
      </div>
    </>
  )
}
