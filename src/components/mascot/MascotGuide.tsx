import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { VolumeX } from 'lucide-react'
import { GUIDE_STOPS, MASCOT, MASCOT_LINES, MASCOT_MUTED_KEY } from '../../content/mascot'
import { useIntroDone } from '../intro/BootIntro'
import { MissMinutes, type Pose } from './MissMinutes'
import { SpeechScreen } from './SpeechScreen'

/**
 * Miss Minutes as a floating guide. She materialises in the corner when a
 * story section reaches the middle of the screen, says one line, then
 * quietly waits. Hidden in the hero and FAQ (they have their own Miss Minutes).
 * Never blocks content; can be muted (remembered).
 */

const readMuted = () => {
  try {
    return localStorage.getItem(MASCOT_MUTED_KEY) === '1'
  } catch {
    return false
  }
}

export function MascotGuide() {
  const reduce = useReducedMotion()
  const introDone = useIntroDone()
  const [muted, setMuted] = useState(readMuted)
  const [stop, setStop] = useState<string | null>(null)
  const [line, setLine] = useState<string | null>(null)
  const [talking, setTalking] = useState(false)
  const [pending, setPending] = useState<string | null>(null)
  const said = useRef(new Set<string>())
  const hideTimer = useRef<number>(0)

  const say = (text: string) => {
    window.clearTimeout(hideTimer.current)
    setLine(text)
    setTalking(true)
    hideTimer.current = window.setTimeout(() => setLine(null), 6000)
  }

  // Which story section is in the middle of the screen?
  useEffect(() => {
    const els = GUIDE_STOPS.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[]
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setStop(e.target.id)
          else setStop((cur) => (cur === e.target.id ? null : cur))
        }
      },
      { rootMargin: '-45% 0px -45% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  // First visit to each stop: say its line.
  useEffect(() => {
    if (!stop || muted) return
    const s = GUIDE_STOPS.find((g) => g.id === stop)!
    if (said.current.has(stop)) return
    said.current.add(stop)
    // On phones she never talks over content: a badge appears, tap to hear the line.
    if (window.matchMedia('(min-width: 640px)').matches) say(s.lines[0])
    else setPending(s.lines[0])
  }, [stop, muted])

  // React to hovering a Register button anywhere on the page.
  useEffect(() => {
    const onReact = (e: Event) => {
      if ((e as CustomEvent).detail === 'register' && stop) say(MASCOT_LINES.register[0])
    }
    window.addEventListener('mm:react', onReact)
    return () => window.removeEventListener('mm:react', onReact)
  }, [stop])

  const mute = () => {
    setMuted(true)
    setLine(null)
    try {
      localStorage.setItem(MASCOT_MUTED_KEY, '1')
    } catch {
      /* ignore */
    }
  }
  const unmute = () => {
    setMuted(false)
    try {
      localStorage.removeItem(MASCOT_MUTED_KEY)
    } catch {
      /* ignore */
    }
  }

  const visible = introDone && !!stop && !muted
  const pose: Pose = GUIDE_STOPS.find((g) => g.id === stop)?.pose ?? 'idle'

  return (
    <>
      <AnimatePresence>
        {visible && (
          <motion.aside
            key="guide"
            aria-label={MASCOT.name}
            className="pointer-events-none fixed right-2 bottom-2 z-40 flex flex-col items-end sm:right-5 sm:bottom-5"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 80, scale: 0.6, filter: 'blur(8px) brightness(2)' }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px) brightness(1)' }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 60, scale: 0.7, filter: 'blur(6px) brightness(2)' }}
            transition={{ type: 'spring', stiffness: 220, damping: 22 }}
          >
            <AnimatePresence>
              {line && (
                <motion.div
                  key={line}
                  initial={{ opacity: 0, y: 10, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="pointer-events-auto mb-1 w-[min(15rem,62vw)] origin-bottom-right"
                >
                  <SpeechScreen text={line} onDone={() => setTalking(false)} onClose={() => setLine(null)} />
                </motion.div>
              )}
            </AnimatePresence>
            <div className="pointer-events-auto relative">
              <button
                type="button"
                className="block cursor-pointer"
                aria-label={`${MASCOT.name}: say something`}
                onClick={() => {
                  const s = GUIDE_STOPS.find((g) => g.id === stop)
                  say(pending ?? s?.lines[(Math.random() * s.lines.length) | 0] ?? MASCOT_LINES.greet[0])
                  setPending(null)
                }}
              >
                <MissMinutes pose={pose} talking={talking} className="w-14 sm:w-28" />
              </button>
              {pending && (
                <span aria-hidden="true" className="absolute -top-1 -right-1 grid size-5 place-items-center rounded-full bg-tva-orange text-xs font-bold text-crt-black">
                  !
                </span>
              )}
              <button
                type="button"
                onClick={mute}
                aria-label={`Mute ${MASCOT.name}`}
                title={`Mute ${MASCOT.name}`}
                className="absolute -top-1 -left-1 grid size-7 place-items-center rounded-full border border-tva-rust bg-crt-black/90 text-orange-dim hover:text-tva-orange"
              >
                <VolumeX size={14} />
              </button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
      {muted && (
        <button
          type="button"
          onClick={unmute}
          className="t-meta fixed right-3 bottom-3 z-40 rounded-full border border-tva-rust bg-crt-black/90 px-3 py-2 text-[0.6rem] text-orange-dim hover:text-tva-orange"
        >
          Bring back {MASCOT.name}
        </button>
      )}
    </>
  )
}
