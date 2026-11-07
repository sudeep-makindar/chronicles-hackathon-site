import { motion, useReducedMotion } from 'motion/react'

const TONES = {
  red: 'text-ink-red border-ink-red',
  orange: 'text-tva-orange border-tva-orange',
  green: 'text-chron-green border-chron-green',
} as const

/**
 * Rubber stamp (PROCESSED, CLASSIFIED, PRUNED…). Slams in when it scrolls into
 * view, or when `slam` toggles. Fades in under reduced motion.
 */
export function Stamp({
  text,
  tone = 'red',
  rotate = -8,
  className = '',
  inView = true,
}: {
  text: string
  tone?: keyof typeof TONES
  rotate?: number
  className?: string
  /** Animate on scroll into view (default) or immediately on mount. */
  inView?: boolean
}) {
  const reduce = useReducedMotion()
  const from = reduce ? { opacity: 0, rotate } : { opacity: 0, scale: 2.2, rotate: rotate - 10 }
  const to = { opacity: 0.92, scale: 1, rotate }
  const transition = reduce
    ? { duration: 0.3 }
    : { type: 'spring' as const, stiffness: 520, damping: 22, mass: 0.9 }

  return (
    <motion.span
      initial={from}
      {...(inView ? { whileInView: to, viewport: { once: true, amount: 0.8 } } : { animate: to })}
      transition={transition}
      className={`stamp-ink t-display inline-block rounded-md border-[3px] px-3 py-1 text-2xl font-bold tracking-[0.12em] ${TONES[tone]} ${className}`}
    >
      <span className="block rounded-sm border border-current px-2 py-0.5">{text}</span>
    </motion.span>
  )
}
