import { MANIFESTO, STAT_DIALS } from '../content/about'
import { SectionHeader } from '../components/layout/SectionHeader'
import { Reveal } from '../components/layout/Reveal'
import { Dial } from '../components/tva/Dial'
import { Stamp } from '../components/tva/Stamp'

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative scroll-mt-16 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <SectionHeader id="about-title" index="01" label="About" title="What is Chronicles" />

        {/* Origin file + dials */}
        <div className="mt-12 grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <Reveal>
            <article className="paper-fibre relative rounded-lg bg-brick p-6 text-[#2a1c10] shadow-[0_20px_50px_rgb(0_0_0/0.5)] sm:p-10">
              <div className="flex items-center justify-between border-b-2 border-[#2a1c10]/70 pb-3">
                <span className="t-meta text-[#6b4a2c]">TVA · Chronicles division</span>
                <span className="t-meta text-[#6b4a2c]">File № {MANIFESTO.fileNo}</span>
              </div>
              <p className="mt-6 font-serif text-2xl leading-snug text-[#2a1c10] italic sm:text-3xl">“{MANIFESTO.themed}”</p>
              <p className="mt-6 text-base leading-relaxed text-[#3a2a1c] sm:text-lg">{MANIFESTO.plain}</p>
              <div className="pointer-events-none absolute -top-5 right-4 sm:right-8">
                <Stamp text="APPROVED" tone="green" rotate={7} />
              </div>
            </article>
          </Reveal>

          <div className="grid grid-cols-1 gap-10 min-[480px]:grid-cols-3 min-[480px]:gap-4">
            {STAT_DIALS.map((d, i) => (
              <Reveal key={d.label} delay={i * 0.12}>
                <Dial {...d} />
              </Reveal>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
