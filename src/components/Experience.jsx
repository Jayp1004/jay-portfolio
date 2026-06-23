import { useInView } from '../hooks/useInView'

const EXPERIENCES = [
  {
    role: 'Junior AI Developer',
    company: 'SolutionOne ERP Pvt. Ltd.',
    period: 'May 2026 – Present',
    type: 'Full-time',
    typeColor: 'bg-emerald-500/12 text-emerald-400 border-emerald-500/25',
    dotColor: 'bg-emerald-500',
    ringColor: 'ring-emerald-500/20',
    accent: 'border-l-emerald-500/60',
    bullets: [
      'Built enterprise AI ERP Assistant using Retrieval-Augmented Generation (RAG).',
      'Implemented FAISS-based vector search for intelligent document retrieval at scale.',
      'Designed and enforced secure SQL query validation for analytics pipelines.',
      'Built admin panels for PDF ingestion, indexing, and knowledge base management.',
      'Developed scalable REST APIs using FastAPI and Node.js with authentication.',
    ],
  },
  {
    role: 'AI Developer Intern',
    company: 'SolutionOne ERP Pvt. Ltd.',
    period: 'December 2025 – April 2026',
    type: 'Internship',
    typeColor: 'bg-cyan-500/12 text-cyan-400 border-cyan-500/25',
    dotColor: 'bg-cyan-500',
    ringColor: 'ring-cyan-500/20',
    accent: 'border-l-cyan-500/60',
    bullets: [
      'Contributed to backend development and REST API integrations.',
      'Built and maintained enterprise software modules within ERP systems.',
      'Assisted in delivering AI-powered features aligned with business requirements.',
    ],
  },
]

const ACHIEVEMENTS = [
  { icon: '🚀', text: 'Built AI solutions deployed in production' },
  { icon: '🧠', text: 'Developed end-to-end RAG systems' },
  { icon: '🏆', text: 'Participated in Adobe India Hackathon' },
  { icon: '🌱', text: 'Completed SAP Code Unnati Workshop' },
  { icon: '🎨', text: 'Completed Figma UI/UX Workshop' },
  { icon: '💡', text: 'Active hackathon participant' },
]

export default function Experience() {
  const [ref, inView] = useInView(0.1)

  return (
    <section id="experience" className="py-28 px-6 relative" style={{ background: 'linear-gradient(to bottom, #030a06, #041510 50%, #030a06)' }}>
      <div className="absolute left-0 top-1/3 w-72 h-72 bg-teal-600/4 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto" ref={ref}>
        <div className={`text-center mb-16 reveal ${inView ? 'in' : ''}`}>
          <p className="text-emerald-400 text-xs font-bold uppercase tracking-[0.25em] mb-4 font-mono">&gt;_ career_path</p>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
            Experience &{' '}
            <span className="text-gradient">Education</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-5 gap-10 xl:gap-16">

          {/* Experience timeline — 3 cols */}
          <div className="lg:col-span-3">
            <h3 className="text-white font-bold text-lg flex items-center gap-2.5 mb-8">
              <span className="w-7 h-7 rounded-lg bg-emerald-500/12 text-emerald-400 flex items-center justify-center text-base">💼</span>
              Work Experience
            </h3>

            <div className="relative pl-6 border-l border-emerald-500/12 space-y-8">
              {EXPERIENCES.map((exp, i) => (
                <div key={i} className={`relative reveal delay-${(i + 1) * 100} ${inView ? 'in' : ''}`}>
                  <div className={`absolute -left-[29px] top-5 w-3.5 h-3.5 rounded-full ${exp.dotColor} ring-4 ${exp.ringColor} shadow-lg shadow-emerald-500/20`} />

                  <div className={`glass shimmer-card border border-emerald-500/8 border-l-2 ${exp.accent} rounded-2xl p-6 hover:border-emerald-500/18 transition-all duration-300`}>
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-1">
                      <h4 className="text-white font-bold text-base">{exp.role}</h4>
                      <span className={`text-xs font-semibold border px-2.5 py-1 rounded-full ${exp.typeColor}`}>
                        {exp.type}
                      </span>
                    </div>
                    <p className="text-emerald-300 text-sm font-semibold mb-0.5">{exp.company}</p>
                    <p className="text-slate-600 text-xs font-mono mb-4">{exp.period}</p>

                    <ul className="space-y-2">
                      {exp.bullets.map((b, j) => (
                        <li key={j} className="flex items-start gap-2.5 text-sm text-slate-400">
                          <span className="mt-1.5 w-1 h-1 rounded-full bg-emerald-500 flex-shrink-0" />
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education + Achievements — 2 cols */}
          <div className="lg:col-span-2 space-y-8">

            {/* Education */}
            <div className={`reveal delay-200 ${inView ? 'in' : ''}`}>
              <h3 className="text-white font-bold text-lg flex items-center gap-2.5 mb-6">
                <span className="w-7 h-7 rounded-lg bg-cyan-500/12 text-cyan-400 flex items-center justify-center text-base">🎓</span>
                Education
              </h3>
              <div className="glass shimmer-card border border-emerald-500/8 hover:border-cyan-500/30 rounded-2xl p-6 transition-all duration-300">
                <h4 className="text-white font-bold mb-1">B.Tech — Information Technology</h4>
                <p className="text-cyan-300 text-sm font-semibold mb-0.5">ITM SLS Baroda University</p>
                <p className="text-slate-600 text-xs font-mono mb-4">2022 – 2026</p>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-400">CGPA</span>
                    <span className="text-white font-bold font-mono">7.70 / 10</span>
                  </div>
                  <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-cyan-400 transition-all duration-1000 ease-out"
                      style={{ width: inView ? '77%' : '0%' }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Achievements */}
            <div className={`reveal delay-300 ${inView ? 'in' : ''}`}>
              <h3 className="text-white font-bold text-lg flex items-center gap-2.5 mb-6">
                <span className="w-7 h-7 rounded-lg bg-teal-500/12 text-teal-400 flex items-center justify-center text-base">🏆</span>
                Achievements
              </h3>
              <div className="glass shimmer-card card-glow-border rounded-2xl p-5 space-y-3">
                {ACHIEVEMENTS.map((a, i) => (
                  <div key={i} className="flex items-center gap-3 group">
                    <span className="text-base flex-shrink-0">{a.icon}</span>
                    <span className="text-sm text-slate-400 group-hover:text-emerald-300 transition-colors">{a.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
