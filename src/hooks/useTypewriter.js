import { useState, useEffect } from 'react'

export function useTypewriter(words, speed = 75, deleteSpeed = 40, pauseMs = 2200) {
  const [display, setDisplay] = useState('')
  const [wordIdx, setWordIdx] = useState(0)
  const [phase, setPhase] = useState('typing') // typing | pausing | deleting

  useEffect(() => {
    const word = words[wordIdx]

    if (phase === 'typing') {
      if (display.length < word.length) {
        const t = setTimeout(() => setDisplay(word.slice(0, display.length + 1)), speed)
        return () => clearTimeout(t)
      }
      const t = setTimeout(() => setPhase('deleting'), pauseMs)
      return () => clearTimeout(t)
    }

    if (phase === 'deleting') {
      if (display.length > 0) {
        const t = setTimeout(() => setDisplay(display.slice(0, -1)), deleteSpeed)
        return () => clearTimeout(t)
      }
      setWordIdx((i) => (i + 1) % words.length)
      setPhase('typing')
    }
  }, [display, phase, wordIdx, words, speed, deleteSpeed, pauseMs])

  return { display, isTyping: phase === 'typing' }
}
