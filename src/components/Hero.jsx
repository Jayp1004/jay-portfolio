import { useTypewriter } from '../hooks/useTypewriter'
import CodeWindow from './CodeWindow'

const ROLES = [
  'AI Developer',
  'RAG Systems Engineer',
  'Full-Stack Developer',
  'ML Engineer',
  'Enterprise AI Builder',
]

const FLOATING_BADGES = [
  { label: 'Python',  color: 'emerald', pos: 'top-3 -left-4',   anim: 'animate-float' },
  { label: 'FastAPI', color: 'cyan',    pos: '-top-3 right-10',  anim: 'animate-float-alt' },
  { label: 'React',   color: 'teal',    pos: 'bottom-0 -left-6', anim: 'animate-float-alt' },
  { label: 'FAISS',   color: 'green',   pos: 'bottom-6 -right-4',anim: 'animate-float' },
]

const BADGE_COLORS = {
  emerald: 'bg-emerald-500/15 border-emerald-400/30 text-emerald-300',
  cyan:    'bg-cyan-500/15    border-cyan-400/30    text-cyan-300',
  teal:    'bg-teal-500/15    border-teal-400/30    text-teal-300',
  green:   'bg-green-500/15   border-green-400/30   text-green-300',
}

function Avatar() {
  return (
    <div className="relative w-56 h-56 flex items-center justify-center mx-auto">
      {/* Glow */}
      <div className="absolute inset-0 rounded-full bg-emerald-500/15 blur-3xl animate-glow scale-125" />

      {/* Outer ring */}
      <div className="absolute inset-0 animate-spin-slow">
        <svg viewBox="0 0 224 224" className="w-full h-full opacity-70">
          <defs>
            <linearGradient id="g1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%"   stopColor="#10b981" />
              <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.3" />
            </linearGradient>
          </defs>
          <circle cx="112" cy="112" r="108" fill="none" stroke="url(#g1)" strokeWidth="1.5" strokeDasharray="6 14" />
        </svg>
      </div>

      {/* Inner ring */}
      <div className="absolute inset-6 animate-spin-slow-r">
        <svg viewBox="0 0 176 176" className="w-full h-full opacity-50">
          <defs>
            <linearGradient id="g2" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%"   stopColor="#22d3ee" />
              <stop offset="100%" stopColor="#6ee7b7" stopOpacity="0.2" />
            </linearGradient>
          </defs>
          <circle cx="88" cy="88" r="84" fill="none" stroke="url(#g2)" strokeWidth="1" strokeDasharray="3 10" />
        </svg>
      </div>

      {/* Avatar circle */}
      <div className="absolute inset-[36px] rounded-full p-[2px] bg-gradient-to-br from-emerald-500 via-cyan-400 to-teal-400 shadow-xl shadow-emerald-500/30">
        <div className="w-full h-full rounded-full bg-[#041208] flex items-center justify-center">
          <span className="text-3xl font-extrabold text-gradient select-none">JP</span>
        </div>
      </div>

      {/* Floating badges */}
      {FLOATING_BADGES.map((b) => (
        <span
          key={b.label}
          className={`absolute ${b.pos} ${b.anim} inline-flex items-center gap-1.5 border text-[10px] font-semibold px-2.5 py-1 rounded-full font-mono backdrop-blur-sm ${BADGE_COLORS[b.color]}`}
        >
          <span className="w-1 h-1 rounded-full bg-current opacity-70" />
          {b.label}
        </span>
      ))}
    </div>
  )
}

function SocialLink({ href, label, children }) {
  return (
    <a
      href={href}
      target={href.startsWith('http') ? '_blank' : undefined}
      rel="noopener noreferrer"
      aria-label={label}
      className="w-9 h-9 rounded-lg flex items-center justify-center border border-white/8 text-slate-500 hover:text-emerald-400 hover:border-emerald-500/40 hover:bg-emerald-500/8 transition-all duration-200"
    >
      {children}
    </a>
  )
}

export default function Hero() {
  const { display } = useTypewriter(ROLES)

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden scan-line">

      {/* Animated grid */}
      <div className="absolute inset-0 hero-grid" />

      {/* Orbs */}
      <div className="absolute top-1/4 left-1/5 w-96 h-96 bg-emerald-600/8 rounded-full blur-[130px] animate-orb pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/5 w-80 h-80 bg-cyan-500/6 rounded-full blur-[110px] animate-orb pointer-events-none" style={{ animationDelay: '4s' }} />
      <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-teal-600/5 rounded-full blur-[90px] animate-orb pointer-events-none" style={{ animationDelay: '8s' }} />

      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,rgba(16,185,129,0.1),transparent)] pointer-events-none" />

      {/* Content — 2 cols on desktop */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-28 pb-20 grid lg:grid-cols-2 gap-12 xl:gap-20 items-center w-full">

        {/* ── Left: text ── */}
        <div className="order-2 lg:order-1">

          {/* Status badge */}
          <div className="inline-flex items-center gap-2.5 bg-emerald-500/8 border border-emerald-500/20 text-emerald-300 text-xs font-semibold px-4 py-2 rounded-full mb-7 tracking-wide font-mono">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            &gt;_ open_to_opportunities
          </div>

          <p className="text-slate-500 font-medium text-sm mb-1 font-mono">const developer = &#123;</p>
          <h1 className="text-5xl md:text-6xl xl:text-[68px] font-extrabold text-white mb-3 leading-none tracking-tight">
            Jay Patel<span className="text-gradient">.</span>
          </h1>

          {/* Typewriter row */}
          <div className="flex items-center gap-2 h-9 mb-2">
            <span className="text-sm font-mono text-slate-500">role:</span>
            <span className="text-lg md:text-xl font-semibold font-mono text-gradient-cyan">
              "{display}"
            </span>
            <span className="w-[2px] h-6 bg-emerald-400 rounded-full animate-blink" />
          </div>
          <p className="text-slate-600 font-mono text-sm mb-7">&#125;</p>

          <p className="text-slate-400 text-base leading-relaxed max-w-lg mb-8">
            I build intelligent software by combining{' '}
            <span className="text-white font-medium">AI</span>, backend engineering, and modern
            web tech. Specializing in{' '}
            <span className="text-emerald-400 font-medium">RAG systems</span>,{' '}
            <span className="text-cyan-300 font-medium">LLM integration</span>, and scalable
            enterprise applications.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-3 mb-10">
            <a
              href="#projects"
              className="btn-glow inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold px-7 py-3.5 rounded-xl transition-all duration-200 hover:shadow-xl hover:shadow-emerald-500/30 hover:-translate-y-0.5"
            >
              View My Work
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 glass border border-emerald-500/15 hover:border-emerald-500/40 hover:bg-emerald-500/6 text-white font-semibold px-7 py-3.5 rounded-xl transition-all duration-200 hover:-translate-y-0.5"
            >
              Let's Talk
            </a>
          </div>

          {/* Socials */}
          <div className="flex items-center gap-3">
            <span className="text-slate-700 text-xs font-mono tracking-widest">find_me</span>
            <div className="w-6 h-px bg-emerald-900/50" />
            <div className="flex gap-2">
              <SocialLink href="mailto:jay1004.patel@gmail.com" label="Email">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </SocialLink>
              <SocialLink href="https://github.com/Jayp1004" label="GitHub">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
              </SocialLink>
              <SocialLink href="https://www.linkedin.com/in/jay-patel-75a2a3269/" label="LinkedIn">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </SocialLink>
            </div>
          </div>
        </div>

        {/* ── Right: Avatar + CodeWindow ── */}
        <div className="order-1 lg:order-2 flex flex-col items-center gap-6">
          {/* Avatar */}
          <Avatar />

          {/* Code window — hidden on mobile */}
          <div className="hidden lg:block w-full">
            <CodeWindow />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none">
        <span className="text-slate-700 text-[10px] tracking-[0.25em] uppercase font-mono">scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-emerald-500/60 to-transparent" />
      </div>
    </section>
  )
}
