import { useRef } from 'react'
import { useInView } from '../hooks/useInView'

const PROJECTS = [
  {
    emoji: '📄',
    title: 'AI Resume Analyzer',
    subtitle: 'Resume Intelligence Platform',
    description:
      'An AI-powered platform that scores resumes against job descriptions, pinpoints skill gaps, and auto-generates tailored interview questions — so candidates walk into interviews fully prepared.',
    features: [
      'Resume vs JD compatibility scoring',
      'AI-generated interview Q&A sets',
      'Skill gap analysis & feedback',
      'PDF / DOCX resume parsing',
      'Interview preparation dashboard',
    ],
    tags: ['Python', 'Node.js', 'React.js', 'MSSQL', 'AI', 'REST API'],
    accent: 'from-emerald-500 via-teal-500 to-cyan-500',
    glow: 'hover:shadow-emerald-500/20',
    border: 'hover:border-emerald-500/40',
    tagColor: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20',
    status: 'Completed',
    statusColor: 'bg-emerald-500/12 text-emerald-400 border-emerald-500/25',
  },
  {
    emoji: '🌐',
    title: 'StreetConnect',
    subtitle: 'Service Marketplace Platform',
    description:
      'A full-stack digital marketplace connecting users with local service providers. Features vendor dashboards, service booking, user authentication, and inventory management — built to handle real commercial load.',
    features: [
      'Vendor & customer dashboards',
      'JWT-based authentication',
      'Service booking & scheduling',
      'Inventory management system',
      'Responsive mobile-first UI',
    ],
    tags: ['React.js', 'Node.js', 'Express.js', 'SQL', 'REST API', 'JWT'],
    accent: 'from-cyan-500 via-sky-500 to-blue-500',
    glow: 'hover:shadow-cyan-500/20',
    border: 'hover:border-cyan-500/40',
    tagColor: 'bg-cyan-500/10 text-cyan-300 border-cyan-500/20',
    status: 'Completed',
    statusColor: 'bg-cyan-500/12 text-cyan-400 border-cyan-500/25',
  },
  {
    emoji: '👁️',
    title: 'Currency Detection System',
    subtitle: 'Computer Vision App',
    description:
      'A real-time computer vision application that identifies and classifies Indian currency notes using image processing. Applies contour detection and edge analysis to distinguish denominations accurately.',
    features: [
      'Real-time image capture & analysis',
      'Contour + edge detection pipeline',
      'Multi-denomination classification',
      'High-accuracy shape recognition',
      'Lightweight Python implementation',
    ],
    tags: ['Python', 'OpenCV', 'NumPy', 'Computer Vision', 'CNN'],
    accent: 'from-teal-500 via-emerald-400 to-green-500',
    glow: 'hover:shadow-teal-500/20',
    border: 'hover:border-teal-500/40',
    tagColor: 'bg-teal-500/10 text-teal-300 border-teal-500/20',
    status: 'Completed',
    statusColor: 'bg-teal-500/12 text-teal-400 border-teal-500/25',
  },
]

function TiltCard({ children, className }) {
  const ref = useRef(null)

  const onMove = (e) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width  - 0.5
    const y = (e.clientY - rect.top)  / rect.height - 0.5
    el.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) scale(1.025)`
  }
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = 'perspective(900px) rotateX(0) rotateY(0) scale(1)'
  }

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={className}
      style={{ transition: 'transform 0.12s ease', transformStyle: 'preserve-3d', willChange: 'transform' }}
    >
      {children}
    </div>
  )
}

export default function Projects() {
  const [ref, inView] = useInView(0.1)

  return (
    <section id="projects" className="py-28 px-6 relative overflow-hidden">
      <div className="absolute left-1/4 top-1/4 w-96 h-96 bg-emerald-600/4 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute right-1/4 bottom-1/4 w-80 h-80 bg-teal-600/4 rounded-full blur-[110px] pointer-events-none" />

      <div className="max-w-7xl mx-auto" ref={ref}>
        <div className={`text-center mb-16 reveal ${inView ? 'in' : ''}`}>
          <p className="text-teal-400 text-xs font-bold uppercase tracking-[0.25em] mb-4 font-mono">&gt;_ portfolio</p>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-slate-500 max-w-lg mx-auto leading-relaxed">
            Real-world applications spanning enterprise AI, full-stack platforms, and computer vision systems.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {PROJECTS.map((p, i) => (
            <TiltCard key={p.title} className={`reveal delay-${(i + 1) * 100} ${inView ? 'in' : ''} h-full`}>
              <div className={`h-full glass shimmer-card border border-emerald-500/8 ${p.border} ${p.glow} hover:shadow-2xl rounded-2xl overflow-hidden flex flex-col transition-all duration-400`}>
                <div className={`h-1 bg-gradient-to-r ${p.accent}`} />

                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <span className="text-3xl">{p.emoji}</span>
                      <div>
                        <h3 className="text-white font-bold text-base leading-tight">{p.title}</h3>
                        <p className="text-slate-500 text-xs font-mono mt-0.5">{p.subtitle}</p>
                      </div>
                    </div>
                    <span className={`text-xs font-semibold border px-2.5 py-1 rounded-full flex-shrink-0 ${p.statusColor}`}>
                      {p.status}
                    </span>
                  </div>

                  <p className="text-slate-400 text-sm leading-relaxed mb-5">{p.description}</p>

                  <ul className="space-y-1.5 mb-5 flex-1">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-xs text-slate-400">
                        <svg className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                        </svg>
                        {f}
                      </li>
                    ))}
                  </ul>

                  <div className="pt-4 border-t border-emerald-500/8">
                    <div className="flex flex-wrap gap-1.5">
                      {p.tags.map((t) => (
                        <span key={t} className={`text-[11px] font-medium border px-2.5 py-0.5 rounded-md font-mono ${p.tagColor}`}>
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  )
}
