import { useState, useEffect } from 'react'

export function useCountUp(target, duration = 1800, inView = false) {
  const [value, setValue] = useState(0)
  const isDecimal = !Number.isInteger(target)

  useEffect(() => {
    if (!inView) return
    let raf
    let startTs = null
    const step = (ts) => {
      if (!startTs) startTs = ts
      const progress = Math.min((ts - startTs) / duration, 1)
      const eased = 1 - (1 - progress) ** 3
      const raw = eased * target
      setValue(isDecimal ? Math.round(raw * 10) / 10 : Math.round(raw))
      if (progress < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [inView, target, duration, isDecimal])

  return value
}
