import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { EVENT } from '../content/event'
import { DOOR_PASS } from '../content/story'

/**
 * Scroll-scrubbed passage between the hero and the story: the tagline splits,
 * a sliver of light opens into a time door, the door rushes forward until it
 * fills the screen, and you come out the other side.
 */
export function DoorPass() {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] })

  // Tagline halves drift apart and fade.
  const leftX = useTransform(p, [0, 0.45], ['0%', '-60%'])
  const rightX = useTransform(p, [0, 0.45], ['0%', '60%'])
  const tagOpacity = useTransform(p, [0, 0.12, 0.4], [0, 1, 0])
  // The door: a sliver → a door → the whole screen.
  const doorScaleX = useTransform(p, [0.1, 0.3], [0.03, 1])
  const doorScaleY = useTransform(p, [0.05, 0.18], [0, 1])
  const doorScale = useTransform(p, [0.42, 0.9], [1, 16])
  const doorOpacity = useTransform(p, [0.04, 0.1], [0, 1])
  const glow = useTransform(p, [0.3, 0.6], [0.4, 1])
  // The grid floor tilts away and the world beyond the door fades up at the end.
  const gridScale = useTransform(p, [0, 1], [1, 2.2])
  const exitOpacity = useTransform(p, [0.86, 0.97], [0, 1])
  const captionOpacity = useTransform(p, [0.15, 0.25, 0.42, 0.5], [0, 1, 1, 0])

  if (reduce) {
    return (
      <section aria-label={EVENT.tagline} className="border-y border-tva-rust/40 py-20 text-center">
        <p className="t-display text-5xl font-bold text-paper sm:text-7xl">{DOOR_PASS.left}</p>
        <p className="t-display text-5xl font-bold text-tva-orange sm:text-7xl">{DOOR_PASS.right}</p>
      </section>
    )
  }

  return (
    <section ref={ref} aria-label={EVENT.tagline} className="relative h-[260vh]">
      <div className="sticky top-0 h-svh overflow-hidden">
        <motion.div aria-hidden="true" style={{ scale: gridScale }} className="tva-grid absolute inset-0 [--grid:44px]" />
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_10%,var(--color-crt-black)_75%)]" />

        {/* tagline halves */}
        <motion.div style={{ opacity: tagOpacity }} className="absolute inset-0 flex flex-col items-center justify-center gap-2 px-4">
          <motion.p style={{ x: leftX }} className="t-display text-center text-[13vw] leading-none font-bold text-paper sm:text-[9vw]">
            {DOOR_PASS.left}
          </motion.p>
          <motion.p style={{ x: rightX }} className="t-display text-center text-[13vw] leading-none font-bold text-tva-orange sm:text-[9vw]">
            {DOOR_PASS.right}
          </motion.p>
        </motion.div>

        {/* the time door */}
        <div aria-hidden="true" className="absolute inset-0 grid place-items-center">
          <motion.div style={{ scale: doorScale, opacity: doorOpacity }} className="relative h-[46svh] max-h-[420px] w-[26svh] max-w-[240px]">
            <motion.div style={{ scaleX: doorScaleX, scaleY: doorScaleY }} className="absolute inset-0">
              <motion.div
                style={{ opacity: glow }}
                className="absolute -inset-10 rounded-[40px] bg-[radial-gradient(ellipse_at_center,rgb(240_162_74/0.55),transparent_70%)] blur-xl"
              />
              <div className="absolute inset-0 border-[3px] border-[#ffd08a] bg-[radial-gradient(ellipse_at_center,#fff1d6_0%,#f0a24a_32%,#e4834a_58%,#8d3a19_100%)] shadow-[0_0_30px_#f0a24a,0_0_90px_#e4834a,inset_0_0_40px_#ffd08a]" />
              <div className="door-shimmer absolute inset-0 bg-[repeating-linear-gradient(90deg,rgb(255_255_255/0.1)_0_2px,transparent_2px_10px)] mix-blend-overlay" />
            </motion.div>
          </motion.div>
        </div>

        <motion.p style={{ opacity: captionOpacity }} className="t-crt absolute inset-x-0 bottom-[12svh] text-center text-xl text-tva-orange sm:text-2xl">
          {DOOR_PASS.caption}
        </motion.p>

        {/* the other side */}
        <motion.div aria-hidden="true" style={{ opacity: exitOpacity }} className="absolute inset-0 bg-crt-black" />
      </div>
    </section>
  )
}
