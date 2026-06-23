const ROW1 = [
  'Python', 'FastAPI', 'React.js', 'Node.js', 'FAISS', 'SQL', 'MongoDB',
  'OpenCV', 'NumPy', 'LLMs', 'RAG', 'REST APIs', 'JavaScript', 'Git', 'Figma',
]

const ROW2 = [
  'Prompt Engineering', 'Computer Vision', 'Deep Learning', 'Express.js',
  'HTML5', 'CSS3', 'Postman', 'MySQL', 'MSSQL', 'AI Chatbots', 'Tailwind CSS', 'Java',
]

const COLORS = [
  'text-emerald-300 border-emerald-500/25 bg-emerald-500/8',
  'text-cyan-300 border-cyan-500/25 bg-cyan-500/8',
  'text-teal-300 border-teal-500/25 bg-teal-500/8',
  'text-green-300 border-green-500/25 bg-green-500/8',
  'text-sky-300 border-sky-500/25 bg-sky-500/8',
]

function Pill({ label, i }) {
  return (
    <span className={`inline-flex items-center gap-2 border text-xs font-semibold px-4 py-1.5 rounded-full whitespace-nowrap font-mono ${COLORS[i % COLORS.length]}`}>
      <span className="w-1 h-1 rounded-full bg-current opacity-60" />
      {label}
    </span>
  )
}

function MarqueeRow({ items, reverse = false }) {
  const doubled = [...items, ...items]
  return (
    <div className="flex overflow-hidden">
      <div className={`flex gap-3 ${reverse ? 'animate-marquee-rev' : 'animate-marquee'} will-change-transform`}>
        {doubled.map((item, i) => (
          <Pill key={`${item}-${i}`} label={item} i={i} />
        ))}
      </div>
    </div>
  )
}

export default function TechMarquee() {
  return (
    <div className="py-12 border-y border-emerald-500/8 bg-gradient-to-b from-[#030a06] via-[#041510] to-[#030a06] overflow-hidden">
      <p className="text-center text-xs font-semibold text-slate-600 uppercase tracking-[0.2em] mb-6 font-mono">
        &gt;_ technologies I work with
      </p>
      <div className="space-y-3">
        <MarqueeRow items={ROW1} />
        <MarqueeRow items={ROW2} reverse />
      </div>
    </div>
  )
}
