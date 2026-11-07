import { useMemo, useRef, useState, useSyncExternalStore } from 'react'
import {
  AnimatePresence,
  motion,
  motionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'motion/react'
import { MULTIVERSE } from '../content/story'
import { SectionHeader } from '../components/layout/SectionHeader'

/**
 * The multiverse model, told by scrolling. The section pins; as you scroll:
 *  1. timelines branch out and each runs its chapter round (dots = teams),
 *  2. the top 5 of every branch light up and the rest are pruned,
 *  3. the survivors travel their timelines into the Nexus, which flares,
 *     and every line turns Sacred-Timeline cream.
 * Desktop flows left → right; phones flow top → bottom.
 */

type Pt = { x: number; y: number }
type Curve = [Pt, Pt, Pt, Pt]

const bez = ([a, b, c, d]: Curve, t: number): Pt => {
  const u = 1 - t
  const w = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t]
  return { x: w[0] * a.x + w[1] * b.x + w[2] * c.x + w[3] * d.x, y: w[0] * a.y + w[1] * b.y + w[2] * c.y + w[3] * d.y }
}
const curvePath = ([a, b, c, d]: Curve) => `M${a.x} ${a.y} C${b.x} ${b.y} ${c.x} ${c.y} ${d.x} ${d.y}`

function geometry(vertical: boolean, n: number) {
  // Lay out horizontally, then swap axes for phones.
  const W = 1120
  const H = 720
  const nexus = { x: 1000, y: H / 2 }
  const ys = Array.from({ length: n }, (_, i) => 90 + (i * (H - 180)) / (n - 1))
  const curves: Curve[] = ys.map((y) => [
    { x: 200, y },
    { x: 560, y },
    { x: 800, y: nexus.y + (y - nexus.y) * 0.12 },
    nexus,
  ])
  const swap = (p: Pt): Pt => (vertical ? { x: p.y, y: p.x } : p)
  return {
    viewBox: vertical ? `0 0 ${H} ${W}` : `0 0 ${W} ${H}`,
    curves: curves.map((c) => c.map(swap) as Curve),
    nexus: swap(nexus),
    vertical,
  }
}

const TEAM_T = (k: number) => 0.13 + k * 0.032 // where each team dot sits on its branch
const isPruned = (k: number, branch: number) => [1, 4, 6].includes((k + branch * 3) % 8)

function useIsDesktop() {
  return useSyncExternalStore(
    (cb) => {
      const m = window.matchMedia('(min-width: 768px)')
      m.addEventListener('change', cb)
      return () => m.removeEventListener('change', cb)
    },
    () => window.matchMedia('(min-width: 768px)').matches,
    () => true,
  )
}

// ── pieces ───────────────────────────────────────────────────────────────────

const CREAM = '#f3e6cf'
const ORANGE = '#e4834a'

function Branch({ curve, i, p, label, invite, vertical }: { curve: Curve; i: number; p: MotionValue<number>; label: string; invite: boolean; vertical: boolean }) {
  const draw = useTransform(p, [0.02 + i * 0.025, 0.2 + i * 0.025], [0, 1])
  const stroke = useTransform(p, [0.86, 0.95], [ORANGE, CREAM])
  const width = useTransform(p, [0.86, 0.95], [2, 3.2])
  const nodeScale = useTransform(p, [i * 0.025, 0.06 + i * 0.025], [0, 1])
  const start = curve[0]

  return (
    <g>
      <motion.path d={curvePath(curve)} fill="none" style={{ pathLength: draw, stroke, strokeWidth: width }} strokeLinecap="round" filter="url(#mv-glow)" />
      <motion.g style={{ scale: nodeScale, x: start.x, y: start.y }}>
        {invite && <circle r={22} fill="none" stroke={ORANGE} strokeDasharray="4 5" className="mv-pulse" />}
        <circle r={11} fill="var(--color-crt-black)" stroke={invite ? ORANGE : CREAM} strokeWidth={3} />
        <circle r={4} fill={invite ? ORANGE : CREAM} />
        {/* phones: label runs upward above the node; desktop: to the left */}
        <text
          x={vertical ? 26 : -24}
          y={vertical ? 9 : 7}
          textAnchor={vertical ? 'start' : 'end'}
          className="t-crt"
          fontSize={vertical ? 28 : 22}
          fill={invite ? ORANGE : 'var(--color-paper-muted)'}
          transform={vertical ? 'rotate(-90)' : undefined}
        >
          {label.toUpperCase()}
        </text>
      </motion.g>
    </g>
  )
}

function Team({ curve, k, j, i, p, pruned }: { curve: Curve; k: number; j: number; i: number; p: MotionValue<number>; pruned: boolean }) {
  const t0 = TEAM_T(k)
  const appear = 0.17 + k * 0.012 + i * 0.008
  const scale = useTransform(p, pruned ? [appear, appear + 0.03, 0.4, 0.46] : [appear, appear + 0.03, 0.42, 0.48], pruned ? [0, 1, 1.25, 0.6] : [0, 1, 1, 1.45])
  const fill = useTransform(p, [0.38, 0.44], ['#9a8f72', pruned ? '#d24a3a' : '#f0a24a'])
  const opacity = useTransform(p, pruned ? [0.44, 0.52] : [0.9, 0.96], pruned ? [1, 0] : [1, 0.9])
  // Pruned teams fall off the branch; selected ones travel to the Nexus.
  const travelStart = 0.6 + j * 0.022 + i * 0.012
  const tt = useTransform(p, [travelStart, travelStart + 0.2], [t0, 1])
  const drop = useTransform(p, [0.44, 0.54], [0, 46])
  const x = useTransform(tt, (t) => bez(curve, t).x)
  const y = useTransform([tt, drop], ([t, d]: number[]) => bez(curve, t).y + (pruned ? d : 0))

  return <motion.circle r={6.5} style={{ x, y, scale, fill, opacity }} />
}

function Nexus({ at, p, vertical }: { at: Pt; p: MotionValue<number>; vertical: boolean }) {
  const core = useTransform(p, [0.5, 0.62, 0.84, 0.92], [0, 0.7, 0.7, 1.35])
  const ring1 = useTransform(p, [0.82, 1], [0.6, 3.2])
  const ring1o = useTransform(p, [0.82, 0.9, 1], [0, 0.9, 0])
  const ring2 = useTransform(p, [0.88, 1], [0.6, 2.4])
  const ring2o = useTransform(p, [0.88, 0.94, 1], [0, 0.7, 0])
  const labelO = useTransform(p, [0.86, 0.94], [0, 1])
  const halo = useTransform(p, [0.6, 0.92], [0.15, 0.85])

  return (
    <g transform={`translate(${at.x} ${at.y})`}>
      <motion.circle r={120} fill="url(#mv-halo)" style={{ opacity: halo }} />
      <motion.circle r={40} fill="none" stroke="#ffd08a" strokeWidth={2} style={{ scale: ring1, opacity: ring1o }} />
      <motion.circle r={40} fill="none" stroke={CREAM} strokeWidth={1.5} style={{ scale: ring2, opacity: ring2o }} />
      <motion.g style={{ scale: core }}>
        <circle r={34} fill="var(--color-crt-black)" stroke={CREAM} strokeWidth={3} />
        {/* compass star, after the poster glyph */}
        <path d="M0 -58 L7 -7 L58 0 L7 7 L0 58 L-7 7 L-58 0 L-7 -7 Z" fill={CREAM} />
        <circle r={5} fill="var(--color-tva-orange)" />
      </motion.g>
      <motion.g style={{ opacity: labelO }} transform={vertical ? 'translate(0 96)' : 'translate(0 102)'}>
        <text textAnchor="middle" className="t-display" fontSize={34} fontWeight={700} fill={CREAM}>
          {MULTIVERSE.nexus.label.toUpperCase()}
        </text>
        <text y={30} textAnchor="middle" className="t-crt" fontSize={22} fill="var(--color-tva-orange)">
          {MULTIVERSE.nexus.where.toUpperCase()}
        </text>
        <text y={56} textAnchor="middle" className="t-crt" fontSize={22} fill="var(--color-tva-orange)">
          {MULTIVERSE.nexus.when.toUpperCase()}
        </text>
      </motion.g>
    </g>
  )
}

function Scene({ p, vertical }: { p: MotionValue<number>; vertical: boolean }) {
  const branches = vertical ? MULTIVERSE.branches.slice(-5) : MULTIVERSE.branches
  const g = useMemo(() => geometry(vertical, branches.length), [vertical, branches.length])
  const marker = bez(g.curves[0], 0.24)
  const markerO = useTransform(p, [0.16, 0.22, 0.54, 0.6], [0, 1, 1, 0])
  const [selected, setSelected] = useState(p.get() >= 0.4)
  useMotionValueEvent(p, 'change', (v) => setSelected(v >= 0.4))

  return (
    <svg viewBox={g.viewBox} className="h-full w-full" aria-hidden="true" preserveAspectRatio="xMidYMid meet">
      <defs>
        <filter id="mv-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <radialGradient id="mv-halo">
          <stop offset="0%" stopColor="#f0a24a" stopOpacity={0.55} />
          <stop offset="60%" stopColor="#2e502d" stopOpacity={0.25} />
          <stop offset="100%" stopColor="#2e502d" stopOpacity={0} />
        </radialGradient>
      </defs>

      {/* the chapter-round band */}
      <motion.g style={{ opacity: markerO }}>
        {vertical ? (
          <line x1={20} x2={700} y1={marker.y} y2={marker.y} stroke="var(--color-orange-dim)" strokeDasharray="6 8" />
        ) : (
          <line x1={marker.x} x2={marker.x} y1={30} y2={690} stroke="var(--color-orange-dim)" strokeDasharray="6 8" />
        )}
        <text
          x={vertical ? 24 : marker.x + 10}
          y={vertical ? marker.y - 50 : 40}
          className="t-crt"
          fontSize={vertical ? 26 : 22}
          fill="var(--color-tva-orange)"
        >
          {selected ? `TOP ${MULTIVERSE.qualifiers} SELECTED` : 'CHAPTER ROUNDS'}
        </text>
      </motion.g>

      {g.curves.map((c, i) => (
        <Branch key={i} curve={c} i={i} p={p} label={branches[i]} invite={i === g.curves.length - 1} vertical={vertical} />
      ))}

      {g.curves.map((c, i) => {
        let j = 0
        return Array.from({ length: MULTIVERSE.teamsShownPerChapter }, (_, k) => {
          const pruned = isPruned(k, i)
          return <Team key={`${i}-${k}`} curve={c} k={k} j={pruned ? 0 : j++} i={i} p={p} pruned={pruned} />
        })
      })}

      <Nexus at={g.nexus} p={p} vertical={vertical} />
    </svg>
  )
}

function Caption({ stage }: { stage: number }) {
  const s = MULTIVERSE.stages[stage]
  return (
    <div className="relative">
      <div className="flex gap-1.5" aria-hidden="true">
        {MULTIVERSE.stages.map((_, i) => (
          <span key={i} className={`h-1.5 flex-1 rounded-full transition-colors duration-500 ${i <= stage ? 'bg-tva-orange' : 'bg-crt-grid'}`} />
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={stage}
          initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -10, filter: 'blur(6px)' }}
          transition={{ duration: 0.35 }}
          className="mt-5"
        >
          <p className="t-crt text-xl text-orange-dim">
            {s.n} / 0{MULTIVERSE.stages.length} · {s.themed.toUpperCase()}
          </p>
          <h3 className="t-display mt-1 text-4xl font-bold text-paper sm:text-5xl">{s.title}</h3>
          <p className="mt-3 max-w-sm text-base leading-relaxed text-paper/80 sm:text-lg">{s.caption}</p>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

export function Multiverse() {
  const reduce = useReducedMotion()
  const desktop = useIsDesktop()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const [stage, setStage] = useState(0)
  const still = useMemo(() => motionValue(0.56), [])

  useMotionValueEvent(scrollYProgress, 'change', (v) => setStage(v < 0.36 ? 0 : v < 0.6 ? 1 : 2))

  const header = <SectionHeader id="multiverse-title" index="02" label={MULTIVERSE.label} title={MULTIVERSE.title} />

  // Reduced motion: one still frame (teams selected) plus all three steps as a list.
  if (reduce) {
    return (
      <section id="multiverse" aria-labelledby="multiverse-title" className="mx-auto max-w-7xl scroll-mt-16 px-4 py-24 sm:px-8">
        {header}
        <div className="mt-10 aspect-[5/3] w-full">
          <Scene p={still} vertical={!desktop} />
        </div>
        <ol className="mt-10 grid gap-6 md:grid-cols-3">
          {MULTIVERSE.stages.map((s) => (
            <li key={s.n}>
              <p className="t-crt text-xl text-orange-dim">{s.n} · {s.themed.toUpperCase()}</p>
              <h3 className="t-display text-4xl font-bold text-paper">{s.title}</h3>
              <p className="mt-2 text-paper/80">{s.caption}</p>
            </li>
          ))}
        </ol>
      </section>
    )
  }

  return (
    <section id="multiverse" ref={ref} aria-labelledby="multiverse-title" className="relative h-[420vh] scroll-mt-16">
      <div className="sticky top-0 flex h-svh flex-col overflow-hidden pt-20 pb-6">
        <div aria-hidden="true" className="tva-grid absolute inset-0 opacity-50 [--grid:40px]" />
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_50%,transparent_20%,var(--color-crt-black)_80%)]" />

        <div className="relative mx-auto grid min-h-0 w-full max-w-7xl flex-1 grid-rows-[auto_minmax(0,1fr)] gap-3 px-4 sm:px-8 md:grid-cols-[minmax(260px,320px)_1fr] md:grid-rows-1 md:items-center md:gap-10">
          <div>
            {header}
            <div className="mt-3 md:mt-10" aria-live="polite">
              <Caption stage={stage} />
            </div>
          </div>
          <div className="relative h-full min-h-0">
            <Scene p={scrollYProgress} vertical={!desktop} />
          </div>
        </div>
        <p className="t-meta relative mx-auto mt-2 max-w-7xl px-4 text-paper-muted/70">{MULTIVERSE.illustrativeNote}</p>
      </div>
    </section>
  )
}
