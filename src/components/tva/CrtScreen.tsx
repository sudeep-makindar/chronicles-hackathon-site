import type { ReactNode } from 'react'

/**
 * TVA terminal (reference 05): dark bezel, rounded inner screen, ember header
 * bar, scanlines and vignette, and a FILE/EDIT/VIEW-style menu along the bottom.
 */
export function CrtScreen({
  title,
  menu,
  children,
  className = '',
  flicker = true,
}: {
  title?: ReactNode
  menu?: ReactNode
  children: ReactNode
  className?: string
  flicker?: boolean
}) {
  return (
    <div
      className={`rounded-[22px] bg-[#1a120b] p-2.5 shadow-[inset_0_2px_0_rgb(255_255_255/0.06),0_20px_60px_rgb(0_0_0/0.6)] sm:p-4 ${className}`}
    >
      <div
        className={`relative overflow-hidden rounded-[18px] border border-tva-rust/60 bg-[#120904] ${flicker ? 'crt-flicker' : ''}`}
      >
        {title !== undefined && (
          <div className="flex h-9 items-center border-b border-tva-rust/70 bg-gradient-to-b from-tva-ember to-[#3a1307] px-4 sm:h-11">
            <span className="t-crt text-lg text-tva-orange sm:text-xl">{title}</span>
          </div>
        )}
        <div className="relative px-4 py-4 sm:px-6 sm:py-5">{children}</div>
        {menu && (
          <div className="t-crt flex flex-wrap items-center gap-x-6 gap-y-1 border-t border-tva-rust/70 px-4 py-2 text-lg text-orange-dim">
            {menu}
          </div>
        )}
        <div aria-hidden="true" className="crt-scanlines absolute inset-0" />
        <div aria-hidden="true" className="crt-vignette absolute inset-0" />
      </div>
    </div>
  )
}
