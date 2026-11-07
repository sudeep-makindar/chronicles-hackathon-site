import type { ReactNode } from 'react'

/** The poster's hairline-and-diamond ornament around a line of text. */
export function DiamondRule({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`flex items-center gap-3 sm:gap-4 ${className}`}>
      <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-r from-transparent to-current opacity-60" />
      <span aria-hidden="true" className="size-1.5 rotate-45 bg-current" />
      <span className="min-w-0 text-center text-balance">{children}</span>
      <span aria-hidden="true" className="size-1.5 rotate-45 bg-current" />
      <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-l from-transparent to-current opacity-60" />
    </div>
  )
}
