import { useEffect, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'

/**
 * Amber TVA reticle that trails the pointer and locks onto links and buttons.
 * Fine pointers only (never on touch); the native cursor stays visible.
 */
export function Cursor() {
  const reduce = useReducedMotion()
  const [enabled, setEnabled] = useState(false)
  const [hot, setHot] = useState(false)
  const [down, setDown] = useState(false)
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.6 })
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.6 })

  useEffect(() => {
    const m = window.matchMedia('(pointer: fine)')
    setEnabled(m.matches && !reduce)
  }, [reduce])

  useEffect(() => {
    if (!enabled) return
    const move = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      setHot(!!(e.target as Element).closest?.('a, button, input, [role="button"]'))
    }
    const press = () => setDown(true)
    const release = () => setDown(false)
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerdown', press)
    window.addEventListener('pointerup', release)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerdown', press)
      window.removeEventListener('pointerup', release)
    }
  }, [enabled, x, y])

  if (!enabled) return null

  return (
    <motion.div aria-hidden="true" className="pointer-events-none fixed top-0 left-0 z-[90] mix-blend-screen" style={{ x: sx, y: sy }}>
      <motion.div
        className="-translate-x-1/2 -translate-y-1/2"
        animate={{ scale: down ? 0.7 : hot ? 1.7 : 1, rotate: hot ? 45 : 0 }}
        transition={{ type: 'spring', stiffness: 400, damping: 22 }}
      >
        <svg width="34" height="34" viewBox="-17 -17 34 34">
          <circle r="11" fill="none" stroke="#f0a24a" strokeWidth="1.4" strokeDasharray="5 3.6" />
          <path d="M0 -16 V-12 M0 16 V12 M-16 0 H-12 M16 0 H12" stroke="#f0a24a" strokeWidth="1.6" />
          <circle r="1.6" fill="#f0a24a" />
        </svg>
      </motion.div>
    </motion.div>
  )
}
