import { ArrowRight } from 'lucide-react'
import { CHAPTER_SUPPORT, JOIN } from '../content/about'
import { LINKS } from '../content/event'
import { Reveal } from '../components/layout/Reveal'
import { DiamondRule } from '../components/tva/DiamondRule'
import { GlyphMark } from '../components/tva/GlyphMark'
import { TvaButton } from '../components/tva/TvaButton'

/** "Represent your district": the invitation for colleges to run a chapter. */
export function Join() {
  return (
    <section id="join" aria-labelledby="join-title" className="relative scroll-mt-16 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl border border-paper/15 bg-chron-green-deep">
            <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgb(46_80_45/0.9),transparent_60%)]" />
            <GlyphMark className="ring-spin pointer-events-none absolute -right-10 -bottom-16 h-[22rem] w-[17rem] bg-paper/[0.06]" />
            <div className="relative grid gap-10 p-6 sm:p-12 lg:grid-cols-[1.2fr_1fr] lg:items-center">
              <div>
                <p className="t-eyebrow text-xs text-paper/75">{JOIN.kicker}</p>
                <h2 id="join-title" className="mt-4 font-serif text-4xl leading-tight text-paper sm:text-5xl">
                  {JOIN.title}
                </h2>
                <p className="mt-4 max-w-xl text-paper/85 sm:text-lg">{JOIN.body}</p>
                <DiamondRule className="mt-8 max-w-md font-serif text-lg tracking-[0.12em] text-paper">{JOIN.chapterName}</DiamondRule>
                <div className="mt-8">
                  <TvaButton
                    label={LINKS.hostChapter.label}
                    themed={LINKS.hostChapter.themed}
                    href={LINKS.hostChapter.href}
                    disabledNote="Chapter sign-up form opens soon"
                    icon={<ArrowRight size={22} strokeWidth={2.5} />}
                  />
                </div>
              </div>
              <div>
                <p className="t-meta text-paper/70">Every chapter college gets</p>
                <ul className="mt-4 space-y-3">
                  {CHAPTER_SUPPORT.map((s) => (
                    <li key={s} className="flex gap-3 border-b border-paper/15 pb-3 text-paper/90">
                      <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rotate-45 bg-tva-orange" />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
