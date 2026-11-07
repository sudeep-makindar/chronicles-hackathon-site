import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'

/**
 * Time-door transition. A sliver of light opens into a door at the click point,
 * the door rushes forward to fill the screen, `onCovered` runs (swap the route
 * there), then the light fades to reveal what's behind.
 */

type Open = (from: { clientX: number; clientY: number } | null, onCovered?: () => void) => void

const TimeDoorContext = createContext<Open>((_, onCovered) => onCovered?.())

export const useTimeDoor = () => useContext(TimeDoorContext)

const W = 120
const H = 210

interface Door {
  id: number
  x: number
  y: number
  scale: number
}

export function TimeDoorProvider({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion()
  const [door, setDoor] = useState<Door | null>(null)
  const [revealing, setRevealing] = useState(false)
  const pending = useRef<(() => void) | undefined>(undefined)

  const open = useCallback<Open>((from, onCovered) => {
    const vw = window.innerWidth
    const vh = window.innerHeight
    const x = from?.clientX ?? vw / 2
    const y = from?.clientY ?? vh / 2
    const halfW = Math.max(x, vw - x)
    const halfH = Math.max(y, vh - y)
    pending.current = onCovered
    setRevealing(false)
    setDoor({ id: Date.now(), x, y, scale: Math.max((2 * halfW) / W, (2 * halfH) / H) * 1.15 })
  }, [])

  const covered = () => {
    pending.current?.()
    pending.current = undefined
    setRevealing(true)
  }

  return (
    <TimeDoorContext.Provider value={open}>
      {children}
      <AnimatePresence onExitComplete={() => setRevealing(false)}>
        {door && (
          <motion.div
            key={door.id}
            aria-hidden="true"
            className="fixed inset-0 z-[80] overflow-hidden"
            initial={{ opacity: 1 }}
            animate={{ opacity: revealing ? 0 : 1 }}
            transition={{ duration: reduce ? 0.2 : 0.5, ease: 'easeOut' }}
            onAnimationComplete={() => revealing && setDoor(null)}
          >
            {reduce ? (
              <motion.div
                className="absolute inset-0 bg-crt-black"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.15 }}
                onAnimationComplete={() => !revealing && covered()}
              />
            ) : (
              <>
                <motion.div
                  className="absolute inset-0 bg-crt-black"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0, 0.55, 0.55, 1] }}
                  transition={{ duration: 1.05, times: [0, 0.3, 0.6, 1] }}
                />
                <motion.div
                  className="absolute"
                  style={{ left: door.x - W / 2, top: door.y - H / 2, width: W, height: H }}
                  initial={{ scaleX: 0.02, scaleY: 0 }}
                  animate={{ scaleX: [0.02, 0.02, 1, door.scale], scaleY: [0, 1, 1, door.scale] }}
                  transition={{ duration: 1.05, times: [0, 0.28, 0.58, 1], ease: ['easeOut', [0.2, 0.9, 0.1, 1], [0.7, 0, 0.2, 1]] }}
                  onAnimationComplete={() => !revealing && covered()}
                >
                  <div className="absolute inset-0 rounded-[3px] border-[3px] border-[#ffd08a] bg-[radial-gradient(ellipse_at_center,#ffe2b0_0%,#f0a24a_35%,#e4834a_60%,#8d3a19_100%)] shadow-[0_0_24px_#f0a24a,0_0_70px_#e4834a,inset_0_0_30px_#ffd08a]" />
                  <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,rgb(255_255_255/0.08)_0_2px,transparent_2px_9px)] mix-blend-overlay" />
                </motion.div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </TimeDoorContext.Provider>
  )
}
