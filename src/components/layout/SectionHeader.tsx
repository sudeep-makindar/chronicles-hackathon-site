import { useRef } from 'react'
import { useInView, useReducedMotion } from 'motion/react'
import { useScramble } from '../../hooks/useScramble'
import { Reveal } from './Reveal'

/**
 * Section heading: the plain label (matches the nav) as the kicker, the themed
 * title as the big line, which decodes like a terminal readout on arrival.
 */
export function SectionHeader({
  id,
  index,
  label,
  title,
  intro,
  align = 'left',
}: {
  id: string
  index: string
  label: string
  title: string
  intro?: string
  align?: 'left' | 'center'
}) {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLHeadingElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const shown = useScramble(title, inView && !reduce, 650)

  return (
    <Reveal className={align === 'center' ? 'text-center' : ''}>
      <p className="t-meta text-tva-orange">
        <span className="text-orange-dim">{index} //</span> {label}
      </p>
      <h2 ref={ref} id={id} aria-label={title} className="t-display glitch-hover mt-3 text-5xl font-bold text-paper sm:text-7xl">
        <span aria-hidden="true">{shown}</span>
      </h2>
      {intro && (
        <p className={`mt-4 max-w-2xl text-base leading-relaxed text-paper/80 sm:text-lg ${align === 'center' ? 'mx-auto' : ''}`}>
          {intro}
        </p>
      )}
    </Reveal>
  )
}
