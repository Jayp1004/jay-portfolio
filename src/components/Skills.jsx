import { useInView } from '../hooks/useInView'

const GROUPS = [
  {
    icon: '🤖',
    title: 'AI & Machine Learning',
    accent: 'from-emerald-500 to-teal-500',
    iconBg: 'bg-emerald-500/15',
    border: 'hover:border-emerald-500/35',
    glow: 'hover:shadow-emerald-500/15',
    barGrad: 'from-emerald-500 to-cyan-400',
    skills: [
      { name: 'RAG (Retrieval-Augmented Gen.)', pct: 90 },
      { name: 'Large Language Models',           pct: 85 },
      { name: 'FAISS Vector Search',             pct: 85 },
      { name: 'Prompt Engineering',              pct: 80 },
      { name: 'Computer Vision / OpenCV',        pct: 75 },
      { name: 'Deep Learning / CNN',             pct: 70 },
    ],
  },
  {
    icon: '⚙️',
    title: 'Backend Development',
    accent: 'from-cyan-500 to-sky-500',
    iconBg: 'bg-cyan-500/15',
    border: 'hover:border-cyan-500/35',
    glow: 'hover:shadow-cyan-500/15',
    barGrad: 'from-cyan-500 to-sky-400',
    skills: [
      { name: 'FastAPI',         pct: 90 },
      { name: 'Node.js',         pct: 85 },
      { name: 'Express.js',      pct: 80 },
      { name: 'REST API Design', pct: 90 },
      { name: 'Authentication',  pct: 75 },
      { name: 'SQL Query Design',pct: 80 },
    ],
  },
  {
    icon: '🎨',
    title: 'Frontend Development',
    accent: 'from-teal-500 to-emerald-400',
    iconBg: 'bg-teal-500/15',
    border: 'hover:border-teal-500/35',
    glow: 'hover:shadow-teal-500/15',
    barGrad: 'from-teal-500 to-emerald-400',
    skills: [
      { name: 'React.js',          pct: 85 },
      { name: 'JavaScript (ES6+)', pct: 85 },
      { name: 'HTML5 / CSS3',      pct: 90 },
      { name: 'Responsive Design', pct: 85 },
      { name: 'Tailwind CSS',      pct: 80 },
    ],
  },
  {
    icon: '💻',
    title: 'Languages',
    accent: 'from-green-500 to-teal-500',
    iconBg: 'bg-green-500/15',
    border: 'hover:border-green-500/35',
    glow: 'hover:shadow-green-500/15',
    barGrad: 'from-green-500 to-teal-400',
    skills: [
      { name: 'Python',     pct: 92 },
      { name: 'JavaScript', pct: 85 },
      { name: 'SQL',        pct: 80 },
      { name: 'Java',       pct: 65 },
      { name: 'C',          pct: 60 },
      { name: 'PHP',        pct: 55 },
    ],
  },
  {
    icon: '🗄️',
    title: 'Databases',
    accent: 'from-sky-500 to-cyan-500',
    iconBg: 'bg-sky-500/15',
    border: 'hover:border-sky-500/35',
    glow: 'hover:shadow-sky-500/15',
    barGrad: 'from-sky-500 to-cyan-400',
    skills: [
      { name: 'MySQL',             pct: 85 },
      { name: 'MongoDB',           pct: 75 },
      { name: 'FAISS (Vector DB)', pct: 85 },
    ],
  },
  {
    icon: '🛠️',
    title: 'Tools & Workflow',
    accent: 'from-teal-400 to-cyan-500',
    iconBg: 'bg-teal-400/15',
    border: 'hover:border-teal-400/35',
    glow: 'hover:shadow-teal-400/15',
    barGrad: 'from-teal-400 to-cyan-500',
    skills: [
      { name: 'Git / GitHub', pct: 88 },
      { name: 'VS Code',      pct: 95 },
      { name: 'Postman',      pct: 85 },
      { name: 'Figma',        pct: 70 },
    ],
  },
]

function SkillBar({ name, pct, inView, delay, barGrad }) {
  return (
    <div>
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-sm text-slate-300 font-medium">{name}</span>
        <span className="text-xs text-slate-600 font-mono">{pct}%</span>
      </div>
      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
        <div
          className={`skill-bar-fill h-full rounded-full bg-gradient-to-r ${barGrad}`}
          style={{ '--pct': `${pct}%`, transitionDelay: `${delay}ms` }}
          ref={(el) => {
            if (el) {
              if (inView) el.classList.add('filled')
              else el.classList.remove('filled')
            }
          }}
        />
      </div>
    </div>
  )
}

function GroupCard({ group, inView }) {
  return (
    <div className={`group glass shimmer-card border border-emerald-500/8 ${group.border} ${group.glow} hover:shadow-xl rounded-2xl p-6 transition-all duration-400`}>
      <div className="flex items-center gap-3 mb-5">
        <div className={`w-10 h-10 rounded-xl ${group.iconBg} bg-gradient-to-br ${group.accent} bg-opacity-20 flex items-center justify-center text-lg shadow-lg`}>
          {group.icon}
        </div>
        <h3 className="text-white font-bold text-base">{group.title}</h3>
      </div>
      <div className="space-y-3.5">
        {group.skills.map((s, i) => (
          <SkillBar key={s.name} name={s.name} pct={s.pct} inView={inView} delay={i * 80} barGrad={group.barGrad} />
        ))}
      </div>
    </div>
  )
}

export default function Skills() {
  const [ref, inView] = useInView(0.1)

  return (
    <section id="skills" className="py-28 px-6 relative" style={{ background: 'linear-gradient(to bottom, #030a06 0%, #041510 50%, #030a06 100%)' }}>
      <div className="absolute right-0 top-1/2 w-96 h-96 bg-cyan-500/4 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto" ref={ref}>
        <div className={`text-center mb-16 reveal ${inView ? 'in' : ''}`}>
          <p className="text-cyan-400 text-xs font-bold uppercase tracking-[0.25em] mb-4 font-mono">&gt;_ tech_stack</p>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
            Skills &{' '}
            <span className="text-gradient">Technologies</span>
          </h2>
          <p className="text-slate-500 max-w-lg mx-auto leading-relaxed">
            My toolkit spans the full AI development lifecycle — from research and prototyping
            to production deployment.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
          {GROUPS.map((g, i) => (
            <div key={g.title} className={`reveal delay-${(i % 5 + 1) * 100} ${inView ? 'in' : ''}`}>
              <GroupCard group={g} inView={inView} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
