import { TICKER } from '../../content/story'
import { GlyphMark } from './GlyphMark'

/** Orange TVA band with a scrolling bulletin. Static under reduced motion. */
export function Ticker({ reverse = false, tilt = -1.5 }: { reverse?: boolean; tilt?: number }) {
  const items = [...TICKER, ...TICKER]
  return (
    <div aria-hidden="true" className="relative z-10 -mx-4 overflow-hidden py-6" style={{ transform: `rotate(${tilt}deg)` }}>
      <div className="border-y-2 border-crt-black bg-tva-orange py-3 shadow-[0_0_40px_rgb(228_131_74/0.35)]">
        <div className={`ticker flex w-max items-center gap-8 ${reverse ? 'ticker-reverse' : ''}`}>
          {[0, 1].map((half) => (
            <div key={half} className="flex items-center gap-8">
              {items.map((t, i) => (
                <span key={i} className="flex items-center gap-8">
                  <span className="t-display text-2xl font-bold whitespace-nowrap text-crt-black sm:text-3xl">{t}</span>
                  <GlyphMark className="h-6 w-5 bg-crt-black" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
