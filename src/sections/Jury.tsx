import { useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { EVENT } from '../content/event'
import { JURY, JURY_COPY, type Juror } from '../content/jury'
import { SectionHeader } from '../components/layout/SectionHeader'
import { Reveal } from '../components/layout/Reveal'
import { GlyphMark } from '../components/tva/GlyphMark'
import { SevenSegment } from '../components/tva/SevenSegment'

/** A TVA ID badge that flips to its back on hover, focus or tap. */
function Badge({ j, i }: { j: Juror; i: number }) {
  const reduce = useReducedMotion()
  const [flipped, setFlipped] = useState(false)
  // Mice flip on hover; taps and keyboard flip on click.
  const pointer = useRef<string>('')
  const id = `H-${String(j.slot).padStart(2, '0')}`
  const name = j.name ?? JURY_COPY.pendingName
  const title = j.title ?? JURY_COPY.pendingTitle

  return (
    <motion.li
      className="[perspective:900px]"
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 60, rotate: (i % 2 ? 1 : -1) * (6 + (i % 5)) }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ type: 'spring', stiffness: 110, damping: 14, delay: (i % 4) * 0.07 + Math.floor(i / 4) * 0.05 }}
    >
      <button
        type="button"
        aria-label={`Juror ${id}: ${name}, ${title}${j.international ? ', international juror' : ''}`}
        onPointerDown={(e) => (pointer.current = e.pointerType)}
        onClick={() => {
          if (pointer.current !== 'mouse') setFlipped((f) => !f)
          pointer.current = ''
        }}
        onPointerEnter={(e) => e.pointerType === 'mouse' && setFlipped(true)}
        onPointerLeave={(e) => e.pointerType === 'mouse' && setFlipped(false)}
        className="block w-full"
      >
        <motion.div
          className="relative aspect-[3/4] [transform-style:preserve-3d]"
          animate={{ rotateY: flipped && !reduce ? 180 : 0 }}
          transition={{ type: 'spring', stiffness: 160, damping: 18 }}
        >
          {/* front */}
          <div className="absolute inset-0 flex flex-col overflow-hidden rounded-lg border border-tva-rust/70 bg-crt-panel [backface-visibility:hidden]">
            <div className="flex items-center justify-between bg-tva-orange px-2 py-1">
              <span className="t-meta hidden text-[0.55rem] text-crt-black sm:inline">TVA · Jury</span>
              <span className="t-crt text-sm leading-none text-crt-black">{id}</span>
            </div>
            <div className="relative m-2 flex-1 overflow-hidden rounded bg-[#120904]">
              {j.photo ? (
                <img src={j.photo} alt="" className="h-full w-full object-cover" loading="lazy" />
              ) : (
                // redacted silhouette
                <svg viewBox="0 0 60 70" className="absolute inset-0 h-full w-full" aria-hidden="true">
                  <circle cx="30" cy="26" r="12" fill="#3a1d0e" />
                  <path d="M8 70 C10 50 20 44 30 44 C40 44 50 50 52 70 Z" fill="#3a1d0e" />
                  <text x="30" y="30" textAnchor="middle" fontSize="13" className="t-crt" fill="var(--color-tva-orange)">?</text>
                </svg>
              )}
              <div aria-hidden="true" className="crt-scanlines absolute inset-0" />
              {j.international && (
                <span className="t-meta absolute top-1 left-1 rounded-sm bg-tva-amber px-1 text-[0.5rem] text-crt-black">Intl</span>
              )}
            </div>
            <div className="px-2 pb-2 text-left">
              <p className="t-display truncate text-base font-bold text-paper sm:text-lg">{name}</p>
              <p className="t-meta truncate text-[0.5rem] text-orange-dim sm:text-[0.55rem]">{title}</p>
            </div>
          </div>
          {/* back */}
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 rounded-lg border border-tva-orange bg-tva-orange p-3 text-crt-black [backface-visibility:hidden] [transform:rotateY(180deg)]">
            <GlyphMark className="h-10 w-8 bg-crt-black" />
            <p className="t-display text-center text-lg leading-tight font-bold">{j.name ? title : JURY_COPY.pendingTitle}</p>
            <div aria-hidden="true" className="flex h-6 items-end gap-[2px]">
              {Array.from({ length: 18 }, (_, k) => (
                <span key={k} className="bg-crt-black" style={{ width: (k * 7 + j.slot) % 3 + 1, height: `${60 + ((k * 13 + j.slot * 7) % 40)}%` }} />
              ))}
            </div>
            <p className="t-crt text-sm">{id}</p>
          </div>
        </motion.div>
      </button>
    </motion.li>
  )
}

export function Jury() {
  const digits = (n: number) => String(n).padStart(2, '0').split('')
  return (
    <section id="jury" aria-labelledby="jury-title" className="relative scroll-mt-16 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <SectionHeader
          id="jury-title"
          index="06"
          label="Jury"
          title="Hunter roster"
          intro={`${EVENT.judges} judges, including ${EVENT.internationalJurors} international jurors. Names are declassified as they're confirmed.`}
        />

        <Reveal className="mt-10 flex flex-wrap items-end gap-8">
          {[
            [EVENT.judges, 'Judges'],
            [EVENT.internationalJurors, 'International'],
          ].map(([n, label]) => (
            <div key={label as string} className="flex items-end gap-3">
              <div className="flex gap-1 rounded-md bg-black/70 px-2 py-1.5 text-5xl shadow-[inset_0_0_0_1px_rgb(141_58_25/0.45)]">
                {digits(n as number).map((d, k) => (
                  <SevenSegment key={k} value={d} className="h-[1em] w-[0.6em] drop-shadow-[0_0_6px_rgb(240_162_74/0.55)]" />
                ))}
              </div>
              <span className="t-meta pb-1 text-paper-muted">{label}</span>
            </div>
          ))}
        </Reveal>

        <ul className="mt-12 grid grid-cols-3 gap-3 sm:grid-cols-4 sm:gap-5 lg:grid-cols-8">
          {JURY.map((j, i) => (
            <Badge key={j.slot} j={j} i={i} />
          ))}
        </ul>

        <Reveal className="mt-14 grid gap-8 md:grid-cols-2">
          <div>
            <p className="t-meta text-paper-muted">Jurors come from</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {JURY_COPY.backgrounds.map((b) => (
                <li key={b} className="rounded-full border border-tva-rust px-3 py-1.5 text-sm text-paper">
                  {b}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="t-meta text-paper-muted">Judged on · {JURY_COPY.evaluationNote}</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {JURY_COPY.evaluation.map((e, k) => (
                <li key={e} className="t-crt rounded border border-tva-orange/60 px-3 py-1 text-lg text-tva-orange">
                  {String(k + 1).padStart(2, '0')} {e.toUpperCase()}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
