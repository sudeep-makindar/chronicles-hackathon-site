import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { BOOT_LINES, BOOT_SEEN_KEY, BOOT_STAMP } from '../../content/intro'
import { useScrollLock } from '../layout/SmoothScroll'

/**
 * First-visit boot sequence: CRT power-on → typed terminal lines → progress
 * bar → PROCESSED stamp → the screen tears into slices and reveals the site.
 * Skippable at any point (button or Esc). Reduced motion: a short fade.
 */

const IntroContext = createContext(true)
/** True once the intro has finished (or was never shown). */
export const useIntroDone = () => useContext(IntroContext)

const seen = () => {
  try {
    return localStorage.getItem(BOOT_SEEN_KEY) === '1'
  } catch {
    return false
  }
}

type Phase = 'power' | 'type' | 'stamp' | 'tear' | 'done'

const SLICES = 9

export function BootIntro({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion()
  const lock = useScrollLock()
  // Repeat visitors and automated browsers skip straight to the site; `?intro` forces a replay.
  const [phase, setPhase] = useState<Phase>(() =>
    new URLSearchParams(location.search).has('intro') ? 'power' : seen() || navigator.webdriver ? 'done' : 'power',
  )
  const [lines, setLines] = useState(0)
  const [chars, setChars] = useState(0)
  const [progress, setProgress] = useState(0)

  const finish = useCallback(() => {
    setPhase('done')
    try {
      localStorage.setItem(BOOT_SEEN_KEY, '1')
    } catch {
      /* private mode: fine, it just plays again */
    }
  }, [])

  const skip = useCallback(() => setPhase((p) => (p === 'done' || p === 'tear' ? p : 'tear')), [])

  // Lock scrolling while the intro is up.
  useEffect(() => {
    lock(phase !== 'done')
    return () => lock(false)
  }, [phase, lock])

  useEffect(() => {
    if (phase === 'done') return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && skip()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [phase, skip])

  // Power on → start typing.
  useEffect(() => {
    if (phase !== 'power') return
    const t = window.setTimeout(() => setPhase(reduce ? 'stamp' : 'type'), reduce ? 200 : 650)
    return () => window.clearTimeout(t)
  }, [phase, reduce])

  // Type each line, character by character.
  useEffect(() => {
    if (phase !== 'type') return
    if (lines >= BOOT_LINES.length) {
      const t = window.setInterval(() => setProgress((p) => Math.min(100, p + 7)), 28)
      return () => window.clearInterval(t)
    }
    const line = BOOT_LINES[lines]
    if (chars < line.length) {
      const t = window.setTimeout(() => setChars((c) => c + 1), 12)
      return () => window.clearTimeout(t)
    }
    const t = window.setTimeout(() => {
      setLines((l) => l + 1)
      setChars(0)
    }, 100)
    return () => window.clearTimeout(t)
  }, [phase, lines, chars])

  useEffect(() => {
    if (phase === 'type' && progress >= 100) {
      const t = window.setTimeout(() => setPhase('stamp'), 120)
      return () => window.clearTimeout(t)
    }
  }, [phase, progress])

  useEffect(() => {
    if (phase !== 'stamp') return
    const t = window.setTimeout(() => setPhase('tear'), reduce ? 500 : 750)
    return () => window.clearTimeout(t)
  }, [phase, reduce])

  const showText = phase === 'type' || phase === 'stamp'
  const allLines = phase === 'stamp' || reduce

  return (
    <IntroContext.Provider value={phase === 'done' || phase === 'tear'}>
      {children}
      <AnimatePresence>
        {phase !== 'done' && (
          <motion.div
            key="boot"
            role="dialog"
            aria-label="Intro: processing variant"
            className="fixed inset-0 z-[100] overflow-hidden"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {/* the black screen, cut into slices that tear apart at the end */}
            {Array.from({ length: SLICES }, (_, i) => (
              <motion.div
                key={i}
                className="absolute inset-x-0 bg-crt-black"
                style={{ top: `${(i * 100) / SLICES}%`, height: `${100 / SLICES + 0.2}%` }}
                animate={
                  phase === 'tear'
                    ? reduce
                      ? { opacity: 0 }
                      : { x: i % 2 ? '108%' : '-108%', skewX: i % 2 ? -8 : 8 }
                    : { x: 0, opacity: 1 }
                }
                transition={{ duration: reduce ? 0.35 : 0.55, delay: reduce ? 0 : Math.abs(i - SLICES / 2) * 0.035, ease: [0.7, 0, 0.2, 1] }}
                onAnimationComplete={() => phase === 'tear' && i === 0 && finish()}
              />
            ))}

            {/* CRT power-on: a line of light that opens into the screen */}
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 origin-center bg-[radial-gradient(ellipse_at_center,rgb(240_162_74/0.16),transparent_70%)]"
              initial={reduce ? { opacity: 0 } : { scaleX: 0, scaleY: 0.004, opacity: 1 }}
              animate={
                phase === 'tear'
                  ? { opacity: 0 }
                  : reduce
                    ? { opacity: 1 }
                    : { scaleX: [0, 1, 1], scaleY: [0.004, 0.004, 1], opacity: 1 }
              }
              transition={{ duration: reduce ? 0.3 : 0.6, times: [0, 0.45, 1], ease: 'easeOut' }}
            >
              {/* the power-on line flashes, then fades once the screen is open */}
              <motion.div
                className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-tva-amber shadow-[0_0_24px_6px_rgb(240_162_74/0.7)]"
                initial={{ opacity: 1 }}
                animate={{ opacity: 0 }}
                transition={{ delay: 0.55, duration: 0.35 }}
              />
            </motion.div>
            <div aria-hidden="true" className="crt-scanlines pointer-events-none absolute inset-0" />
            <div aria-hidden="true" className="crt-vignette pointer-events-none absolute inset-0" />

            {/* terminal text */}
            <AnimatePresence>
              {showText && (
                <motion.div
                  key="text"
                  exit={{ opacity: 0, filter: 'blur(4px)' }}
                  transition={{ duration: 0.15 }}
                  className="absolute inset-0 grid place-items-center px-6"
                >
                  <div className="t-crt w-full max-w-xl text-xl text-tva-orange sm:text-3xl">
                    {BOOT_LINES.map((l, i) => {
                      const done = allLines || i < lines
                      const typing = !allLines && i === lines
                      if (!done && !typing) return null
                      return (
                        <p key={l} className={i === 3 ? 'text-tva-amber' : ''}>
                          <span className="text-orange-dim">&gt; </span>
                          {done ? l : l.slice(0, chars)}
                          {typing && <span className="ml-1 inline-block h-[0.8em] w-3 animate-pulse bg-tva-orange align-middle" />}
                        </p>
                      )
                    })}
                    {(allLines || lines >= BOOT_LINES.length) && (
                      <div className="mt-3 flex items-center gap-3">
                        <div className="h-4 flex-1 border border-tva-orange p-0.5">
                          <div className="h-full bg-tva-orange" style={{ width: `${allLines ? 100 : progress}%` }} />
                        </div>
                        <span className="w-14 text-right">{allLines ? 100 : progress}%</span>
                      </div>
                    )}
                  </div>
                  {phase === 'stamp' && (
                    <motion.div
                      className="absolute inset-0 grid place-items-center"
                      initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 3, rotate: -24 }}
                      animate={{ opacity: 1, scale: 1, rotate: -10 }}
                      transition={reduce ? { duration: 0.2 } : { type: 'spring', stiffness: 600, damping: 18 }}
                    >
                      <span className="stamp-ink t-display rounded-lg border-[6px] border-ink-red bg-crt-black/40 px-6 py-2 text-6xl font-bold tracking-[0.14em] text-[#d24a3a] sm:text-8xl">
                        <span className="block rounded border-2 border-current px-4">{BOOT_STAMP}</span>
                      </span>
                    </motion.div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            {/* screen shake on stamp */}
            {phase === 'stamp' && !reduce && (
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-ink-red/10"
                initial={{ opacity: 1 }}
                animate={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
              />
            )}

            {phase !== 'tear' && (
              <button
                type="button"
                onClick={skip}
                className="t-meta absolute right-4 bottom-4 rounded border border-tva-orange/60 px-4 py-2.5 text-tva-orange hover:bg-tva-orange hover:text-crt-black sm:right-8 sm:bottom-8"
              >
                Skip intro ›
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </IntroContext.Provider>
  )
}
