import { useState, type KeyboardEvent } from 'react'
import { motion, useAnimate, useReducedMotion } from 'motion/react'
import { RELEASE, TRACKS } from '../content/tracks'
import { PENDING_LABEL } from '../content/schedule'
import { SectionHeader } from '../components/layout/SectionHeader'
import { CaseFile } from '../components/tva/CaseFile'
import { Stamp } from '../components/tva/Stamp'

interface FileInfo {
  key: string
  tab: string
  number: string
  title: string
  body: string
}

/** A sealed file shakes and gets re-stamped when someone tries to open it. */
function FileCard({ f, sealed }: { f: FileInfo; sealed: boolean }) {
  const reduce = useReducedMotion()
  const [scope, animate] = useAnimate()
  const [tries, setTries] = useState(0)

  const peek = () => {
    setTries((t) => t + 1)
    if (!reduce) animate(scope.current, { x: [0, -10, 9, -6, 4, 0], rotate: [0, -1.5, 1.2, -0.6, 0] }, { duration: 0.45 })
  }
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      peek()
    }
  }

  return (
    <div
      ref={scope}
      {...(sealed ? { role: 'button', tabIndex: 0, 'aria-label': `${f.tab}: sealed. ${f.body}`, onClick: peek, onKeyDown: onKey } : {})}
      className={`block w-full rounded-lg text-left ${sealed ? 'cursor-pointer' : ''}`}
    >
      <CaseFile
        tab={f.tab}
        number={f.number}
        title={f.title}
        stamp={sealed ? <Stamp key={tries} text="CLASSIFIED" rotate={-10} inView={tries === 0} className="text-lg" /> : undefined}
      >
        {f.body}
      </CaseFile>
    </div>
  )
}

/**
 * Problem statements as case files. Until tracks are released, the folders
 * are sealed: try to open one and it shakes and gets stamped again.
 */
export function CaseFiles() {
  const reduce = useReducedMotion()
  const released = TRACKS.length > 0
  const when = RELEASE.date ?? PENDING_LABEL.toLowerCase()

  const files: FileInfo[] = released
    ? TRACKS.map((t) => ({ key: t.id, tab: `Problem statement · ${t.code}`, number: t.code, title: t.title, body: t.summary }))
    : Array.from({ length: RELEASE.sealedFiles }, (_, i) => {
        const n = String(i + 1).padStart(2, '0')
        return { key: n, tab: `Problem statement · ${n}`, number: `CHR-PS-0${n}`, title: 'Sealed', body: `Declassified on ${when}.` }
      })

  return (
    <section id="tracks" aria-labelledby="tracks-title" className="relative scroll-mt-16 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <SectionHeader
          id="tracks-title"
          index="04"
          label="Problem statements"
          title="Case files"
          intro={released ? undefined : `Problem statements are released by the organizers. Until then, these files stay sealed. Release: ${when}.`}
        />

        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {files.map((f, i) => (
            // Folders fan out from a single stack as the section arrives.
            <motion.div
              key={f.key}
              initial={reduce ? { opacity: 0 } : { opacity: 0, x: -i * 60, y: 40, rotate: -8 + i * 6 }}
              whileInView={{ opacity: 1, x: 0, y: 0, rotate: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ type: 'spring', stiffness: 90, damping: 15, delay: i * 0.12 }}
            >
              <FileCard f={f} sealed={!released} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
