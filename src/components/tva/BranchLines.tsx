import { motion, useReducedMotion } from 'motion/react'

/**
 * The Sacred Timeline: a cream main line with orange branches peeling off
 * (reference 05). Draws itself in when scrolled into view.
 */

const MAIN = 'M0 60 C120 52 200 70 320 58 S520 50 640 62 S840 70 960 56 S1100 60 1200 58'

// [x, y, dx, dy] branch start and sweep
const BRANCHES: [number, number, number, number][] = [
  [110, 56, 110, -48],
  [160, 60, 120, 40],
  [300, 58, 90, -32],
  [400, 56, 130, 30],
  [520, 54, 110, -36],
  [590, 60, 90, -50],
  [700, 64, 140, 34],
  [820, 66, 80, -40],
  [900, 60, 120, 28],
  [1010, 58, 110, -44],
]

export function BranchLines({ className = '' }: { className?: string }) {
  const reduce = useReducedMotion()
  const draw = (delay: number) =>
    reduce
      ? { initial: { opacity: 0 }, whileInView: { opacity: 1 } }
      : {
          initial: { pathLength: 0, opacity: 0 },
          whileInView: { pathLength: 1, opacity: 1 },
          transition: { duration: 1.1, delay, ease: [0.2, 0.9, 0.1, 1] as const },
        }

  return (
    <svg viewBox="0 0 1200 120" className={className} aria-hidden="true" preserveAspectRatio="none">
      <defs>
        <filter id="branch-glow" x="-10%" y="-50%" width="120%" height="200%">
          <feGaussianBlur stdDeviation="2.4" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <g filter="url(#branch-glow)" fill="none" strokeLinecap="round">
        {BRANCHES.map(([x, y, dx, dy], i) => (
          <motion.path
            key={i}
            d={`M${x} ${y} q${dx * 0.45} ${dy * 0.15} ${dx} ${dy}`}
            stroke="var(--color-tva-orange)"
            strokeWidth={2}
            viewport={{ once: true }}
            {...draw(0.5 + i * 0.08)}
          />
        ))}
        <motion.path d={MAIN} stroke="#f3e6cf" strokeWidth={3} viewport={{ once: true }} {...draw(0)} />
      </g>
    </svg>
  )
}
