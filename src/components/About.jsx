import { useInView } from '../hooks/useInView'
import { useCountUp } from '../hooks/useCountUp'

const INTERESTS = [
  'Artificial Intelligence', 'Large Language Models', 'RAG Systems',
  'Backend Engineering', 'Full-Stack Dev', 'Enterprise Software',
  'Computer Vision', 'Developer Tools',
]

const STATS = [
  { value: 1,   suffix: '+',    label: 'Year Experience', sub: 'Professional' },
  { value: 3,   suffix: '+',    label: 'Projects Shipped', sub: 'Production' },
  { value: 7.7, suffix: '/10',  label: 'CGPA Score',      sub: 'Academic' },
  { value: 5,   suffix: '+',    label: 'Technologies',    sub: 'AI Stack' },
]

function StatCard({ stat, inView }) {
  const v = useCountUp(stat.value, 1600, inView)
  const display = Number.isInteger(stat.value) ? v : v.toFixed(1)
  return (
    <div className="glass shimmer-card card-glow-border rounded-2xl p-5 text-center group hover:shadow-lg hover:shadow-emerald-500/10 transition-all duration-300">
      <div className="text-3xl font-extrabold text-white mb-1">
        {display}<span className="text-emerald-400 text-xl">{stat.suffix}</span>
      </div>
      <div className="text-sm font-semibold text-slate-300 mb-0.5">{stat.label}</div>
      <div className="text-xs text-slate-600 font-mono">{stat.sub}</div>
    </div>
  )
}

export default function About() {
  const [ref, inView] = useInView(0.2)

  return (
    <section id="about" className="py-28 px-6 relative overflow-hidden">
      <div className="absolute -left-40 top-1/2 w-80 h-80 bg-emerald-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-16 xl:gap-24 items-center">

          {/* Left */}
          <div className={`reveal ${inView ? 'in' : ''}`}>
            <p className="text-emerald-400 text-xs font-bold uppercase tracking-[0.25em] mb-4 font-mono">&gt;_ about_me</p>
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 leading-tight">
              Building AI that works<br />
              <span className="text-gradient">for real people</span>
            </h2>

            <div className="space-y-4 text-slate-400 text-[15px] leading-[1.8]">
              <p>
                I'm an AI Developer with a B.Tech in Information Technology and hands-on experience
                building enterprise AI solutions. My core stack centers on{' '}
                <span className="text-cyan-400 font-medium">Retrieval-Augmented Generation (RAG)</span>,
                vector databases, and scalable REST APIs.
              </p>
              <p>
                Currently at{' '}
                <span className="text-white font-semibold">SolutionOne ERP Pvt. Ltd.</span>, I
                develop AI-powered ERP assistants that let users query enterprise data with natural
                language — replacing hundreds of clicks with a single question.
              </p>
              <p>
                I love the intersection of research and engineering: taking state-of-the-art AI
                capabilities and turning them into production-ready products people actually use.
              </p>
            </div>

            {/* Meta chips */}
            <div className="flex flex-wrap gap-3 mt-8">
              <div className="flex items-center gap-2.5 glass border border-emerald-500/12 px-4 py-2.5 rounded-xl text-sm">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                </span>
                <span className="text-slate-300 font-medium">Available for work</span>
              </div>
              <div className="flex items-center gap-2.5 glass border border-emerald-500/12 px-4 py-2.5 rounded-xl text-sm">
                <svg className="w-4 h-4 text-emerald-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="text-slate-300 font-medium">Vadodara, Gujarat, India</span>
              </div>
              <div className="flex items-center gap-2.5 glass border border-emerald-500/12 px-4 py-2.5 rounded-xl text-sm">
                <svg className="w-4 h-4 text-cyan-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                </svg>
                <span className="text-slate-300 font-medium">B.Tech IT — 7.70 CGPA</span>
              </div>
            </div>
          </div>

          {/* Right */}
          <div className={`space-y-5 reveal delay-200 ${inView ? 'in' : ''}`}>
            <div className="grid grid-cols-2 gap-4">
              {STATS.map((s) => (
                <StatCard key={s.label} stat={s} inView={inView} />
              ))}
            </div>

            <div className="glass card-glow-border rounded-2xl p-5">
              <p className="text-xs font-bold text-slate-600 uppercase tracking-[0.2em] mb-4 font-mono">
                &gt;_ areas_of_interest
              </p>
              <div className="flex flex-wrap gap-2">
                {INTERESTS.map((item) => (
                  <span
                    key={item}
                    className="text-xs bg-emerald-500/8 text-emerald-300 border border-emerald-500/15 px-3 py-1.5 rounded-lg font-medium hover:bg-emerald-500/15 transition-colors cursor-default"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
