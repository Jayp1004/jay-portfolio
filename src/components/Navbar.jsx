import { useState, useEffect } from 'react'

const NAV_LINKS = [
  { label: 'About',      href: '#about' },
  { label: 'Skills',     href: '#skills' },
  { label: 'Projects',   href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact',    href: '#contact' },
]

const SECTION_IDS = ['hero', 'about', 'skills', 'projects', 'experience', 'contact']

export default function Navbar({ onGame }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [active,   setActive]   = useState('hero')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id) }),
      { rootMargin: '-40% 0px -55% 0px' }
    )
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled ? 'glass border-b border-emerald-500/8 shadow-xl shadow-black/30' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <a href="#hero" className="flex items-center gap-3 group">
          {/* Icon */}
          <div className="relative flex-shrink-0">
            <div className="absolute -inset-1.5 rounded-xl bg-gradient-to-br from-emerald-500/25 to-cyan-500/15 blur-lg opacity-0 group-hover:opacity-100 transition-all duration-300" />
            <div className="relative w-9 h-9 rounded-xl flex items-center justify-center bg-gradient-to-br from-[#061a0f] to-[#041018] border border-emerald-500/40 group-hover:border-emerald-400/70 shadow-lg shadow-black/40 overflow-hidden transition-all duration-200 group-hover:scale-105">
              <div className="absolute top-1 right-1 w-1 h-1 rounded-full bg-cyan-400/50" />
              <div className="absolute bottom-1 left-1 w-1 h-1 rounded-full bg-emerald-400/50" />
              <div className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-emerald-400/70 to-transparent -translate-y-5 group-hover:translate-y-5 transition-transform duration-500 ease-in-out" />
              <span className="text-gradient font-mono font-black text-[13px] leading-none select-none relative z-10">&lt;/&gt;</span>
            </div>
          </div>
          {/* Wordmark */}
          <div className="flex flex-col leading-none gap-0.5">
            <span className="font-black text-white text-[15px] tracking-tight leading-none">Jay</span>
            <span className="text-gradient font-mono font-bold text-[9px] tracking-[0.18em] uppercase leading-none">Patel</span>
          </div>
        </a>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((l) => {
            const isActive = active === l.href.slice(1)
            return (
              <li key={l.label}>
                <a
                  href={l.href}
                  className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                    isActive ? 'text-emerald-300' : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {isActive && (
                    <span className="absolute inset-0 rounded-lg bg-emerald-500/8 border border-emerald-500/20" />
                  )}
                  <span className="relative">{l.label}</span>
                </a>
              </li>
            )
          })}
        </ul>

        {/* Game Easter egg */}
        <button
          onClick={onGame}
          title="Take a break 🎮"
          className="hidden md:flex items-center justify-center w-9 h-9 rounded-lg border border-emerald-500/15 text-slate-600 hover:text-emerald-400 hover:border-emerald-500/35 hover:bg-emerald-500/8 transition-all duration-200 text-base"
        >
          🎮
        </button>

        {/* CTA */}
        <a
          href="mailto:jay1004.patel@gmail.com"
          className="hidden md:inline-flex items-center gap-2 btn-glow bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-emerald-500/30 hover:-translate-y-0.5"
        >
          <span className="w-1.5 h-1.5 bg-green-300 rounded-full animate-pulse" />
          Hire Me
        </a>

        {/* Mobile toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden w-10 h-10 flex items-center justify-center rounded-lg text-slate-400 hover:text-emerald-400 hover:bg-emerald-500/8 transition-colors"
          aria-label="Toggle menu"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {menuOpen
              ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            }
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      <div className={`md:hidden overflow-hidden transition-all duration-300 ${menuOpen ? 'max-h-96' : 'max-h-0'}`}>
        <div className="glass border-t border-emerald-500/8 px-6 py-4 flex flex-col gap-1">
          {NAV_LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="text-slate-400 hover:text-emerald-300 hover:bg-emerald-500/8 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors"
            >
              {l.label}
            </a>
          ))}
          <div className="mt-2 flex gap-2">
            <a
              href="mailto:jay1004.patel@gmail.com"
              onClick={() => setMenuOpen(false)}
              className="flex-1 text-center bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors"
            >
              Hire Me
            </a>
            <button
              onClick={() => { setMenuOpen(false); onGame() }}
              className="flex items-center justify-center gap-2 glass border border-emerald-500/20 hover:border-emerald-500/40 hover:bg-emerald-500/8 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors"
              title="Play a game"
            >
              🎮
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}
