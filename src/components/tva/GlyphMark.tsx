import glyph from '../../assets/glyph.png'

/** The compass-star glyph, tinted with any token colour via `bg-*`. */
export function GlyphMark({ className = 'h-8 w-6 bg-tva-orange' }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block shrink-0 ${className}`}
      style={{ mask: `url(${glyph}) center / contain no-repeat`, WebkitMask: `url(${glyph}) center / contain no-repeat` }}
    />
  )
}
