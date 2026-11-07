import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Lock } from 'lucide-react'
import { CREDITS_HEADLINE, VAULT } from '../content/partners'
import { SectionHeader } from '../components/layout/SectionHeader'
import { Reveal } from '../components/layout/Reveal'
import { Stamp } from '../components/tva/Stamp'

/** Redaction bar that "scans" across, like a censor wiping a line. */
function Redacted({ width = 'w-56' }: { width?: string }) {
  return (
    <span className={`relative inline-block h-[0.9em] ${width} overflow-hidden rounded-sm bg-paper/90 align-middle`}>
      <span className="redact-scan absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-tva-amber/70 to-transparent" />
    </span>
  )
}

/**
 * "The vault": a TVA filing cabinet. Each drawer is a prize category; pull it
 * open to see what's inside. Categories and partners stay sealed until
 * cleared in content/partners.ts.
 */
export function Prizes() {
  const reduce = useReducedMotion()
  const [open, setOpen] = useState<string | null>(null)

  return (
    <section id="prizes" aria-labelledby="prizes-title" className="relative scroll-mt-16 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <SectionHeader id="prizes-title" index="05" label="Prizes & perks" title="The vault" />

        <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:items-start">
          <Reveal>
            <p className="t-crt text-2xl text-tva-orange">Confiscated assets · total value</p>
            <p className="t-display mt-3 text-6xl font-bold text-paper sm:text-8xl">
              {CREDITS_HEADLINE.cleared ? CREDITS_HEADLINE.value : <Redacted width="w-[4.5em]" />}
            </p>
            <p className="mt-3 text-lg text-paper/80">
              {CREDITS_HEADLINE.cleared
                ? CREDITS_HEADLINE.label
                : 'Credits, internships, hardware and goodies from our partners. Values are announced once every partner signs off.'}
            </p>
            <div className="mt-8">
              <Stamp text={CREDITS_HEADLINE.cleared ? 'APPROVED' : 'PENDING CLEARANCE'} tone={CREDITS_HEADLINE.cleared ? 'green' : 'orange'} rotate={-6} />
            </div>
          </Reveal>

          {/* the cabinet */}
          <Reveal>
            <div className="rounded-xl bg-gradient-to-b from-[#3a2a1c] to-[#24170d] p-3 shadow-[0_30px_60px_rgb(0_0_0/0.6),inset_0_1px_0_rgb(255_255_255/0.08)] sm:p-4">
              <ul className="space-y-3">
                {VAULT.map((d, i) => {
                  const cleared = d.partners.filter((p) => p.cleared)
                  const sealed = cleared.length === 0
                  const isOpen = open === d.id
                  return (
                    <li key={d.id}>
                      <motion.button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`drawer-${d.id}`}
                        onClick={() => setOpen(isOpen ? null : d.id)}
                        initial={reduce ? false : { y: -6, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                        whileHover={reduce ? undefined : { y: -2 }}
                        animate={{ scale: isOpen ? 1.02 : 1 }}
                        className="group relative flex w-full items-center gap-3 rounded-md bg-gradient-to-b from-[#6b6a3a] to-[#4a4926] px-4 py-5 text-left shadow-[inset_0_1px_0_rgb(255_255_255/0.18),inset_0_-3px_0_rgb(0_0_0/0.3),0_4px_10px_rgb(0_0_0/0.4)] sm:px-6"
                      >
                        {/* label plate */}
                        <span className="paper-fibre flex min-w-0 flex-1 items-center justify-between gap-3 rounded-sm bg-paper px-3 py-2 shadow-inner">
                          <span className="t-meta text-[#6b4a2c]">{d.code}</span>
                          <span className="t-display truncate text-lg font-bold text-[#2a1c10] sm:text-2xl">
                            {sealed ? 'Sealed drawer' : d.title}
                          </span>
                        </span>
                        {/* handle */}
                        <span aria-hidden="true" className="h-3 w-8 shrink-0 rounded-full bg-gradient-to-b from-[#e8d9b0] to-[#9a8f72] shadow-[0_2px_3px_rgb(0_0_0/0.5)] transition-transform group-hover:scale-x-110 sm:w-24" />
                        {sealed && <Lock aria-hidden="true" size={18} className="hidden shrink-0 text-paper/70 sm:block" />}
                      </motion.button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            id={`drawer-${d.id}`}
                            role="region"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.4, ease: [0.2, 0.9, 0.1, 1] }}
                            className="overflow-hidden"
                          >
                            <div className="mx-2 rounded-b-md bg-manila/90 p-4 shadow-inner sm:mx-4 sm:p-5">
                              {sealed ? (
                                <div className="flex flex-wrap items-center justify-between gap-4">
                                  <p className="text-[#3a2a1c]">
                                    Contents classified. This drawer opens once its partners confirm what can be shared publicly.
                                  </p>
                                  <Stamp text="CLASSIFIED" inView={false} rotate={-8} className="text-lg" />
                                </div>
                              ) : (
                                <ul className="grid gap-3 sm:grid-cols-2">
                                  {cleared.map((p) => (
                                    <li key={p.name} className="paper-fibre rounded bg-paper p-3 text-[#2a1c10]">
                                      <p className="t-display text-xl font-bold">{p.name}</p>
                                      <p className="t-meta text-[#6b4a2c]">{p.field}</p>
                                      <p className="mt-1 text-sm">{p.offer}</p>
                                    </li>
                                  ))}
                                </ul>
                              )}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </li>
                  )
                })}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
