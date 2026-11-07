import { useEffect, useState } from 'react'
import { useReducedMotion } from 'motion/react'
import { X } from 'lucide-react'

/** Types `text` out one character at a time. Reports when it's done. */
export function useTypewriter(text: string, speed = 28, onDone?: () => void) {
  const reduce = useReducedMotion()
  const [count, setCount] = useState(reduce ? text.length : 0)

  useEffect(() => {
    if (reduce) {
      setCount(text.length)
      onDone?.()
      return
    }
    setCount(0)
    let i = 0
    const t = window.setInterval(() => {
      i += 1
      setCount(i)
      if (i >= text.length) {
        window.clearInterval(t)
        onDone?.()
      }
    }, speed)
    return () => window.clearInterval(t)
  }, [text, reduce, speed])

  return text.slice(0, count)
}

/**
 * Miss Minutes' speech bubble: a little orange tube screen (reference 03)
 * with dark pixel text. Screen readers get the whole line at once.
 */
export function SpeechScreen({
  text,
  onDone,
  onClose,
  className = '',
}: {
  text: string
  onDone?: () => void
  onClose?: () => void
  className?: string
}) {
  const shown = useTypewriter(text, 28, onDone)

  return (
    <div
      className={`relative rounded-[18px] bg-[#1a120b] p-1.5 shadow-[0_12px_30px_rgb(0_0_0/0.55)] ${className}`}
    >
      <div className="crt-orange relative overflow-hidden rounded-[14px] px-4 py-3 pr-9">
        <p className="sr-only" aria-live="polite">
          {text}
        </p>
        {/* Both lines share one grid cell, so the bubble is sized for the full text while typing. */}
        <p aria-hidden="true" className="grid font-[family-name:var(--font-crt)] text-xl leading-tight text-[#24120a] uppercase">
          <span className="col-start-1 row-start-1">
            {shown}
            <span className="ml-0.5 inline-block h-[0.9em] w-2 translate-y-0.5 animate-pulse bg-[#24120a]/80" />
          </span>
          <span className="invisible col-start-1 row-start-1">{text}</span>
        </p>
        <div aria-hidden="true" className="crt-vignette absolute inset-0" />
      </div>
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Dismiss Miss Minutes"
          className="absolute top-2.5 right-2.5 grid size-7 place-items-center rounded-full text-[#24120a] hover:bg-black/10"
        >
          <X size={16} strokeWidth={2.5} />
        </button>
      )}
    </div>
  )
}
