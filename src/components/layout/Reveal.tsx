import type { ReactNode } from 'react'
import { motion } from 'motion/react'

/** Fades content up once as it scrolls into view. MotionConfig turns it into a plain fade under reduced motion. */
export function Reveal({
  children,
  delay = 0,
  className = '',
  as = 'div',
}: {
  children: ReactNode
  delay?: number
  className?: string
  as?: 'div' | 'li'
}) {
  const Tag = as === 'li' ? motion.li : motion.div
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7, delay, ease: [0.2, 0.9, 0.1, 1] }}
    >
      {children}
    </Tag>
  )
}
