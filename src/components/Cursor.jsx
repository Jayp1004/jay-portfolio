import { useEffect, useRef, useState } from 'react'

export default function Cursor() {
  const dotRef    = useRef(null)
  const ringRef   = useRef(null)
  const mouse     = useRef({ x: -200, y: -200 })
  const ring      = useRef({ x: -200, y: -200 })
  const rafId     = useRef(null)
  const [hovered, setHovered] = useState(false)
  const [visible, setVisible] = useState(false)
  const [clicked, setClicked] = useState(false)

  useEffect(() => {
    // Only run on real pointer devices
    if (window.matchMedia('(hover: none)').matches) return

    const onMove = (e) => {
      mouse.current = { x: e.clientX, y: e.clientY }
      setVisible(true)
      // Dot follows instantly (no RAF needed — direct style write)
      if (dotRef.current) {
        dotRef.current.style.left = `${e.clientX}px`
        dotRef.current.style.top  = `${e.clientY}px`
      }
    }

    // Lerp ring position each frame
    const lerp = (a, b, t) => a + (b - a) * t
    const tick = () => {
      ring.current.x = lerp(ring.current.x, mouse.current.x, 0.11)
      ring.current.y = lerp(ring.current.y, mouse.current.y, 0.11)
      if (ringRef.current) {
        ringRef.current.style.left = `${ring.current.x}px`
        ringRef.current.style.top  = `${ring.current.y}px`
      }
      rafId.current = requestAnimationFrame(tick)
    }
    rafId.current = requestAnimationFrame(tick)

    const onDown = () => setClicked(true)
    const onUp   = () => setClicked(false)

    // Hover state on interactive elements
    const addListeners = () => {
      document.querySelectorAll('a, button, [role="button"], input, textarea').forEach((el) => {
        el.addEventListener('mouseenter', () => setHovered(true))
        el.addEventListener('mouseleave', () => setHovered(false))
      })
    }
    addListeners()

    // Re-attach as DOM changes
    const mo = new MutationObserver(addListeners)
    mo.observe(document.body, { childList: true, subtree: true })

    document.addEventListener('mousemove',  onMove)
    document.addEventListener('mousedown',  onDown)
    document.addEventListener('mouseup',    onUp)

    return () => {
      document.removeEventListener('mousemove',  onMove)
      document.removeEventListener('mousedown',  onDown)
      document.removeEventListener('mouseup',    onUp)
      cancelAnimationFrame(rafId.current)
      mo.disconnect()
    }
  }, [])

  // Don't render on touch
  if (typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches) return null

  const dotSize  = clicked ? 4 : hovered ? 10 : 6
  const ringSize = clicked ? 20 : hovered ? 48 : 34

  return (
    <>
      {/* ── Core dot ── */}
      <div
        ref={dotRef}
        className="fixed z-[9999] pointer-events-none -translate-x-1/2 -translate-y-1/2 rounded-full will-change-[left,top]"
        style={{
          width:      dotSize,
          height:     dotSize,
          background: '#34d399',
          boxShadow:  '0 0 8px rgba(52,211,153,0.9), 0 0 20px rgba(52,211,153,0.35)',
          opacity:    visible ? 1 : 0,
          transition: 'width .18s, height .18s, opacity .3s, box-shadow .2s',
        }}
      />

      {/* ── Lagging ring ── */}
      <div
        ref={ringRef}
        className="fixed z-[9998] pointer-events-none -translate-x-1/2 -translate-y-1/2 rounded-full will-change-[left,top]"
        style={{
          width:  ringSize,
          height: ringSize,
          border: hovered
            ? '1.5px solid rgba(52,211,153,0.65)'
            : '1px solid rgba(52,211,153,0.3)',
          boxShadow: hovered
            ? '0 0 16px rgba(52,211,153,0.2), inset 0 0 8px rgba(52,211,153,0.05)'
            : '0 0 10px rgba(52,211,153,0.08)',
          opacity:    visible ? 1 : 0,
          transition: 'width .35s cubic-bezier(.22,1,.36,1), height .35s cubic-bezier(.22,1,.36,1), border .2s, opacity .3s',
        }}
      />
    </>
  )
}
