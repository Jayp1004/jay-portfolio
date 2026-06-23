import { useState, useEffect } from 'react'
import { useInView } from '../hooks/useInView'

/* ── Syntax token data for the displayed code ── */
const LINES = [
  [{ c: 'comment', v: '# rag_assistant.py' }],
  [],
  [{ c: 'kw', v: 'from' }, { c: 'plain', v: ' ' }, { c: 'mod', v: 'fastapi' }, { c: 'plain', v: ' ' }, { c: 'kw', v: 'import' }, { c: 'plain', v: ' ' }, { c: 'fn', v: 'FastAPI' }],
  [{ c: 'kw', v: 'from' }, { c: 'plain', v: ' ' }, { c: 'mod', v: 'langchain' }, { c: 'plain', v: '.' }, { c: 'mod', v: 'chains' }, { c: 'plain', v: ' ' }, { c: 'kw', v: 'import' }, { c: 'plain', v: ' ' }, { c: 'fn', v: 'RetrievalQA' }],
  [{ c: 'kw', v: 'from' }, { c: 'plain', v: ' ' }, { c: 'mod', v: 'faiss' }, { c: 'plain', v: ' ' }, { c: 'kw', v: 'import' }, { c: 'plain', v: ' ' }, { c: 'fn', v: 'VectorStore' }],
  [],
  [{ c: 'var', v: 'app' }, { c: 'plain', v: ' = ' }, { c: 'fn', v: 'FastAPI' }, { c: 'plain', v: '()' }],
  [{ c: 'var', v: 'db ' }, { c: 'plain', v: ' = VectorStore.' }, { c: 'fn', v: 'load' }, { c: 'plain', v: '(' }, { c: 'str', v: '"./knowledge_base"' }, { c: 'plain', v: ')' }],
  [],
  [{ c: 'deco', v: '@app.post' }, { c: 'plain', v: '(' }, { c: 'str', v: '"/ask"' }, { c: 'plain', v: ')' }],
  [{ c: 'kw', v: 'async' }, { c: 'plain', v: ' ' }, { c: 'kw', v: 'def' }, { c: 'plain', v: ' ' }, { c: 'fn', v: 'query' }, { c: 'plain', v: '(q: ' }, { c: 'type', v: 'str' }, { c: 'plain', v: '):' }],
  [{ c: 'plain', v: '    chain = RetrievalQA.' }, { c: 'fn', v: 'from_retriever' }, { c: 'plain', v: '(' }],
  [{ c: 'plain', v: '        retriever=db.' }, { c: 'fn', v: 'as_retriever' }, { c: 'plain', v: '(),' }],
  [{ c: 'plain', v: '    )' }],
  [{ c: 'kw', v: '    return' }, { c: 'plain', v: ' {' }, { c: 'str', v: '"answer"' }, { c: 'plain', v: ': chain.' }, { c: 'fn', v: 'run' }, { c: 'plain', v: '(q)}' }],
]

const CLR = {
  comment: 'text-slate-500',
  kw:      'text-cyan-400',
  mod:     'text-amber-300',
  fn:      'text-emerald-300',
  var:     'text-sky-300',
  str:     'text-amber-200/90',
  deco:    'text-violet-400',
  type:    'text-teal-300',
  plain:   'text-slate-300',
}

export default function CodeWindow() {
  const [ref, inView] = useInView(0.3)
  const [visibleCount, setVisibleCount] = useState(0)

  useEffect(() => {
    if (!inView) return
    let cancelled = false
    let i = 0
    const step = () => {
      if (cancelled) return
      i++
      setVisibleCount(i)
      if (i < LINES.length) setTimeout(step, i < 5 ? 110 : 90)
    }
    const t = setTimeout(step, 200)
    return () => { cancelled = true; clearTimeout(t) }
  }, [inView])

  return (
    <div
      ref={ref}
      className="w-full glass border border-emerald-500/12 rounded-2xl overflow-hidden shadow-2xl shadow-black/40 hover:border-emerald-500/25 transition-all duration-300"
    >
      {/* ── Window chrome ── */}
      <div className="flex items-center gap-2 px-4 py-2.5 bg-black/25 border-b border-emerald-500/8">
        {/* Traffic lights */}
        <div className="flex gap-1.5 flex-shrink-0">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-400/50" />
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/60" />
        </div>
        {/* File tab */}
        <div className="flex items-center gap-1.5 ml-3 bg-emerald-950/40 border border-emerald-500/15 px-3 py-1 rounded-md">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400/70" />
          <span className="text-slate-400 text-xs font-mono">rag_assistant.py</span>
        </div>
        {/* Language badge */}
        <span className="ml-auto text-[10px] font-mono text-slate-600 bg-emerald-950/30 px-2 py-0.5 rounded">
          Python
        </span>
      </div>

      {/* ── Code body ── */}
      <div className="p-4 font-mono text-xs leading-[1.75] overflow-x-auto">
        {LINES.map((tokens, i) => (
          <div
            key={i}
            className={`flex gap-3 transition-all duration-200 ${
              i < visibleCount ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {/* Line number */}
            <span className="text-slate-700 select-none w-4 text-right flex-shrink-0">{i + 1}</span>

            {/* Tokens */}
            <span>
              {tokens.length === 0 ? (
                <span>&nbsp;</span>
              ) : (
                tokens.map((tok, j) => (
                  <span key={j} className={CLR[tok.c]}>{tok.v}</span>
                ))
              )}

              {/* Blinking cursor on the last revealed line */}
              {i === visibleCount - 1 && visibleCount < LINES.length && (
                <span className="inline-block w-1.5 h-[1em] bg-emerald-400 animate-blink align-middle ml-px" />
              )}
            </span>
          </div>
        ))}

        {/* Final cursor after all lines */}
        {visibleCount >= LINES.length && (
          <div className="flex gap-3 mt-0.5">
            <span className="text-slate-700 select-none w-4 text-right flex-shrink-0">&nbsp;</span>
            <span className="inline-block w-1.5 h-[1em] bg-emerald-400 animate-blink align-middle" />
          </div>
        )}
      </div>

      {/* ── Status bar ── */}
      <div className="flex items-center justify-between px-4 py-1.5 bg-emerald-600/10 border-t border-emerald-500/10 text-[10px] font-mono text-slate-600">
        <div className="flex items-center gap-3">
          <span className="text-emerald-600">● Python 3.11</span>
          <span>UTF-8</span>
        </div>
        <div className="flex items-center gap-3">
          <span>Ln {Math.min(visibleCount, LINES.length)}</span>
          <span className="text-emerald-600/70">Jay Patel</span>
        </div>
      </div>
    </div>
  )
}
