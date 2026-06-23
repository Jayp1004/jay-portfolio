import { useEffect, useRef, useState, useCallback } from 'react'

// ── Constants ────────────────────────────────────────────────
const CELL = 22
const COLS = 21
const ROWS = 18
const GW   = CELL * COLS  // 462
const GH   = CELL * ROWS  // 396

const DEATH_MSGS = [
  ['NullPointerException',   'snake.isAlive() returned null 💀'],
  ['Segmentation fault',     'Core dumped. RIP snake process. 🪦'],
  ['Error 404',              'Survival skill not found. Have you tried Stack Overflow?'],
  ['git push --rejected',    'Wall refused your changes. Check your HEAD. ⛔'],
  ['RuntimeError',           'Cannot eat yourself — circular dependency detected 🔄'],
  ['FATAL HEAP ERROR',       'Ran out of snacks AND lives simultaneously 📦'],
  ['Permission denied',      'sudo give-me-a-life — nope, not even root 🚫'],
  ['TypeError',              'wall.isFood is not a function. Nice try. 🧱'],
  ['StackOverflowError',     'You called wall() too many times recursively 🔢'],
  ['npm ERR!',               'peer dep: snake@latest requires brain@>=2.0.0 🧠'],
  ['SyntaxError',            'Unexpected wall at position (x,y). Fix your path. 🛑'],
  ['OutOfMemoryError',       'Heap exhausted. Try garbage-collecting your life choices ♻️'],
]

const LEVEL_MSGS = [
  '', '', '🐛 Bug found! Speed increasing…',
  '👀 Git blame activated. Good luck.',
  '🔥 Debugging intensifies. Touch grass?',
  '💼 Senior Dev Mode: ENGAGED',
  '🚀 10× Developer unlocked. Impressive.',
  '🤖 AI is taking over your snake',
  '🧠 You ARE the algorithm now.',
  '☕ Caffeine dosage: critical',
]

// ── Helpers ──────────────────────────────────────────────────
function randCell(snake) {
  let p
  do { p = { x: Math.floor(Math.random() * COLS), y: Math.floor(Math.random() * ROWS) } }
  while (snake.some(s => s.x === p.x && s.y === p.y))
  return p
}

function burst(cx, cy) {
  return Array.from({ length: 22 }, (_, i) => {
    const a = (i / 22) * Math.PI * 2 + Math.random() * 0.35
    const v = 1.4 + Math.random() * 2.8
    return {
      x: cx, y: cy,
      vx: Math.cos(a) * v,
      vy: Math.sin(a) * v - 1.2,
      life: 1,
      decay: 0.015 + Math.random() * 0.013,
      size: 1.8 + Math.random() * 2.5,
      col: Math.random() > 0.45 ? '#22d3ee' : '#34d399',
    }
  })
}

// ── Canvas renderer ──────────────────────────────────────────
function render(ctx, g, ts) {
  ctx.fillStyle = '#030a06'
  ctx.fillRect(0, 0, GW, GH)

  // Grid
  ctx.strokeStyle = 'rgba(52,211,153,0.05)'
  ctx.lineWidth = 1
  for (let x = 0; x <= COLS; x++) {
    ctx.beginPath(); ctx.moveTo(x * CELL, 0); ctx.lineTo(x * CELL, GH); ctx.stroke()
  }
  for (let y = 0; y <= ROWS; y++) {
    ctx.beginPath(); ctx.moveTo(0, y * CELL); ctx.lineTo(GW, y * CELL); ctx.stroke()
  }

  if (!g) return

  // Food (pulsing glow)
  const pulse = 0.5 + 0.5 * Math.sin(ts * 0.003)
  const fcx = g.food.x * CELL + CELL / 2
  const fcy = g.food.y * CELL + CELL / 2
  ctx.save()
  ctx.shadowBlur = 18 + pulse * 14; ctx.shadowColor = '#22d3ee'
  ctx.fillStyle = `rgba(34,211,238,${0.8 + pulse * 0.2})`
  ctx.beginPath(); ctx.arc(fcx, fcy, CELL * 0.3 + pulse * 2.5, 0, Math.PI * 2); ctx.fill()
  ctx.shadowBlur = 0
  ctx.fillStyle = '#e0f9ff'
  ctx.beginPath(); ctx.arc(fcx, fcy, CELL * 0.1, 0, Math.PI * 2); ctx.fill()
  ctx.restore()

  // Snake (draw tail → head for correct glow layering)
  const len = g.snake.length
  ;[...g.snake].reverse().forEach((seg, ri) => {
    const i = len - 1 - ri
    const isHead = i === 0
    const alpha = Math.max(0.3, 1 - (i / len) * 0.6)
    const pad = isHead ? 1 : 2
    const rx = seg.x * CELL + pad, ry = seg.y * CELL + pad
    const rw = CELL - pad * 2,    rh = CELL - pad * 2

    ctx.save()
    ctx.shadowBlur = isHead ? 16 : 7
    ctx.shadowColor = '#34d399'
    ctx.fillStyle = isHead
      ? `rgba(52,211,153,${alpha})`
      : `rgba(16,185,129,${alpha})`
    ctx.beginPath()
    if (ctx.roundRect) ctx.roundRect(rx, ry, rw, rh, isHead ? 7 : 4)
    else ctx.rect(rx, ry, rw, rh)
    ctx.fill()

    // Snake eyes — follow direction
    if (isHead) {
      const cx = rx + rw / 2, cy = ry + rh / 2
      const o = rw * 0.24
      const [e1, e2] = g.dir.x === 1  ? [[cx + o, cy - o], [cx + o, cy + o]]
                     : g.dir.x === -1 ? [[cx - o, cy - o], [cx - o, cy + o]]
                     : g.dir.y === -1 ? [[cx - o, cy - o], [cx + o, cy - o]]
                     :                  [[cx - o, cy + o], [cx + o, cy + o]]
      ctx.shadowBlur = 0; ctx.fillStyle = '#030a06'
      ;[e1, e2].forEach(([ex, ey]) => {
        ctx.beginPath(); ctx.arc(ex, ey, 2.4, 0, Math.PI * 2); ctx.fill()
        ctx.fillStyle = 'rgba(255,255,255,0.75)'
        ctx.beginPath(); ctx.arc(ex + 0.6, ey - 0.6, 0.9, 0, Math.PI * 2); ctx.fill()
        ctx.fillStyle = '#030a06'
      })
    }
    ctx.restore()
  })

  // Particles
  for (let i = g.particles.length - 1; i >= 0; i--) {
    const p = g.particles[i]
    p.x += p.vx; p.y += p.vy; p.vy += 0.07; p.life -= p.decay
    if (p.life <= 0) { g.particles.splice(i, 1); continue }
    ctx.save()
    ctx.globalAlpha = p.life * p.life
    ctx.shadowBlur = 8; ctx.shadowColor = p.col; ctx.fillStyle = p.col
    ctx.beginPath(); ctx.arc(p.x, p.y, p.size * Math.sqrt(p.life), 0, Math.PI * 2); ctx.fill()
    ctx.restore()
  }
}

// ── GamePage ─────────────────────────────────────────────────
export default function GamePage({ onBack }) {
  const canvasRef  = useRef(null)
  const g          = useRef(null)
  const rafRef     = useRef(null)
  const phaseRef   = useRef('start')

  const [phase,    setPhase]    = useState('start')
  const [score,    setScore]    = useState(0)
  const [level,    setLevel]    = useState(1)
  const [death,    setDeath]    = useState(null)
  const [levelMsg, setLevelMsg] = useState('')
  const [hiScore,  setHiScore]  = useState(() =>
    parseInt(localStorage.getItem('jp-snake-hi') || '0')
  )
  const [newHi, setNewHi] = useState(false)

  const syncPhase = (p) => { phaseRef.current = p; setPhase(p) }

  // ── Main loop ──
  const loop = useCallback((ts) => {
    const canvas = canvasRef.current
    if (!canvas) return
    render(canvas.getContext('2d'), g.current, ts)

    const cur = g.current
    if (cur && phaseRef.current === 'playing' && ts - cur.lastTick >= cur.speed) {
      cur.lastTick = ts
      cur.dir = { ...cur.nextDir }

      const head = { x: cur.snake[0].x + cur.dir.x, y: cur.snake[0].y + cur.dir.y }
      const wallHit = head.x < 0 || head.x >= COLS || head.y < 0 || head.y >= ROWS
      const selfHit = cur.snake.some(s => s.x === head.x && s.y === head.y)

      if (wallHit || selfHit) {
        const d   = DEATH_MSGS[Math.floor(Math.random() * DEATH_MSGS.length)]
        const hi  = Math.max(cur.score, parseInt(localStorage.getItem('jp-snake-hi') || '0'))
        localStorage.setItem('jp-snake-hi', String(hi))
        setHiScore(hi)
        setNewHi(cur.score > 0 && cur.score >= hi)
        setDeath(d)
        syncPhase('over')
      } else {
        cur.snake.unshift(head)
        if (head.x === cur.food.x && head.y === cur.food.y) {
          cur.score += 10
          cur.particles.push(...burst(head.x * CELL + CELL / 2, head.y * CELL + CELL / 2))
          cur.food = randCell(cur.snake)
          const lv = Math.floor(cur.score / 50) + 1
          if (lv > cur.level) {
            cur.level = lv
            cur.speed = Math.max(52, 148 - (lv - 1) * 17)
            const lm = LEVEL_MSGS[Math.min(lv, LEVEL_MSGS.length - 1)]
            if (lm) { setLevelMsg(lm); setTimeout(() => setLevelMsg(''), 2400) }
          }
          setScore(cur.score)
          setLevel(cur.level)
        } else {
          cur.snake.pop()
        }
      }
    }
    rafRef.current = requestAnimationFrame(loop)
  }, [])

  useEffect(() => {
    rafRef.current = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(rafRef.current)
  }, [loop])

  // ── Start / restart ──
  const startGame = useCallback(() => {
    g.current = {
      snake:    [{ x: 11, y: 9 }, { x: 10, y: 9 }, { x: 9, y: 9 }],
      dir:      { x: 1, y: 0 },
      nextDir:  { x: 1, y: 0 },
      food:     { x: 16, y: 9 },
      particles: [],
      score: 0, level: 1, speed: 148,
      lastTick: performance.now(),
    }
    setScore(0); setLevel(1); setDeath(null); setLevelMsg(''); setNewHi(false)
    syncPhase('playing')
  }, [])

  // ── Keyboard ──
  useEffect(() => {
    const KM = {
      ArrowUp:    {x:0,y:-1}, w:{x:0,y:-1}, W:{x:0,y:-1},
      ArrowDown:  {x:0,y:1},  s:{x:0,y:1},  S:{x:0,y:1},
      ArrowLeft:  {x:-1,y:0}, a:{x:-1,y:0}, A:{x:-1,y:0},
      ArrowRight: {x:1,y:0},  d:{x:1,y:0},  D:{x:1,y:0},
    }
    const onKey = (e) => {
      if ([' ', 'Enter'].includes(e.key) &&
          ['start','over'].includes(phaseRef.current)) {
        e.preventDefault(); startGame(); return
      }
      const key = e.key.toLowerCase()
      if (key === 'p' && phaseRef.current === 'playing') {
        e.preventDefault(); syncPhase('paused'); return
      }
      if (key === 'p' && phaseRef.current === 'paused') {
        e.preventDefault()
        if (g.current) g.current.lastTick = performance.now()
        syncPhase('playing'); return
      }
      if (key === 'escape') { e.preventDefault(); onBack(); return }
      if (phaseRef.current !== 'playing') return
      const nd = KM[e.key]; if (!nd) return
      e.preventDefault()
      const cur = g.current; if (!cur) return
      if (nd.x === -cur.dir.x && nd.y === -cur.dir.y) return
      cur.nextDir = nd
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [startGame, onBack])

  // ── Swipe ──
  useEffect(() => {
    let tx = 0, ty = 0
    const onS = (e) => { tx = e.touches[0].clientX; ty = e.touches[0].clientY }
    const onE = (e) => {
      const dx = e.changedTouches[0].clientX - tx
      const dy = e.changedTouches[0].clientY - ty
      const cur = g.current
      if (!cur || phaseRef.current !== 'playing') return
      if (Math.abs(dx) < 14 && Math.abs(dy) < 14) return
      const nd = Math.abs(dx) > Math.abs(dy)
        ? (dx > 0 ? {x:1,y:0} : {x:-1,y:0})
        : (dy > 0 ? {x:0,y:1} : {x:0,y:-1})
      if (nd.x === -cur.dir.x && nd.y === -cur.dir.y) return
      cur.nextDir = nd
    }
    window.addEventListener('touchstart', onS, { passive: true })
    window.addEventListener('touchend',   onE, { passive: true })
    return () => {
      window.removeEventListener('touchstart', onS)
      window.removeEventListener('touchend',   onE)
    }
  }, [])

  const steer = (nd) => {
    if (phaseRef.current !== 'playing') return
    const cur = g.current; if (!cur) return
    if (nd.x === -cur.dir.x && nd.y === -cur.dir.y) return
    cur.nextDir = nd
  }

  return (
    <div className="min-h-screen bg-[#030a06] flex flex-col items-center justify-start md:justify-center relative overflow-x-hidden px-4 pt-5 pb-8 md:py-10 animate-reveal-up">

      {/* Background */}
      <div className="absolute inset-0 hero-grid opacity-30 pointer-events-none" />
      <div className="absolute top-1/4 left-1/5 w-96 h-96 bg-emerald-600/6 rounded-full blur-[140px] animate-orb pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/5 w-80 h-80 bg-cyan-500/5 rounded-full blur-[110px] animate-orb pointer-events-none" style={{ animationDelay: '5s' }} />

      {/* ── Header ── */}
      <div className="relative z-10 w-full max-w-[462px] mb-3">
        <div className="flex items-center justify-between mb-2.5">
          <button
            onClick={onBack}
            className="flex items-center gap-1.5 text-slate-500 hover:text-emerald-400 text-xs font-mono transition-colors group"
          >
            <svg className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            cd ../portfolio
          </button>

          <div className="flex items-center gap-2 text-emerald-400 font-mono font-bold text-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            snake.exe
          </div>

          <div className="text-right font-mono text-[11px] text-slate-600">
            HI <span className="text-emerald-600 font-bold">{hiScore}</span>
          </div>
        </div>

        {/* Score bar */}
        <div className="glass border border-emerald-500/10 rounded-xl px-3 py-2 md:px-4 md:py-2.5 flex items-center justify-between font-mono text-xs">
          <span className="text-slate-600">score <span className="text-white font-bold">{score}</span></span>
          <span className="text-slate-600">level <span className="text-emerald-400 font-bold">{level}</span></span>
          <span className="text-slate-600">
            speed <span className="text-cyan-400 font-bold">
              {level === 1 ? '1×' : level <= 3 ? '1.5×' : level <= 5 ? '2×' : level <= 7 ? '3×' : '4×+'}
            </span>
          </span>
        </div>
      </div>

      {/* ── Canvas wrapper ── */}
      <div className="relative z-10 w-full max-w-[462px]">
        <div className="relative glass border border-emerald-500/15 rounded-2xl overflow-hidden shadow-2xl shadow-black/70 hover:border-emerald-500/25 transition-colors duration-300">
          {/* Top accent */}
          <div className="h-0.5 bg-gradient-to-r from-emerald-500 via-cyan-400 to-teal-500" />

          <canvas
            ref={canvasRef}
            width={GW}
            height={GH}
            style={{ display: 'block', width: '100%', height: 'auto' }}
          />

          {/* ── START overlay ── */}
          {phase === 'start' && (
            <div className="absolute inset-0 bg-[#030a06]/85 backdrop-blur-sm flex flex-col items-center justify-center px-4 py-3 gap-2">
              <div className="text-4xl md:text-5xl select-none" style={{ animation: 'float 3s ease-in-out infinite' }}>🐍</div>
              <h2 className="text-lg md:text-2xl font-extrabold text-white font-mono">snake.exe</h2>
              <p className="text-slate-500 text-[10px] md:text-xs font-mono text-center">// a developer's greatest threat to productivity</p>

              <div className="hidden md:flex flex-col items-center gap-1.5 text-center">
                <div className="flex items-center justify-center gap-2 text-slate-400 text-[11px] font-mono">
                  <kbd className="px-2 py-0.5 bg-white/5 border border-white/10 rounded text-[10px]">WASD</kbd>
                  <span>/</span>
                  <kbd className="px-2 py-0.5 bg-white/5 border border-white/10 rounded text-[10px]">↑ ↓ ← →</kbd>
                  <span>to steer</span>
                </div>
                <div className="text-slate-700 text-[10px] font-mono">
                  eat <span className="text-cyan-400">cyan</span> dots • don't hit walls
                </div>
              </div>

              <p className="md:hidden text-slate-600 text-[10px] font-mono text-center">
                Use the D-pad below • eat <span className="text-cyan-400">cyan</span> dots
              </p>

              <button
                onClick={startGame}
                className="btn-glow bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-6 py-2.5 md:px-8 md:py-3 rounded-xl font-mono text-sm transition-all duration-200 hover:shadow-lg hover:shadow-emerald-500/30 mt-1"
              >
                &gt;_ start_game.sh
              </button>
              <p className="text-slate-700 text-[10px] font-mono hidden md:block">or press SPACE / ENTER</p>
            </div>
          )}

          {/* ── PAUSE overlay ── */}
          {phase === 'paused' && (
            <div className="absolute inset-0 bg-[#030a06]/75 backdrop-blur-sm flex flex-col items-center justify-center gap-2">
              <div className="text-4xl">⏸</div>
              <h2 className="text-xl font-bold text-white font-mono">PAUSED</h2>
              <p className="text-slate-500 text-xs font-mono">// coffee break — you've earned it</p>
              <button
                onClick={() => {
                  if (g.current) g.current.lastTick = performance.now()
                  syncPhase('playing')
                }}
                className="mt-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold px-6 py-2.5 rounded-xl font-mono text-sm transition-all"
              >
                &gt;_ resume()
              </button>
            </div>
          )}

          {/* ── GAME OVER overlay ── */}
          {phase === 'over' && death && (
            <div className="absolute inset-0 bg-[#030a06]/90 backdrop-blur-sm flex flex-col items-center justify-center px-4 py-3 gap-2">
              <div className="text-4xl select-none" style={{ animation: 'float 3s ease-in-out infinite' }}>💀</div>
              <h2 className="text-xl font-extrabold text-red-400 font-mono">GAME OVER</h2>

              {/* Error card */}
              <div className="w-full glass border border-red-500/18 rounded-xl px-3 py-2.5 text-center">
                <p className="text-red-400 font-bold text-[11px] font-mono mb-1 flex items-center justify-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-400 flex-shrink-0" />
                  {death[0]}
                </p>
                <p className="text-slate-400 text-[10px] font-mono leading-relaxed">{death[1]}</p>
              </div>

              {/* Score comparison */}
              <div className="flex items-center gap-6 font-mono text-center">
                <div>
                  <div className="text-2xl font-extrabold text-white">{score}</div>
                  <div className="text-[10px] text-slate-600">SCORE</div>
                </div>
                <div className="w-px h-8 bg-emerald-500/15" />
                <div>
                  <div className="text-2xl font-extrabold text-emerald-400">{hiScore}</div>
                  <div className="text-[10px] text-slate-600">BEST</div>
                </div>
              </div>

              {newHi && (
                <p className="text-emerald-400 text-[11px] font-mono font-bold animate-pulse">
                  🏆 New high score!
                </p>
              )}

              <div className="flex gap-3">
                <button
                  onClick={startGame}
                  className="btn-glow bg-emerald-600 hover:bg-emerald-500 text-white font-semibold px-4 py-2 rounded-xl font-mono text-sm transition-all"
                >
                  ↺ retry
                </button>
                <button
                  onClick={onBack}
                  className="glass border border-emerald-500/20 hover:border-emerald-500/40 text-white font-semibold px-4 py-2 rounded-xl font-mono text-sm transition-all"
                >
                  ← back
                </button>
              </div>
            </div>
          )}

          {/* ── Level-up toast ── */}
          {levelMsg && (
            <div className="absolute top-2 left-1/2 -translate-x-1/2 whitespace-nowrap bg-emerald-500/20 border border-emerald-500/40 backdrop-blur-sm text-emerald-300 text-[10px] font-mono font-bold px-3 py-1 rounded-full animate-reveal-up pointer-events-none">
              {levelMsg}
            </div>
          )}
        </div>

        {/* ── Mobile D-pad ── */}
        <div className="flex flex-col items-center gap-2 mt-4 md:hidden select-none">
          <DBtn onClick={() => steer({x:0,y:-1})}>▲</DBtn>
          <div className="flex gap-2">
            <DBtn onClick={() => steer({x:-1,y:0})}>◄</DBtn>
            <DBtn onClick={() => {
              if (phaseRef.current === 'start' || phaseRef.current === 'over') startGame()
              else if (phaseRef.current === 'playing') syncPhase('paused')
              else if (phaseRef.current === 'paused') {
                if (g.current) g.current.lastTick = performance.now()
                syncPhase('playing')
              }
            }}>
              {phase === 'playing' ? '⏸' : '▶'}
            </DBtn>
            <DBtn onClick={() => steer({x:1,y:0})}>►</DBtn>
          </div>
          <DBtn onClick={() => steer({x:0,y:1})}>▼</DBtn>
        </div>
      </div>

      {/* ── Footer hint ── */}
      <div className="relative z-10 mt-4 text-center space-y-1">
        <p className="text-slate-700 text-[10px] font-mono hidden md:block">
          WASD / ↑↓←→ move &nbsp;•&nbsp; P pause &nbsp;•&nbsp; ESC back to portfolio
        </p>
        <p className="text-slate-800 text-[9px] font-mono">
          // built with React &amp; Canvas API &nbsp;•&nbsp; Jay Patel &copy; {new Date().getFullYear()}
        </p>
      </div>
    </div>
  )
}

function DBtn({ onClick, children }) {
  return (
    <button
      onPointerDown={(e) => { e.preventDefault(); onClick() }}
      className="w-16 h-16 glass border border-emerald-500/20 rounded-2xl text-emerald-400 text-2xl flex items-center justify-center hover:bg-emerald-500/15 hover:border-emerald-500/40 active:scale-90 active:bg-emerald-500/20 transition-all touch-none shadow-lg shadow-black/30"
    >
      {children}
    </button>
  )
}
