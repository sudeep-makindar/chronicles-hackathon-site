import { useState, type ReactNode } from 'react'
import { ArrowUpRight } from 'lucide-react'
import wordmark from '../assets/wordmark.png'
import { EVENT, LINKS } from '../content/event'
import { PENDING_LABEL, SCHEDULE } from '../content/schedule'
import { MASCOT, MASCOT_LINES } from '../content/mascot'
import { GridFrame } from '../components/tva/GridFrame'
import { CrtScreen } from '../components/tva/CrtScreen'
import { Countdown } from '../components/tva/Countdown'
import { DiamondRule } from '../components/tva/DiamondRule'
import { HudDialog } from '../components/tva/HudDialog'
import { Stamp } from '../components/tva/Stamp'
import { CaseFile } from '../components/tva/CaseFile'
import { TvaButton } from '../components/tva/TvaButton'
import { BranchLines } from '../components/tva/BranchLines'
import { useTimeDoor } from '../components/tva/TimeDoor'
import { MissMinutes, type Expression, type Pose } from '../components/mascot/MissMinutes'
import { SpeechScreen } from '../components/mascot/SpeechScreen'

/**
 * Phase 1 review page: every design-system piece in one place.
 * Not linked from the public site.
 */

const SWATCHES = [
  ['crt-black', '#0C0805', 'Page background'],
  ['crt-grid', '#2E2715', 'Grid lines'],
  ['tva-orange', '#E4834A', 'Frames, CTA, headings'],
  ['tva-amber', '#F0A24A', 'Lit digits, glow'],
  ['tva-rust', '#8D3A19', 'Bars, shading'],
  ['orange-dim', '#B5672F', 'Secondary text'],
  ['paper', '#ECE4CA', 'Body text'],
  ['paper-muted', '#9A8F72', 'Metadata'],
  ['brick', '#DDC9AE', 'Light surfaces'],
  ['chron-green', '#2E502D', 'Sacred Timeline'],
  ['chron-green-deep', '#1A2E1B', 'Deep green'],
  ['ink-red', '#A3372A', 'Stamps'],
] as const

function Section({ id, title, kicker, children }: { id: string; title: string; kicker: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="mx-auto max-w-6xl px-4 py-14 sm:px-8 sm:py-20">
      <p className="t-meta text-orange-dim">{kicker}</p>
      <h2 id={id} className="t-display glitch-hover mt-2 text-4xl font-bold text-tva-orange sm:text-5xl">
        {title}
      </h2>
      <div className="mt-8">{children}</div>
    </section>
  )
}

function HeroPreview() {
  const [line, setLine] = useState(0)
  const [talking, setTalking] = useState(true)
  const [open, setOpen] = useState(true)
  const lines = MASCOT_LINES.greet

  return (
    <GridFrame caption="For all time. Always." sideText={`CHR // ${EVENT.finaleShort.toUpperCase()} ${EVENT.year} // VIT CHENNAI`} className="overflow-hidden">
      <div className="relative grid gap-8 px-5 pt-10 pb-20 sm:px-12 lg:grid-cols-[1fr_auto] lg:items-center lg:pb-16">
        <div className="min-w-0 text-center lg:text-left">
          <p className="t-eyebrow text-[0.7rem] text-paper/80 sm:text-xs">
            {EVENT.organizer} presents
          </p>
          <h1 className="mt-6">
            <span className="sr-only">{EVENT.name}</span>
            <img src={wordmark} alt="" className="mx-auto w-full max-w-[640px] lg:mx-0" />
          </h1>
          <DiamondRule className="mt-6 font-serif text-base tracking-[0.18em] text-paper sm:text-xl">
            {EVENT.tagline}
          </DiamondRule>

          <div className="mt-10">
            <p className="t-crt text-xl text-tva-orange">Time until convergence</p>
            <p className="t-meta mt-1 text-paper-muted">Countdown to the Grand Finale · {EVENT.finaleDate}</p>
            <Countdown targetISO={EVENT.finaleStartISO} className="mt-4 text-[2.1rem] min-[400px]:text-[2.4rem] sm:text-6xl" />
          </div>

          <div className="mt-10 flex flex-col items-stretch gap-4 sm:flex-row sm:justify-center lg:justify-start">
            <TvaButton
              label={LINKS.register.label}
              themed={`${LINKS.register.themed} · ${LINKS.register.platform}`}
              href={LINKS.register.href}
              disabledNote="Registration link opens soon"
              icon={<ArrowUpRight size={22} strokeWidth={2.5} />}
            />
            <TvaButton
              variant="secondary"
              label={LINKS.hostChapter.label}
              themed={LINKS.hostChapter.themed}
              href={LINKS.hostChapter.href}
            />
          </div>
        </div>

        <div className="relative mx-auto w-56 sm:w-64 lg:w-72">
          {open && (
            <SpeechScreen
              key={line}
              text={lines[line % lines.length]}
              onDone={() => setTalking(false)}
              onClose={() => setOpen(false)}
              className="mb-2"
            />
          )}
          <button
            type="button"
            className="block w-full cursor-pointer"
            aria-label={`${MASCOT.name}: say something else`}
            onClick={() => {
              setOpen(true)
              setTalking(true)
              setLine((l) => l + 1)
            }}
          >
            <MissMinutes pose="wave" talking={talking} className="w-full" />
          </button>
        </div>
      </div>
    </GridFrame>
  )
}

function MascotLab() {
  const [pose, setPose] = useState<Pose>('idle')
  const [expression, setExpression] = useState<Expression>('happy')
  const poses: Pose[] = ['idle', 'wave', 'point', 'shrug']
  const expressions: Expression[] = ['happy', 'talk', 'wink', 'worried', 'smug']
  const chip = (active: boolean) =>
    `t-meta rounded border px-3 py-2 ${active ? 'border-tva-orange bg-tva-orange text-crt-black' : 'border-tva-rust text-orange-dim hover:text-tva-orange'}`

  return (
    <div className="grid gap-8 md:grid-cols-[minmax(0,320px)_1fr] md:items-center">
      <div className="tva-grid rounded-xl border border-tva-rust/60 p-6 [--grid:22px]">
        <MissMinutes pose={pose} expression={expression} talking={expression === 'talk'} className="mx-auto w-56" />
      </div>
      <div className="space-y-6">
        <fieldset>
          <legend className="t-meta mb-3 text-paper-muted">Pose</legend>
          <div className="flex flex-wrap gap-2">
            {poses.map((p) => (
              <button key={p} type="button" aria-pressed={pose === p} className={chip(pose === p)} onClick={() => setPose(p)}>
                {p}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="t-meta mb-3 text-paper-muted">Expression</legend>
          <div className="flex flex-wrap gap-2">
            {expressions.map((x) => (
              <button key={x} type="button" aria-pressed={expression === x} className={chip(expression === x)} onClick={() => setExpression(x)}>
                {x}
              </button>
            ))}
          </div>
        </fieldset>
        <div className="flex flex-wrap items-end gap-2">
          {(['shrug', 'point', 'idle'] as Pose[]).map((p, i) => (
            <MissMinutes key={p} pose={p} expression={(['worried', 'smug', 'wink'] as Expression[])[i]} className="w-24" />
          ))}
        </div>
      </div>
    </div>
  )
}

export function DesignKit() {
  const openDoor = useTimeDoor()
  const [doorCount, setDoorCount] = useState(0)

  return (
    <main className="pb-24">
      <header className="border-b border-tva-rust/50 bg-crt-black/90">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-8">
          <span className="t-crt text-xl text-tva-orange">CHR · DESIGN SYSTEM</span>
          <span className="t-meta text-paper-muted">Phase 1 review</span>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-3 pt-8 sm:px-8">
        <HeroPreview />
      </div>

      <Section id="palette" kicker="01 · Tokens" title="Palette">
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {SWATCHES.map(([name, hex, use]) => (
            <li key={name} className="overflow-hidden rounded-lg border border-tva-rust/50">
              <div className="h-16" style={{ background: hex }} />
              <div className="bg-crt-panel p-3">
                <p className="t-meta text-paper">{name}</p>
                <p className="font-mono text-xs text-paper-muted">
                  {hex} · {use}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="type" kicker="02 · Voices" title="Typography">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <p className="t-meta text-paper-muted">Barlow Condensed · notices</p>
            <p className="t-display mt-2 text-5xl font-bold text-paper sm:text-6xl">
              Days until <span className="text-tva-orange">convergence</span>
            </p>
          </div>
          <div>
            <p className="t-meta text-paper-muted">Cormorant Garamond · the poster</p>
            <p className="mt-2 font-serif text-3xl tracking-[0.12em] text-paper">{EVENT.tagline}</p>
          </div>
          <div>
            <p className="t-meta text-paper-muted">VT323 · terminal readouts</p>
            <p className="t-crt mt-2 text-3xl text-tva-orange">PROCESSING VARIANT… OK</p>
          </div>
          <div>
            <p className="t-meta text-paper-muted">IBM Plex Sans · body</p>
            <p className="mt-2 max-w-prose leading-relaxed text-paper/90">
              Each participating college runs its own chapter round. The top {EVENT.qualifiersPerCollege} teams from every
              chapter meet at the Grand Finale at {EVENT.finaleVenue}.
            </p>
          </div>
        </div>
      </Section>

      <Section id="terminal" kicker="03 · CRT terminal" title="Temporal schedule">
        <CrtScreen
          title={<span className="flex items-center gap-3">CHR <span className="text-orange-dim">// TIMELINE MONITOR</span></span>}
          menu={
            <>
              <span className="text-tva-orange">CHR</span>
              <span>ABOUT</span>
              <span>SCHEDULE</span>
              <span>FAQ</span>
              <span className="text-tva-orange">REGISTER</span>
            </>
          }
        >
          <BranchLines className="h-24 w-full sm:h-32" />
          <div className="mt-4 h-1.5 bg-tva-rust/80" />
          <div className="mt-4 overflow-x-auto">
            <table className="t-crt w-full min-w-[560px] text-left text-lg text-tva-orange sm:text-xl">
              <caption className="sr-only">Chronicles schedule</caption>
              <thead>
                <tr className="text-tva-amber">
                  <th className="pr-4 font-normal">EVENT#</th>
                  <th className="pr-4 font-normal">DATE</th>
                  <th className="pr-4 font-normal">TIME</th>
                  <th className="font-normal">LOCATION</th>
                </tr>
              </thead>
              <tbody>
                {SCHEDULE.map((s) => (
                  <tr key={s.id} className="align-top">
                    <td className="pr-4">
                      {s.code}
                      <span className="block text-base text-paper-muted">{s.event}</span>
                    </td>
                    <td className="pr-4">{s.dateCode ?? <span className="text-orange-dim">--.--.----</span>}</td>
                    <td className="pr-4">{s.time ?? <span className="text-orange-dim">--:--</span>}</td>
                    <td>{s.location ?? PENDING_LABEL}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CrtScreen>
      </Section>

      <Section id="mascot" kicker={`04 · ${MASCOT.role}`} title={MASCOT.name}>
        <MascotLab />
      </Section>

      <Section id="hud" kicker="05 · Alerts & stamps" title="HUD and stamps">
        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <div className="mx-auto w-full max-w-md">
            <HudDialog title="Access denied">{MASCOT_LINES.locked[0]}</HudDialog>
            <MissMinutes pose="shrug" expression="smug" className="mx-auto mt-4 w-40" />
          </div>
          <div className="flex flex-wrap items-center justify-center gap-6">
            <Stamp text="PROCESSED" tone="red" />
            <Stamp text="CLASSIFIED" tone="red" rotate={6} />
            <Stamp text="APPROVED" tone="green" rotate={-4} />
            <Stamp text="PRUNED" tone="orange" rotate={-12} />
          </div>
        </div>
      </Section>

      <Section id="files" kicker="06 · Case files" title="Case files">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <CaseFile
              key={n}
              tab={`Problem statement · ${String(n).padStart(2, '0')}`}
              number={`CHR-PS-${String(n).padStart(3, '0')}`}
              title="Track pending"
              stamp={<Stamp text="CLASSIFIED" rotate={-10} className="text-lg" />}
            >
              {PENDING_LABEL}. Problem statements are released by the organizers.
            </CaseFile>
          ))}
        </div>
      </Section>

      <Section id="door" kicker="07 · Page transition" title="Time door">
        <p className="max-w-prose text-paper/85">
          Every route change will open a door from wherever you clicked. Try it: the counter below changes while the door
          covers the screen.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-6">
          <TvaButton
            label="Open a time door"
            themed="Demo · no navigation"
            onClick={(e) => openDoor(e, () => setDoorCount((c) => c + 1))}
          />
          <span className="t-crt text-2xl text-tva-amber">DOORS TRAVERSED: {doorCount}</span>
        </div>
      </Section>
    </main>
  )
}
