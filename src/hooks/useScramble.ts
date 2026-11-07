import { useEffect, useState } from 'react'

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*+=/<>'

/** Terminal "decode": characters cycle through glyphs and lock in left to right. */
export function useScramble(text: string, active: boolean, duration = 700) {
  const [out, setOut] = useState(text)

  useEffect(() => {
    if (!active) return
    let frame = 0
    const total = Math.max(8, Math.round(duration / 33))
    const t = window.setInterval(() => {
      frame += 1
      const locked = Math.floor((frame / total) * text.length)
      setOut(
        text
          .split('')
          .map((c, i) => (i < locked || c === ' ' ? c : GLYPHS[(Math.random() * GLYPHS.length) | 0]))
          .join(''),
      )
      if (frame >= total) {
        window.clearInterval(t)
        setOut(text)
      }
    }, 33)
    return () => window.clearInterval(t)
  }, [text, active, duration])

  return out
}
