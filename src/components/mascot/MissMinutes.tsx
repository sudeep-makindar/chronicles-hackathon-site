import { motion, useReducedMotion } from 'motion/react'
import { useEffect, useId, useState } from 'react'

/**
 * Miss Minutes, drawn from scratch in SVG and finished as a TVA hologram:
 * a thick orange clock disc, big eyes, tube arms with striped cuffs, pale
 * gloves, orange shoes, an orange glow and scanlines clipped to her shape.
 * Everything she does is a pose + an expression.
 */

export type Pose = 'idle' | 'wave' | 'point' | 'shrug'
export type Expression = 'happy' | 'talk' | 'wink' | 'worried' | 'smug'

const LINE = '#4a200b'
const DARK = '#24120a'
const ORANGE = '#ee8434'
const GLOVE = '#f6efe2'

// Face ellipse
const CX = 124
const CY = 112
const RX = 70
const RY = 78

// ── Hands ────────────────────────────────────────────────────────────────────

function Hand({ variant }: { variant: 'open' | 'point' }) {
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* striped cuff, same orange as the body */}
      <rect x={-6.5} y={6} width={13} height={14} rx={3} fill={ORANGE} stroke={LINE} strokeWidth={2} />
      <path d="M-6 10 H6 M-6 13.5 H6 M-6 17 H6" stroke={LINE} strokeWidth={1.6} />
      <g fill={GLOVE} stroke={LINE} strokeWidth={2}>
        {variant === 'open' ? (
          <path d="M-11 -1 C-14 -8 -15 -16 -12 -18 C-9 -20 -7 -16 -6 -12 L-6 -25 C-6 -29 -1 -29 -1 -25 L-1 -14 L0 -28 C0 -32 5 -32 5 -28 L5 -14 L7 -25 C7 -29 12 -28 11 -24 L10 -10 C12 -14 16 -13 15 -9 L12 2 C10 7 6 8 0 8 C-6 8 -9 5 -11 -1 Z" />
        ) : (
          <path d="M-10 0 C-11 -8 -7 -12 -2 -12 L-2 -30 C-2 -34 3 -34 3 -30 L3 -12 C8 -12 11 -8 10 -2 L9 3 C8 7 5 8 0 8 C-6 8 -9 5 -10 0 Z" />
        )}
      </g>
    </g>
  )
}

// ── Arms: orange tubes with a thin outline ───────────────────────────────────

interface ArmSpec {
  d: string
  hand: { x: number; y: number; r: number; v: 'open' | 'point' }
}

const DOWN_LEFT: ArmSpec = { d: 'M60 136 C48 156 42 172 40 186', hand: { x: 39, y: 192, r: 170, v: 'open' } }
const DOWN_RIGHT: ArmSpec = { d: 'M190 134 C202 154 208 170 210 184', hand: { x: 211, y: 190, r: 190, v: 'open' } }

const ARMS: Record<Pose, { left: ArmSpec; right: ArmSpec }> = {
  idle: { left: DOWN_LEFT, right: DOWN_RIGHT },
  wave: {
    left: DOWN_LEFT,
    right: { d: 'M190 124 C210 112 218 94 214 76', hand: { x: 214, y: 70, r: 8, v: 'open' } },
  },
  point: {
    left: DOWN_LEFT,
    right: { d: 'M190 122 C206 110 212 96 212 82', hand: { x: 212, y: 76, r: 4, v: 'point' } },
  },
  shrug: {
    left: { d: 'M58 132 C40 128 28 116 26 100', hand: { x: 25, y: 94, r: -18, v: 'open' } },
    right: { d: 'M190 130 C208 126 220 114 222 98', hand: { x: 223, y: 92, r: 18, v: 'open' } },
  },
}

function Arm({ spec, wave }: { spec: ArmSpec; wave?: boolean }) {
  const { x, y, r, v } = spec.hand
  return (
    <motion.g
      style={{ originX: '0%', originY: '100%' }}
      animate={wave ? { rotate: [0, -12, 5, -12, 0] } : { rotate: 0 }}
      transition={wave ? { duration: 1.3, repeat: Infinity, repeatDelay: 0.8, ease: 'easeInOut' } : { duration: 0.3 }}
    >
      <path d={spec.d} stroke={LINE} strokeWidth={10} strokeLinecap="round" fill="none" />
      <path d={spec.d} stroke={ORANGE} strokeWidth={6.5} strokeLinecap="round" fill="none" />
      <g transform={`translate(${x} ${y}) rotate(${r}) scale(1.25)`}>
        <Hand variant={v} />
      </g>
    </motion.g>
  )
}

// ── Face ─────────────────────────────────────────────────────────────────────

function Eye({ cx, side, expression, blink, faceFill }: { cx: number; side: 1 | -1; expression: Expression; blink: boolean; faceFill: string }) {
  const cy = 98
  if (expression === 'wink' && side === -1) {
    return (
      <g stroke={LINE} strokeWidth={3.2} strokeLinecap="round" fill="none">
        <path d={`M${cx - 14} ${cy + 4} Q${cx} ${cy - 6} ${cx + 14} ${cy + 4}`} />
        <path d={`M${cx - 10} ${cy - 1} l-4 -6 M${cx - 3} ${cy - 3} l-1 -7 M${cx + 4} ${cy - 3} l1 -7`} strokeWidth={2.4} />
      </g>
    )
  }
  const lookX = expression === 'worried' ? 0 : 1.5
  const lookY = expression === 'worried' ? 2 : -4
  return (
    <motion.g style={{ originX: '50%', originY: '50%' }} animate={{ scaleY: blink ? 0.08 : 1 }} transition={{ duration: 0.07 }}>
      {/* lashes along the top of the eye */}
      <g stroke={LINE} strokeWidth={2.4} strokeLinecap="round">
        <path d={`M${cx - 9} ${cy - 22} q-2 -5 -5 -8`} fill="none" />
        <path d={`M${cx - 1} ${cy - 25.5} q0 -5 -1 -9`} fill="none" />
        <path d={`M${cx + 7} ${cy - 23} q2 -5 5 -8`} fill="none" />
        {side === 1 ? <path d={`M${cx + 13} ${cy - 18} q3 -3 7 -4`} fill="none" /> : <path d={`M${cx - 15} ${cy - 17} q-3 -3 -7 -4`} fill="none" />}
      </g>
      <ellipse cx={cx} cy={cy} rx={18} ry={26} fill="#fbf4e8" stroke={LINE} strokeWidth={2.6} />
      <ellipse cx={cx + lookX} cy={cy + lookY} rx={11.5} ry={16.5} fill={DARK} />
      <ellipse cx={cx + lookX - 3.5} cy={cy + lookY - 7} rx={3.4} ry={4.6} fill="#fff" opacity={0.9} />
      {expression === 'smug' && (
        <path
          d={`M${cx - 17.9} ${cy - 1} A18 26 0 0 1 ${cx + 17.9} ${cy - 1} Z`}
          fill={faceFill}
          stroke={LINE}
          strokeWidth={2.6}
          strokeLinejoin="round"
        />
      )}
    </motion.g>
  )
}

function Mouth({ expression, open }: { expression: Expression; open: boolean }) {
  if (expression === 'talk' && open) {
    return (
      <g>
        <ellipse cx={125} cy={150} rx={9} ry={7.5} fill={DARK} />
        <ellipse cx={125} cy={154} rx={5} ry={2.6} fill="#c8433a" />
      </g>
    )
  }
  if (expression === 'worried') {
    return <path d="M113 152 Q119 147 125 151 Q131 155 137 150" stroke={LINE} strokeWidth={3} strokeLinecap="round" fill="none" />
  }
  if (expression === 'smug') {
    return <path d="M110 150 Q126 156 142 143" stroke={LINE} strokeWidth={3.2} strokeLinecap="round" fill="none" />
  }
  // Small closed smile with a hint of lip.
  return (
    <g strokeLinecap="round">
      <path d="M107 146 Q125 160 145 143 Q126 153 107 146 Z" fill={LINE} stroke={LINE} strokeWidth={2} strokeLinejoin="round" />
      <path d="M104 144 q2 3 5 3 M148 141 q-2 3 -5 3.5" stroke={LINE} strokeWidth={2} fill="none" />
    </g>
  )
}

function Ticks() {
  const ticks = []
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6
    const major = i % 3 === 0
    const k1 = major ? 0.76 : 0.83
    const k2 = 0.92
    const sin = Math.sin(a)
    const cos = Math.cos(a)
    ticks.push(
      <line
        key={i}
        x1={CX + sin * RX * k1}
        y1={CY - cos * RY * k1}
        x2={CX + sin * RX * k2}
        y2={CY - cos * RY * k2}
        stroke={LINE}
        strokeWidth={major ? 4.2 : 2.6}
        strokeLinecap="round"
      />,
    )
  }
  return <g>{ticks}</g>
}

function Shoe({ x, flip }: { x: number; flip?: boolean }) {
  return (
    <g transform={`translate(${x} 252) scale(${flip ? -1 : 1} 1)`} strokeLinejoin="round">
      <path d="M4 -8 C-6 -10 -18 -6 -20 4 C-21 10 -14 12 -2 12 L8 12 C12 12 13 6 11 0 C10 -6 8 -8 4 -8 Z" fill="#e8843a" stroke={LINE} strokeWidth={2.4} />
      <path d="M-19 7 C-12 11 2 11 12 8" stroke="#f6dcb8" strokeWidth={3} strokeLinecap="round" fill="none" />
      <path d="M-6 -6 C-4 -2 2 -2 4 -6" stroke={LINE} strokeWidth={1.6} fill="none" />
    </g>
  )
}

// ── Whole character ──────────────────────────────────────────────────────────

export function MissMinutes({
  pose = 'idle',
  expression = 'happy',
  talking = false,
  hologram = true,
  className = '',
  title = 'Miss Minutes',
}: {
  pose?: Pose
  expression?: Expression
  /** Animates the mouth while a line is being typed. */
  talking?: boolean
  /** Orange glow + scanlines. Turn off for small icon sizes. */
  hologram?: boolean
  className?: string
  title?: string
}) {
  const reduce = useReducedMotion()
  const uid = useId().replace(/:/g, '')
  const [blink, setBlink] = useState(false)
  const [mouthOpen, setMouthOpen] = useState(false)

  useEffect(() => {
    if (reduce) return
    let t: number
    const loop = () => {
      t = window.setTimeout(() => {
        setBlink(true)
        window.setTimeout(() => setBlink(false), 110)
        loop()
      }, 2600 + Math.random() * 2600)
    }
    loop()
    return () => window.clearTimeout(t)
  }, [reduce])

  useEffect(() => {
    if (!talking || reduce) {
      setMouthOpen(false)
      return
    }
    const t = window.setInterval(() => setMouthOpen((o) => !o), 140)
    return () => window.clearInterval(t)
  }, [talking, reduce])

  const face: Expression = talking ? 'talk' : expression
  const arms = ARMS[pose]
  const faceFill = `url(#${uid}-face)`
  const figure = `${uid}-figure`

  return (
    <svg
      viewBox="0 0 240 280"
      role="img"
      aria-label={title}
      className={`overflow-visible ${hologram ? 'mm-hologram' : ''} ${className}`}
    >
      <defs>
        <radialGradient id={`${uid}-face`} cx="38%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#ffb066" />
          <stop offset="45%" stopColor="#f08a3a" />
          <stop offset="100%" stopColor="#d2622a" />
        </radialGradient>
        <linearGradient id={`${uid}-rim`} x1="0" x2="1">
          <stop offset="0%" stopColor="#8d3a19" />
          <stop offset="100%" stopColor="#c45a22" />
        </linearGradient>
        <radialGradient id={`${uid}-floor`}>
          <stop offset="0%" stopColor="#f0a24a" stopOpacity={0.55} />
          <stop offset="100%" stopColor="#f0a24a" stopOpacity={0} />
        </radialGradient>
        <pattern id={`${uid}-scan`} width="4" height="3.2" patternUnits="userSpaceOnUse">
          <rect width="4" height="1.1" fill="#3a1505" opacity={0.35} />
        </pattern>
        <filter id={`${uid}-solid`}>
          <feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 1 0" />
        </filter>
        <mask id={`${uid}-mask`} maskUnits="userSpaceOnUse" x="-20" y="-20" width="280" height="320">
          <use href={`#${figure}`} filter={`url(#${uid}-solid)`} />
        </mask>
      </defs>

      {hologram && <ellipse cx={124} cy={264} rx={78} ry={11} fill={`url(#${uid}-floor)`} />}

      <motion.g
        animate={reduce ? undefined : { y: [0, -5, 0], rotate: [-1.2, 1.2, -1.2] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
        style={{ originX: '50%', originY: '100%' }}
      >
        <g id={figure}>
          {/* legs + shoes */}
          <g stroke={DARK} strokeWidth={5.5} strokeLinecap="round" fill="none">
            <path d="M114 186 C113 208 111 228 110 246" />
            <path d="M136 186 C137 208 139 228 140 246" />
          </g>
          <Shoe x={106} />
          <Shoe x={144} flip />

          <Arm spec={arms.left} />

          {/* the disc: side edge first, then the face */}
          <ellipse cx={CX - 8} cy={CY + 2} rx={RX} ry={RY} fill={`url(#${uid}-rim)`} stroke={LINE} strokeWidth={2.4} />
          <ellipse cx={CX} cy={CY} rx={RX} ry={RY} fill={faceFill} stroke={LINE} strokeWidth={2.6} />
          <path d={`M${CX - 52} ${CY - 34} A${RX - 10} ${RY - 10} 0 0 1 ${CX - 6} ${CY - 66}`} stroke="#ffd2a0" strokeWidth={4} strokeLinecap="round" fill="none" opacity={0.45} />
          <Ticks />

          <Eye cx={101} side={-1} expression={face} blink={blink} faceFill={faceFill} />
          <Eye cx={149} side={1} expression={face} blink={blink} faceFill={faceFill} />

          {/* the clock's centre pin doubles as her nose */}
          <circle cx={126} cy={133} r={3.2} fill={LINE} />

          <g transform="translate(0 5)">
            <Mouth expression={face} open={mouthOpen} />
          </g>

          <Arm spec={arms.right} wave={pose === 'wave' && !reduce} />
        </g>

        {hologram && <rect x={-20} y={-20} width={280} height={320} fill={`url(#${uid}-scan)`} mask={`url(#${uid}-mask)`} />}
      </motion.g>
    </svg>
  )
}
