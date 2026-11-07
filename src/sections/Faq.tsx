import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Plus } from 'lucide-react'
import { FAQ } from '../content/faq'
import { MASCOT, MASCOT_LINES } from '../content/mascot'
import { SectionHeader } from '../components/layout/SectionHeader'
import { Reveal } from '../components/layout/Reveal'
import { MissMinutes } from '../components/mascot/MissMinutes'
import { SpeechScreen } from '../components/mascot/SpeechScreen'

/** Orientation: Miss Minutes asks, the terminal answers. */
export function Faq() {
  const [open, setOpen] = useState<string | null>(null)
  const [talking, setTalking] = useState(true)
  const current = FAQ.find((f) => f.id === open)
  const speech = current ? (current.quip ?? current.q) : MASCOT_LINES.faq[0]

  const toggle = (id: string) => {
    setOpen((o) => (o === id ? null : id))
    setTalking(true)
  }

  return (
    <section id="faq" aria-labelledby="faq-title" className="relative scroll-mt-16 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <SectionHeader id="faq-title" index="08" label="FAQ" title="Orientation" />

        <div className="mt-12 grid gap-10 lg:grid-cols-[300px_1fr] lg:gap-16">
          {/* Miss Minutes asks the questions */}
          <Reveal className="lg:sticky lg:top-24 lg:self-start">
            <div className="mx-auto flex max-w-sm items-end gap-3 lg:flex-col lg:items-stretch">
              <div className="w-28 shrink-0 sm:w-36 lg:order-2 lg:mx-auto lg:mt-3 lg:w-56">
                <MissMinutes pose={current ? 'point' : 'idle'} expression={current?.id === 'fee' || current?.id === 'who' ? 'smug' : 'happy'} talking={talking} />
              </div>
              <SpeechScreen key={speech} text={speech} onDone={() => setTalking(false)} className="mb-6 flex-1 lg:mb-0" />
            </div>
            <p className="t-meta mt-3 hidden text-center text-orange-dim lg:block">{MASCOT.role}</p>
          </Reveal>

          {/* terminal accordion */}
          <Reveal>
            <ul className="divide-y divide-tva-rust/50 rounded-xl border border-tva-rust/60 bg-crt-panel/80">
              {FAQ.map((f, i) => {
                const isOpen = open === f.id
                return (
                  <li key={f.id}>
                    <h3>
                      <button
                        type="button"
                        id={`faq-q-${f.id}`}
                        aria-expanded={isOpen}
                        aria-controls={`faq-a-${f.id}`}
                        onClick={() => toggle(f.id)}
                        className="group flex w-full items-start gap-4 px-5 py-5 text-left sm:px-6"
                      >
                        <span className="t-crt w-8 shrink-0 pt-0.5 text-xl text-orange-dim">{String(i + 1).padStart(2, '0')}</span>
                        <span className={`flex-1 text-lg font-medium transition-colors sm:text-xl ${isOpen ? 'text-tva-orange' : 'text-paper group-hover:text-tva-orange'}`}>
                          {f.q}
                        </span>
                        <Plus
                          aria-hidden="true"
                          size={22}
                          className={`mt-1 shrink-0 text-tva-orange transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`}
                        />
                      </button>
                    </h3>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`faq-a-${f.id}`}
                          role="region"
                          aria-labelledby={`faq-q-${f.id}`}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: [0.2, 0.9, 0.1, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="t-crt border-l-2 border-tva-orange mx-5 mb-5 bg-black/40 px-4 py-3 text-xl leading-snug text-tva-amber sm:mx-6 sm:ml-[4.5rem]">
                            &gt; {f.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </li>
                )
              })}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
