import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'

/**
 * Manila case-file folder with a tab. Hover lifts the folder and peeks the
 * paper inside. Used for problem-statement tracks, rules and the About file.
 */
export function CaseFile({
  tab,
  number,
  title,
  children,
  stamp,
  className = '',
}: {
  tab: string
  number: string
  title: string
  children?: ReactNode
  stamp?: ReactNode
  className?: string
}) {
  const reduce = useReducedMotion()

  return (
    <motion.article
      className={`group relative pt-7 ${className}`}
      initial="rest"
      whileHover={reduce ? undefined : 'hover'}
      whileFocus={reduce ? undefined : 'hover'}
      animate="rest"
    >
      {/* folder back + tab */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 bottom-0">
        <div className="absolute top-0 left-4 h-8 w-2/5 rounded-t-lg bg-manila shadow-[inset_0_1px_0_rgb(255_255_255/0.3)]">
          <span className="t-meta block truncate px-3 pt-2 text-[0.6rem] text-[#3a2a1c]">{tab}</span>
        </div>
        <div className="absolute inset-x-0 top-6 bottom-0 rounded-lg bg-manila" />
      </div>

      {/* paper sheet peeking out */}
      <motion.div
        aria-hidden="true"
        variants={{ rest: { y: 0 }, hover: { y: -14 } }}
        transition={{ type: 'spring', stiffness: 400, damping: 26 }}
        className="paper-fibre absolute inset-x-5 top-8 h-16 rounded-sm bg-paper shadow-sm"
      />

      {/* folder front */}
      <motion.div
        variants={{ rest: { y: 0, rotate: 0 }, hover: { y: -4, rotate: -0.6 } }}
        transition={{ type: 'spring', stiffness: 400, damping: 26 }}
        className="paper-fibre relative mt-5 min-h-44 rounded-lg bg-brick p-5 pb-16 text-[#2a1c10] shadow-[0_10px_30px_rgb(0_0_0/0.45),inset_0_1px_0_rgb(255_255_255/0.35)]"
      >
        <p className="t-meta text-[#6b4a2c]">File № {number}</p>
        <h3 className="t-display mt-2 text-3xl font-bold text-[#2a1c10]">{title}</h3>
        {children && <div className="mt-2 text-sm leading-relaxed text-[#3a2a1c]">{children}</div>}
        {stamp && <div className="pointer-events-none absolute right-4 bottom-4">{stamp}</div>}
      </motion.div>
    </motion.article>
  )
}
