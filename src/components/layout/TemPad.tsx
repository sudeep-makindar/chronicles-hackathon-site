import { useState, type FormEvent } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { TEMPAD } from '../../content/tempad'

/** Footer easter egg: enter a TemPad code. Right codes glitch the timeline; wrong ones get denied. */
export function TemPad() {
  const reduce = useReducedMotion()
  const [code, setCode] = useState('')
  const [result, setResult] = useState<{ ok: boolean; title: string; body: string } | null>(null)
  const [shake, setShake] = useState(0)

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const hit = TEMPAD.codes[code.replace(/\s+/g, '').toUpperCase()]
    if (hit) {
      setResult({ ok: true, ...hit })
      if (!reduce) {
        document.documentElement.classList.add('pruning')
        window.setTimeout(() => document.documentElement.classList.remove('pruning'), 750)
      }
    } else {
      setResult({ ok: false, ...TEMPAD.denied })
      setShake((s) => s + 1)
    }
  }

  return (
    <div>
      <form onSubmit={submit} className="flex gap-2">
        <label htmlFor="tempad" className="sr-only">
          {TEMPAD.label}
        </label>
        <motion.input
          key={shake}
          id="tempad"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder={TEMPAD.label}
          autoComplete="off"
          animate={shake && !reduce ? { x: [0, -8, 8, -6, 6, 0] } : undefined}
          transition={{ duration: 0.35 }}
          className="t-crt min-w-0 flex-1 rounded border border-paper/25 bg-black/30 px-3 py-2 text-lg text-tva-amber placeholder:text-paper/40 focus:border-tva-orange focus:outline-none"
        />
        <button type="submit" className="t-meta rounded bg-tva-orange px-4 text-crt-black hover:bg-tva-amber">
          Enter
        </button>
      </form>
      <AnimatePresence mode="wait">
        {result && (
          <motion.p
            key={result.title + shake}
            role="status"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className={`t-crt mt-3 text-lg ${result.ok ? 'text-tva-amber' : 'text-[#e06a5a]'}`}
          >
            {result.title.toUpperCase()} · {result.body}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}
