import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { NAV } from '../../content/site'
import { EVENT, LINKS } from '../../content/event'
import { GlyphMark } from '../tva/GlyphMark'
import { useJump } from './SmoothScroll'

/**
 * Top bar in the style of the TVA terminal menu (reference 05):
 * glyph · CHRONICLES · ABOUT SCHEDULE FAQ · [REGISTER].
 */
export function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const register = LINKS.register.href
  const jump = useJump()

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? 'border-b border-tva-rust/60 bg-crt-black/85 backdrop-blur-md' : 'border-b border-transparent'
      }`}
    >
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-7xl items-center gap-6 px-4 sm:px-8">
        <a href="#top" onClick={jump} className="flex items-center gap-2.5" aria-label={`${EVENT.name}, back to top`}>
          <GlyphMark className="h-8 w-6 bg-tva-orange" />
          <span className="t-crt text-2xl text-tva-orange">{EVENT.name.toUpperCase()}</span>
        </a>

        <ul className="ml-auto hidden items-center gap-7 lg:flex">
          {NAV.map((n) => (
            <li key={n.href}>
              <a href={n.href} onClick={jump} className="group t-crt relative text-xl text-paper/85 transition-colors hover:text-tva-orange">
                {n.label.toUpperCase()}
                <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-tva-orange transition-transform duration-200 group-hover:scale-x-100" />
              </a>
            </li>
          ))}
        </ul>

        <a
          href={register ?? '#register'}
          {...(register ? { target: '_blank', rel: 'noopener noreferrer' } : { onClick: jump })}
          className="t-display ml-auto rounded-sm bg-tva-orange px-4 py-2 text-lg font-bold text-crt-black transition-colors hover:bg-tva-amber lg:ml-0"
        >
          {LINKS.register.label}
        </a>

        <button
          type="button"
          className="-mr-2 grid size-11 place-items-center text-tva-orange lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden lg:hidden"
          >
            <ul className="tva-grid border-t border-tva-rust/60 px-4 py-4 [--grid:24px]">
              {NAV.map((n) => (
                <li key={n.href}>
                  <a
                    href={n.href}
                    onClick={(e) => {
                      setOpen(false)
                      jump(e)
                    }}
                    className="flex items-baseline justify-between border-b border-tva-rust/40 py-4"
                  >
                    <span className="t-display text-3xl font-bold text-paper">{n.label}</span>
                    <span className="t-meta text-orange-dim">{n.themed}</span>
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
