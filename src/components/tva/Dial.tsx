import { motion, useReducedMotion } from 'motion/react'

/** Analog gauge: the arc fills and the needle swings to `fill` (0–1) when scrolled into view. */
export function Dial({ value, label, note, fill }: { value: string; label: string; note: string; fill: number }) {
  const reduce = useReducedMotion()
  const sweep = 240 // degrees of travel, from -120 to +120
  const r = 70
  // Arc from -120° to +120° (0° = straight up).
  const pt = (deg: number) => {
    const a = ((deg - 90) * Math.PI) / 180
    return `${(Math.cos(a) * r).toFixed(2)} ${(Math.sin(a) * r).toFixed(2)}`
  }
  const arc = `M ${pt(-120)} A ${r} ${r} 0 1 1 ${pt(120)}`
  const viewport = { once: true, amount: 0.6 }

  return (
    <figure className="flex flex-col items-center text-center">
      <div className="relative w-full max-w-[220px]">
        <svg viewBox="-90 -92 180 132" className="w-full" aria-hidden="true">
          {Array.from({ length: 25 }, (_, i) => {
            const deg = -120 + (i * sweep) / 24
            return (
              <line
                key={i}
                x1={0}
                y1={-80}
                x2={0}
                y2={i % 4 === 0 ? -88 : -84}
                stroke="var(--color-orange-dim)"
                strokeWidth={i % 4 === 0 ? 2 : 1}
                transform={`rotate(${deg})`}
              />
            )
          })}
          <path d={arc} fill="none" stroke="var(--color-crt-grid)" strokeWidth={10} strokeLinecap="round" />
          <motion.path
            d={arc}
            fill="none"
            stroke="var(--color-tva-orange)"
            strokeWidth={10}
            strokeLinecap="round"
            initial={{ pathLength: reduce ? fill : 0 }}
            whileInView={{ pathLength: fill }}
            viewport={viewport}
            transition={{ duration: 1.4, ease: [0.2, 0.9, 0.1, 1] }}
            style={{ filter: 'drop-shadow(0 0 6px rgb(240 162 74 / 0.6))' }}
          />
          {/* rotate around the needle's base (the dial centre), not its middle */}
          <motion.path
            d="M-3 0 L0 -62 L3 0 Z"
            fill="var(--color-paper)"
            style={{ originX: '50%', originY: '100%' }}
            initial={{ rotate: reduce ? -120 + fill * sweep : -120 }}
            whileInView={{ rotate: -120 + fill * sweep }}
            viewport={viewport}
            transition={{ type: 'spring', stiffness: 60, damping: 9, delay: 0.1 }}
          />
          <circle r={7} fill="var(--color-crt-panel)" stroke="var(--color-paper)" strokeWidth={2} />
        </svg>
      </div>
      <p className="t-display -mt-1 text-5xl font-bold text-paper lg:text-[2.6rem] xl:text-5xl">{value}</p>
      <figcaption className="mt-3">
        <span className="t-display block text-2xl font-semibold text-tva-orange">{label}</span>
        <span className="t-meta mt-1 block text-paper-muted">{note}</span>
      </figcaption>
    </figure>
  )
}
