import { memo } from 'react'
import { motion } from 'motion/react'

/**
 * One seven-segment digit, drawn in SVG. Unlit segments stay faintly visible,
 * like the TVA department counter (reference 04).
 */

type Seg = 'a' | 'b' | 'c' | 'd' | 'e' | 'f' | 'g'

const DIGITS: Record<string, Seg[]> = {
  '0': ['a', 'b', 'c', 'd', 'e', 'f'],
  '1': ['b', 'c'],
  '2': ['a', 'b', 'g', 'e', 'd'],
  '3': ['a', 'b', 'g', 'c', 'd'],
  '4': ['f', 'g', 'b', 'c'],
  '5': ['a', 'f', 'g', 'c', 'd'],
  '6': ['a', 'f', 'g', 'e', 'd', 'c'],
  '7': ['a', 'b', 'c'],
  '8': ['a', 'b', 'c', 'd', 'e', 'f', 'g'],
  '9': ['a', 'b', 'c', 'd', 'f', 'g'],
  '-': ['g'],
  ' ': [],
}

const H = 4 // half segment thickness

const horiz = (x1: number, x2: number, y: number) =>
  `${x1},${y} ${x1 + H},${y - H} ${x2 - H},${y - H} ${x2},${y} ${x2 - H},${y + H} ${x1 + H},${y + H}`
const vert = (x: number, y1: number, y2: number) =>
  `${x},${y1} ${x + H},${y1 + H} ${x + H},${y2 - H} ${x},${y2} ${x - H},${y2 - H} ${x - H},${y1 + H}`

const SEGMENTS: Record<Seg, string> = {
  a: horiz(7, 43, 5),
  g: horiz(7, 43, 45),
  d: horiz(7, 43, 85),
  f: vert(5, 7, 43),
  b: vert(45, 7, 43),
  e: vert(5, 47, 83),
  c: vert(45, 47, 83),
}

const ALL = Object.keys(SEGMENTS) as Seg[]

export const SevenSegment = memo(function SevenSegment({
  value,
  className = '',
}: {
  value: string
  className?: string
}) {
  const lit = new Set(DIGITS[value] ?? [])
  return (
    <motion.svg
      key={value}
      viewBox="-2 0 54 90"
      className={className}
      aria-hidden="true"
      initial={{ opacity: 0.35 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.28, ease: 'easeOut' }}
    >
      <g transform="skewX(-7) translate(5 0)">
        {ALL.map((s) => (
          <polygon
            key={s}
            points={SEGMENTS[s]}
            className={
              lit.has(s)
                ? 'fill-tva-amber transition-[fill-opacity] duration-150'
                : 'fill-tva-rust/20 transition-[fill-opacity] duration-300'
            }
          />
        ))}
      </g>
    </motion.svg>
  )
})
