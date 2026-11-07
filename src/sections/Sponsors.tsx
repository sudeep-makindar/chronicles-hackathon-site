import { clearedPartners, SPONSOR_PLACEHOLDER_SLOTS, type Partner } from '../content/partners'
import { SectionHeader } from '../components/layout/SectionHeader'
import { Reveal } from '../components/layout/Reveal'

/** One brass-capped capsule in the pneumatic tube. */
function Capsule({ p, n }: { p?: Partner; n: number }) {
  return (
    <li className="flex shrink-0 items-center" aria-hidden={!p}>
      <span className="h-14 w-3 rounded-l-full bg-gradient-to-b from-[#e8d9b0] via-[#b08d4a] to-[#6b4a2c]" />
      <span className="flex h-16 w-48 items-center justify-center gap-3 border-y-2 border-[#b08d4a] bg-gradient-to-b from-paper/25 via-paper/10 to-paper/25 px-4 backdrop-blur-sm sm:w-56">
        {p ? (
          p.logo ? (
            <img src={p.logo} alt={p.name} className="max-h-9 max-w-full object-contain" loading="lazy" />
          ) : (
            <span className="t-display text-xl font-bold text-paper">{p.name}</span>
          )
        ) : (
          <>
            <span className="t-crt text-lg text-tva-orange">ALLY {String(n).padStart(2, '0')}</span>
            <span className="h-3 w-16 rounded-sm bg-paper/80" />
          </>
        )}
      </span>
      <span className="h-14 w-3 rounded-r-full bg-gradient-to-b from-[#e8d9b0] via-[#b08d4a] to-[#6b4a2c]" />
    </li>
  )
}

/**
 * "Allies of the Sacred Timeline": partner capsules travelling through a
 * pneumatic tube. Shows only partners cleared in content/partners.ts;
 * until then, sealed capsules.
 */
export function Sponsors() {
  const any = clearedPartners.length > 0
  const capsules = any ? clearedPartners : Array.from({ length: SPONSOR_PLACEHOLDER_SLOTS }, () => undefined)
  // Repeat so the loop is seamless.
  const loop = [...capsules, ...capsules]

  return (
    <section id="sponsors" aria-labelledby="sponsors-title" className="relative scroll-mt-16 overflow-hidden py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <SectionHeader
          id="sponsors-title"
          index="07"
          label="Sponsors"
          title="Allies of the Sacred Timeline"
          intro={any ? undefined : 'Our partners are being declassified. Each ally appears here as soon as they approve going public.'}
        />
      </div>

      {any && (
        <ul className="sr-only">
          {clearedPartners.map((p) => (
            <li key={p.name}>{p.name}</li>
          ))}
        </ul>
      )}

      <Reveal className="relative mt-14">
        {/* the glass tube */}
        <div aria-hidden="true" className="absolute inset-x-0 top-1/2 h-24 -translate-y-1/2 border-y-2 border-paper/20 bg-gradient-to-b from-paper/[0.07] via-transparent to-paper/[0.07] shadow-[inset_0_8px_16px_rgb(255_255_255/0.04),0_0_40px_rgb(228_131_74/0.08)]" />
        <div aria-hidden="true" className="absolute inset-x-0 top-1/2 h-px -translate-y-[2.6rem] bg-paper/30" />
        <div className="relative overflow-hidden py-4">
          <ul className="tube flex w-max gap-10">
            {loop.map((p, i) => (
              <Capsule key={i} p={p} n={(i % capsules.length) + 1} />
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  )
}
