import { useState, useEffect } from 'react'

const LINES = [
  { text: '$ jay_portfolio --init',                      color: 'text-emerald-400', delay: 0 },
  { text: '  loading AI Developer profile ........  ',   suffix: 'OK',     delay: 550 },
  { text: '  compiling tech stack: RAG, FAISS ....  ',   suffix: 'READY',  delay: 1100 },
  { text: '  mounting portfolio components .........  ', suffix: 'DONE',   delay: 1700 },
  { text: '  establishing secure connection ........  ', suffix: 'ONLINE', delay: 2250 },
  { text: '',                                            delay: 2750 },
  { text: '$ Welcome. Ready to build something extraordinary.', color: 'text-emerald-300', delay: 2800 },
]

export default function BootLoader({ onComplete }) {
  const [shown,  setShown]  = useState([])
  const [fading, setFading] = useState(false)

  useEffect(() => {
    LINES.forEach((_, i) => {
      setTimeout(() => setShown((p) => [...p, i]), LINES[i].delay)
    })
    setTimeout(() => setFading(true),   3600)
    setTimeout(() => onComplete(),       4100)
  }, [onComplete])

  const pct = Math.round((shown.length / LINES.length) * 100)

  return (
    <div
      className={`fixed inset-0 z-[9999] bg-[#030a06] flex flex-col items-center justify-center transition-opacity duration-500 ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Background */}
      <div className="absolute inset-0 hero-grid opacity-30 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Terminal card */}
      <div className="relative z-10 w-full max-w-lg px-6">
        <div className="glass border border-emerald-500/12 rounded-2xl overflow-hidden shadow-2xl shadow-black/60">

          {/* Title bar */}
          <div className="flex items-center gap-2 px-4 py-3 border-b border-emerald-500/8 bg-black/20">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500/50" />
              <div className="w-3 h-3 rounded-full bg-yellow-400/50" />
              <div className="w-3 h-3 rounded-full bg-emerald-500/70" />
            </div>
            <span className="text-slate-600 text-xs font-mono mx-auto">jay_portfolio — zsh</span>
          </div>

          {/* Body */}
          <div className="p-6 min-h-[200px] font-mono text-sm leading-7">
            {LINES.map((line, i) => (
              <div
                key={i}
                className={`transition-all duration-300 ${
                  shown.includes(i)
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-1'
                }`}
              >
                {line.text === '' ? (
                  <br />
                ) : (
                  <span className={line.color || 'text-slate-400'}>
                    {line.text}
                    {line.suffix && (
                      <span className="text-emerald-400 font-bold tracking-wider">
                        [{line.suffix}]
                      </span>
                    )}
                  </span>
                )}
              </div>
            ))}

            {/* Blinking cursor on last line */}
            {shown.length >= LINES.length && (
              <span className="inline-block w-2 h-[1.1em] bg-emerald-400 animate-blink align-middle" />
            )}
          </div>

          {/* Progress strip */}
          <div className="px-6 pb-5">
            <div className="flex justify-between items-center mb-2">
              <span className="text-slate-700 text-xs font-mono">initializing</span>
              <span className="text-emerald-700 text-xs font-mono">{pct}%</span>
            </div>
            <div className="h-0.5 bg-emerald-950/60 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-emerald-500 to-cyan-400 rounded-full transition-all ease-out"
                style={{ width: `${pct}%`, transitionDuration: '400ms' }}
              />
            </div>
          </div>
        </div>

        {/* Jay Patel branding below the card */}
        <p className="text-center text-slate-700 text-xs font-mono mt-5 tracking-widest">
          JAY PATEL · AI DEVELOPER
        </p>
      </div>
    </div>
  )
}
