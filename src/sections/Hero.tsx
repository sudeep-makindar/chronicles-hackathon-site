import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import wordmark from '../assets/wordmark.png'
import { EVENT, LINKS } from '../content/event'
import { MASCOT, MASCOT_LINES } from '../content/mascot'
import { FOOTER } from '../content/site'
import { Countdown } from '../components/tva/Countdown'
import { DiamondRule } from '../components/tva/DiamondRule'
import { TvaButton } from '../components/tva/TvaButton'
import { MissMinutes } from '../components/mascot/MissMinutes'
import { SpeechScreen } from '../components/mascot/SpeechScreen'
import { useIntroDone } from '../components/intro/BootIntro'
import { useJump } from '../components/layout/SmoothScroll'

/** Slow concentric rings + compass ticks behind the wordmark (from the poster's glyph). */
function Rings() {
  return (
    <svg aria-hidden="true" viewBox="-300 -300 600 600" className="ring-spin absolute top-1/2 left-1/2 w-[min(150vw,1100px)] -translate-x-1/2 -translate-y-1/2 opacity-60">
      <g fill="none" stroke="var(--color-tva-orange)">
        <circle r={290} strokeOpacity={0.12} />
        <circle r={240} strokeOpacity={0.18} strokeDasharray="2 10" />
        <circle r={190} strokeOpacity={0.14} />
        <circle r={140} strokeOpacity={0.1} strokeDasharray="40 14" />
        {Array.from({ length: 48 }, (_, i) => (
          <line key={i} x1={0} y1={-290} x2={0} y2={i % 4 === 0 ? -272 : -282} strokeOpacity={0.3} transform={`rotate(${i * 7.5})`} />
        ))}
      </g>
    </svg>
  )
}

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
}
const rise = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.2, 0.9, 0.1, 1] as const } },
}

export function Hero() {
  const reduce = useReducedMotion()
  const introDone = useIntroDone()
  const jump = useJump()
  const ref = useRef<HTMLElement>(null)
  // Parallax as the hero scrolls away: copy lifts and fades, rings turn, Miss Minutes drifts off.
  const { scrollYProgress: out } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const copyY = useTransform(out, [0, 1], [0, reduce ? 0 : -140])
  const copyOpacity = useTransform(out, [0, 0.75], [1, 0])
  const ringTurn = useTransform(out, [0, 1], [0, reduce ? 0 : 70])
  const ringScale = useTransform(out, [0, 1], [1, reduce ? 1 : 1.35])
  const mmX = useTransform(out, [0, 1], [0, reduce ? 0 : 160])
  const [line, setLine] = useState(0)
  const [talking, setTalking] = useState(true)
  const [bubble, setBubble] = useState(true)
  const lines = [...MASCOT_LINES.greet, ...MASCOT_LINES.countdown, ...MASCOT_LINES.register]

  const nextLine = () => {
    setBubble(true)
    setTalking(true)
    setLine((l) => l + 1)
  }

  // Hovering Register makes her react.
  useEffect(() => {
    const onReact = () => {
      setBubble(true)
      setTalking(true)
      setLine(lines.length - 1)
    }
    window.addEventListener('mm:react', onReact)
    return () => window.removeEventListener('mm:react', onReact)
  }, [lines.length])

  return (
    <section ref={ref} id="top" aria-labelledby="hero-title" className="tva-grid relative isolate overflow-hidden pt-16 [--grid:32px]">
      {/* the Sacred Timeline glow: poster green behind the wordmark */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_55%_at_50%_38%,rgb(46_80_45/0.75),rgb(26_46_27/0.35)_45%,transparent_75%)]" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,transparent_40%,var(--color-crt-black)_95%)]" />
      <motion.div aria-hidden="true" className="absolute inset-0 -z-10" style={{ rotate: ringTurn, scale: ringScale }}>
        <Rings />
      </motion.div>

      {/* HUD corners (reference 07) */}
      <div aria-hidden="true" className="t-crt pointer-events-none absolute top-20 left-4 hidden text-lg text-orange-dim sm:left-8 sm:block">
        CHR // BRANCH MONITOR
      </div>
      <div aria-hidden="true" className="t-crt pointer-events-none absolute top-20 right-4 hidden text-lg text-orange-dim sm:right-8 sm:block">
        NEXUS ETA 12.12.{EVENT.year}
      </div>

      <div className="relative mx-auto grid min-h-[calc(100svh-4rem)] max-w-7xl items-center gap-6 px-4 pt-10 pb-16 sm:px-8 lg:grid-cols-[1fr_300px] lg:gap-10 xl:grid-cols-[1fr_340px]">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate={introDone ? 'show' : 'hidden'}
          style={{ y: copyY, opacity: copyOpacity }}
          className="min-w-0 text-center lg:text-left"
        >
          <motion.p variants={rise} className="t-eyebrow text-[0.68rem] text-paper/80 sm:text-xs">
            {EVENT.organizer} presents
          </motion.p>
          <motion.h1 variants={rise} id="hero-title" className="mt-6">
            <span className="sr-only">
              {EVENT.name}: {EVENT.tagline}
            </span>
            <img
              src={wordmark}
              alt=""
              width={1650}
              height={230}
              fetchPriority="high"
              className="mx-auto w-full max-w-[720px] drop-shadow-[0_0_24px_rgb(236_228_202/0.18)] lg:mx-0"
            />
          </motion.h1>
          <motion.div variants={rise} aria-hidden="true">
            <DiamondRule className="mt-6 max-w-[720px] font-serif text-base tracking-[0.2em] text-paper sm:text-xl lg:mx-0">
              {EVENT.tagline}
            </DiamondRule>
          </motion.div>

          <motion.div variants={rise} className="mt-10 sm:mt-12">
            <p className="t-crt text-2xl text-tva-orange">Time until convergence</p>
            <p className="t-meta mt-1 text-paper-muted">
              Countdown to the Grand Finale · {EVENT.finaleDate} · {EVENT.finaleVenue}
            </p>
            <Countdown
              targetISO={EVENT.finaleStartISO}
              className="mt-5 text-[2.1rem] min-[400px]:text-[2.4rem] sm:text-6xl lg:[&>div]:justify-start"
            />
          </motion.div>

          <motion.div
            variants={rise}
            id="register"
            className="mt-10 flex scroll-mt-24 flex-col items-stretch gap-4 sm:flex-row sm:justify-center lg:justify-start"
          >
            <TvaButton
              label={`${LINKS.register.label} now`}
              themed={`${LINKS.register.themed} · ${LINKS.register.platform}`}
              href={LINKS.register.href}
              disabledNote={`Opens soon on ${LINKS.register.platform}`}
              icon={<ArrowUpRight size={22} strokeWidth={2.5} />}
              onClick={nextLine}
            />
            <TvaButton
              variant="secondary"
              label={LINKS.hostChapter.label}
              themed={LINKS.hostChapter.themed}
              href={LINKS.hostChapter.href ?? '#join'}
              onClick={LINKS.hostChapter.href ? undefined : jump}
            />
          </motion.div>
        </motion.div>

        {/* Miss Minutes, materialising beside the countdown */}
        <motion.div
          className="relative mx-auto w-52 sm:w-60 lg:w-full"
          style={{ x: mmX, opacity: copyOpacity }}
        >
          <motion.div
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 40, scale: 0.6, filter: 'blur(10px) brightness(2.5)' }}
            animate={introDone ? { opacity: 1, y: 0, scale: 1, filter: 'blur(0px) brightness(1)' } : undefined}
            transition={{ delay: 0.7, type: 'spring', stiffness: 120, damping: 16 }}
          >
          <div className="min-h-[5.5rem]">
            {bubble && (
              <SpeechScreen
                key={line}
                text={lines[line % lines.length]}
                onDone={() => setTalking(false)}
                onClose={() => setBubble(false)}
              />
            )}
          </div>
          <button
            type="button"
            onClick={nextLine}
            aria-label={`${MASCOT.name}: say something else`}
            className="mt-2 block w-full cursor-pointer rounded-xl"
          >
            <MissMinutes pose={line % 3 === 2 ? 'point' : 'wave'} talking={talking} className="w-full" />
          </button>
          <p className="t-meta mt-1 text-center text-orange-dim">
            {MASCOT.name} · {FOOTER.motto}
          </p>
          </motion.div>
        </motion.div>
      </div>

      {/* scroll cue */}
      <div aria-hidden="true" className="pointer-events-none absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex">
        <span className="t-meta text-orange-dim">Scroll to proceed</span>
        <span className="scroll-cue block h-8 w-px bg-gradient-to-b from-tva-orange to-transparent" />
      </div>
    </section>
  )
}
