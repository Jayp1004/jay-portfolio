const links = [
  { label: 'About',      href: '#about' },
  { label: 'Projects',   href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact',    href: '#contact' },
]

const socials = [
  { label: 'Email',    href: 'mailto:jay1004.patel@gmail.com' },
  { label: 'GitHub',   href: 'https://github.com/Jayp1004' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/jay-patel-75a2a3269/' },
]

export default function Footer({ onGame }) {
  return (
    <footer className="border-t border-emerald-500/8 bg-[#030a06] py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-8">
          <a href="#hero" className="flex items-center gap-3 group">
            {/* Icon */}
            <div className="relative flex-shrink-0">
              <div className="absolute -inset-1.5 rounded-xl bg-gradient-to-br from-emerald-500/25 to-cyan-500/15 blur-lg opacity-0 group-hover:opacity-100 transition-all duration-300" />
              <div className="relative w-10 h-10 rounded-xl flex items-center justify-center bg-gradient-to-br from-[#061a0f] to-[#041018] border border-emerald-500/40 group-hover:border-emerald-400/70 shadow-lg shadow-black/40 overflow-hidden transition-all duration-200 group-hover:scale-105">
                <div className="absolute top-1.5 right-1.5 w-1 h-1 rounded-full bg-cyan-400/50" />
                <div className="absolute bottom-1.5 left-1.5 w-1 h-1 rounded-full bg-emerald-400/50" />
                <div className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-emerald-400/70 to-transparent -translate-y-6 group-hover:translate-y-6 transition-transform duration-500 ease-in-out" />
                <span className="text-gradient font-mono font-black text-[14px] leading-none select-none relative z-10">&lt;/&gt;</span>
              </div>
            </div>
            {/* Wordmark */}
            <div className="flex flex-col leading-none gap-0.5">
              <span className="font-black text-white text-base tracking-tight leading-none">Jay</span>
              <span className="text-gradient font-mono font-bold text-[9px] tracking-[0.18em] uppercase leading-none">Patel</span>
            </div>
          </a>

          <nav className="flex flex-wrap justify-center gap-6">
            {links.map((l) => (
              <a key={l.label} href={l.href} className="text-sm text-slate-500 hover:text-emerald-400 transition-colors">
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                className="text-sm text-slate-500 hover:text-emerald-400 transition-colors font-medium"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>

        <div className="pt-8 border-t border-emerald-500/8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-600">
          <p>© {new Date().getFullYear()} Jay Patel. All rights reserved.</p>
          <button
            onClick={onGame}
            className="flex items-center gap-1.5 text-slate-700 hover:text-emerald-500 font-mono text-[11px] transition-colors group"
            title="Feeling bored? Play Snake!"
          >
            <span className="group-hover:animate-float inline-block">🎮</span>
            take a break — play snake.exe
          </button>
          {/* <p className="font-mono text-emerald-900/60">&gt;_ built with React &amp; Tailwind CSS</p> */}
        </div>
      </div>
    </footer>
  )
}
