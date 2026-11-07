import { useState, type MouseEvent, type ReactNode } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'

/**
 * Primary/secondary call to action. The plain label is always the big text;
 * the themed line is flavour underneath. Pressing it leaves a quick ink stamp.
 */
export function TvaButton({
  label,
  themed,
  href,
  onClick,
  variant = 'primary',
  icon,
  disabledNote,
  className = '',
}: {
  label: string
  themed?: string
  /** `null` renders a not-yet-live state with `disabledNote`. */
  href?: string | null
  onClick?: (e: MouseEvent<HTMLElement>) => void
  variant?: 'primary' | 'secondary'
  icon?: ReactNode
  disabledNote?: string
  className?: string
}) {
  const reduce = useReducedMotion()
  const [stamps, setStamps] = useState<{ id: number; x: number; y: number }[]>([])
  const pending = href === null

  const press = (e: MouseEvent<HTMLElement>) => {
    if (!reduce) {
      const r = e.currentTarget.getBoundingClientRect()
      const id = Date.now()
      setStamps((s) => [...s, { id, x: e.clientX - r.left, y: e.clientY - r.top }])
      window.setTimeout(() => setStamps((s) => s.filter((x) => x.id !== id)), 650)
    }
    onClick?.(e)
  }

  const base =
    'relative isolate inline-flex min-h-14 flex-col items-start justify-center overflow-hidden rounded-md px-6 py-2.5 text-left select-none'
  const look =
    variant === 'primary'
      ? 'bg-tva-orange text-crt-black shadow-[0_0_0_2px_var(--color-crt-black),0_0_0_4px_var(--color-tva-orange),0_0_32px_rgb(228_131_74/0.35)] hover:bg-tva-amber'
      : 'border-2 border-tva-orange text-tva-orange hover:bg-tva-orange/10'

  const content = (
    <>
      <span className="t-display flex items-center gap-2 text-2xl font-bold">
        {label}
        {icon}
      </span>
      {themed && (
        <span className={`t-meta text-[0.6rem] ${variant === 'primary' ? 'text-crt-black/75' : 'text-orange-dim'}`}>
          {pending && disabledNote ? disabledNote : themed}
        </span>
      )}
      <AnimatePresence>
        {stamps.map((s) => (
          <motion.span
            key={s.id}
            aria-hidden="true"
            initial={{ scale: 1.8, opacity: 0, rotate: -18, x: '-50%', y: '-50%' }}
            animate={{ scale: 1, opacity: 0.85, rotate: -10, x: '-50%', y: '-50%' }}
            exit={{ opacity: 0 }}
            transition={{ type: 'spring', stiffness: 700, damping: 20 }}
            className="stamp-ink pointer-events-none absolute rounded border-2 border-ink-red px-1.5 text-xs font-bold tracking-widest text-ink-red"
            style={{ left: s.x, top: s.y }}
          >
            PROCESSED
          </motion.span>
        ))}
      </AnimatePresence>
    </>
  )

  const react = variant === 'primary' ? () => window.dispatchEvent(new CustomEvent('mm:react', { detail: 'register' })) : undefined

  const motionProps = reduce
    ? {}
    : { whileHover: { y: -2 }, whileTap: { scale: 0.96, rotate: -0.8 }, transition: { type: 'spring' as const, stiffness: 600, damping: 25 } }

  if (href) {
    const external = /^https?:/.test(href)
    return (
      <motion.a
        href={href}
        onClick={press}
        onMouseEnter={react}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        className={`${base} ${look} ${className}`}
        {...motionProps}
      >
        {content}
      </motion.a>
    )
  }

  return (
    <motion.button type="button" onClick={press} onMouseEnter={react} className={`${base} ${look} ${className}`} {...motionProps}>
      {content}
    </motion.button>
  )
}
