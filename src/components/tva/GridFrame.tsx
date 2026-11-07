import type { ReactNode } from 'react'
import { GlyphMark } from './GlyphMark'

/**
 * Orange-framed panel on the brown grid (references 06 and 08): header rule,
 * caption top-left, glyph mark bottom-right, rotated metadata on the right edge.
 */
export function GridFrame({
  caption,
  sideText,
  children,
  className = '',
  mark = true,
}: {
  caption?: string
  sideText?: string
  children: ReactNode
  className?: string
  mark?: boolean
}) {
  return (
    <div
      className={`tva-grid relative rounded-[14px] border-2 border-tva-orange shadow-[0_0_0_1px_rgb(0_0_0),0_0_40px_rgb(228_131_74/0.12)] ${className}`}
    >
      <div className="flex h-9 items-center border-b-2 border-tva-orange px-4">
        {caption && <span className="t-meta text-tva-orange">{caption}</span>}
      </div>
      {sideText && (
        <span
          aria-hidden="true"
          className="t-crt absolute top-16 right-3 hidden text-base whitespace-nowrap text-orange-dim [writing-mode:vertical-rl] sm:block"
        >
          {sideText}
        </span>
      )}
      <div className="relative">{children}</div>
      {mark && (
        <GlyphMark className="pointer-events-none absolute right-4 bottom-4 h-10 w-8 bg-tva-orange opacity-85" />
      )}
    </div>
  )
}
