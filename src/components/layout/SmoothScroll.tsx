import { createContext, useCallback, useContext, useEffect, useRef, type MouseEvent, type ReactNode } from 'react'
import { useReducedMotion } from 'motion/react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { useTimeDoor } from '../tva/TimeDoor'

/**
 * Lenis smooth scrolling (off under reduced motion), plus `useJump()`:
 * in-page links open a time door and land you at the section behind it.
 */

type ScrollTo = (hash: string, opts?: { immediate?: boolean }) => void

const ScrollContext = createContext<{ scrollTo: ScrollTo; lock: (locked: boolean) => void }>({
  scrollTo: () => {},
  lock: () => {},
})

export function SmoothScroll({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion()
  const lenis = useRef<Lenis | null>(null)

  useEffect(() => {
    if (reduce) return
    const l = new Lenis({ lerp: 0.09, wheelMultiplier: 0.95 })
    lenis.current = l
    let id = requestAnimationFrame(function raf(t) {
      l.raf(t)
      id = requestAnimationFrame(raf)
    })
    return () => {
      cancelAnimationFrame(id)
      l.destroy()
      lenis.current = null
    }
  }, [reduce])

  const scrollTo = useCallback<ScrollTo>((hash, opts) => {
    const el = hash === '#top' ? document.body : document.querySelector<HTMLElement>(hash)
    if (!el) return
    if (lenis.current) {
      lenis.current.scrollTo(hash === '#top' ? 0 : el, { immediate: opts?.immediate, offset: hash === '#top' ? 0 : -64, force: true })
    } else {
      el.scrollIntoView({ behavior: opts?.immediate || reduce ? 'auto' : 'smooth' })
    }
    history.replaceState(null, '', hash === '#top' ? location.pathname : hash)
    // Move focus for keyboard and screen-reader users.
    if (hash !== '#top') {
      el.setAttribute('tabindex', '-1')
      el.focus({ preventScroll: true })
    }
  }, [reduce])

  const lock = useCallback((locked: boolean) => {
    if (locked) lenis.current?.stop()
    else lenis.current?.start()
    document.documentElement.style.overflow = locked ? 'hidden' : ''
  }, [])

  return <ScrollContext.Provider value={{ scrollTo, lock }}>{children}</ScrollContext.Provider>
}

export const useScrollLock = () => useContext(ScrollContext).lock

/** onClick for `<a href="#section">`: time door, then jump. */
export function useJump() {
  const { scrollTo } = useContext(ScrollContext)
  const openDoor = useTimeDoor()
  return useCallback(
    (e: MouseEvent<HTMLElement>) => {
      const hash = e.currentTarget.getAttribute('href')
      if (!hash?.startsWith('#') || e.metaKey || e.ctrlKey) return
      e.preventDefault()
      openDoor(e, () => scrollTo(hash, { immediate: true }))
    },
    [openDoor, scrollTo],
  )
}
