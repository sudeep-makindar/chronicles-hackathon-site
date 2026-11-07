import type { ReactNode } from 'react'

/** Bracketed HUD readout box (reference 02), used for alerts, 404 and locked states. */
export function HudDialog({
  title,
  children,
  code = 'TVA/CHR · SECURE TERMINAL',
  className = '',
}: {
  title: ReactNode
  children?: ReactNode
  code?: string
  className?: string
}) {
  return (
    <div className={`relative px-5 py-6 text-center ${className}`}>
      {/* top and bottom bars with brackets */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 flex items-center gap-2">
        <span className="h-3 w-1 bg-tva-orange" />
        <span className="h-2.5 flex-1 bg-tva-rust" />
        <span className="h-2.5 w-1/4 bg-tva-orange" />
        <span className="h-3 w-1 bg-tva-orange" />
      </div>
      <div aria-hidden="true" className="absolute top-3 left-0 h-[calc(100%-1.5rem)] w-px bg-tva-orange/60" />
      <div aria-hidden="true" className="absolute top-3 right-0 h-[calc(100%-1.5rem)] w-px bg-tva-orange/60" />
      <p aria-hidden="true" className="t-meta mb-2 text-left text-[0.55rem] text-orange-dim">
        {code}
      </p>
      <h3 className="t-display text-3xl font-semibold tracking-wide text-tva-orange sm:text-4xl">{title}</h3>
      {children && <div className="mt-2 text-sm text-paper sm:text-base">{children}</div>}
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 flex items-center gap-2">
        <span className="h-3 w-1 bg-tva-orange" />
        <span className="h-1.5 w-10 bg-tva-orange" />
        <span className="h-1.5 flex-1 bg-tva-rust" />
        <span className="h-3 w-1 bg-tva-orange" />
      </div>
    </div>
  )
}
