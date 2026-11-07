import { useCountdown } from '../../hooks/useCountdown'
import { SevenSegment } from './SevenSegment'

const pad = (n: number, len: number) => String(n).padStart(len, '0')

function Unit({ value, digits, label }: { value: number; digits: number; label: string }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="flex gap-[0.12em] rounded-md bg-black/70 px-[0.25em] py-[0.2em] shadow-[inset_0_0_0_1px_rgb(141_58_25/0.45),0_0_24px_rgb(240_162_74/0.08)]">
        {pad(value, digits)
          .split('')
          .map((d, i) => (
            <SevenSegment
              key={i}
              value={d}
              className="h-[1em] w-[0.6em] drop-shadow-[0_0_6px_rgb(240_162_74/0.55)]"
            />
          ))}
      </div>
      <span className="t-meta text-orange-dim">{label}</span>
    </div>
  )
}

function Colon() {
  return (
    <span aria-hidden="true" className="flex h-[1.4em] flex-col justify-center gap-[0.22em] pb-6">
      <span className="block size-[0.09em] min-h-1 min-w-1 bg-tva-amber shadow-[0_0_6px_var(--color-tva-amber)]" />
      <span className="block size-[0.09em] min-h-1 min-w-1 bg-tva-amber shadow-[0_0_6px_var(--color-tva-amber)]" />
    </span>
  )
}

/**
 * "Time until convergence." Seven-segment readout counting down to the Grand Finale.
 * Size it with font-size on the parent: one digit is 1em tall.
 */
export function Countdown({ targetISO, className = '' }: { targetISO: string; className?: string }) {
  const t = useCountdown(targetISO)
  const summary = t.done
    ? 'The Grand Finale has begun.'
    : `${t.days} days, ${t.hours} hours and ${t.minutes} minutes until the Grand Finale.`

  return (
    <div className={className} role="timer" aria-label={summary}>
      <div className="flex items-start justify-center gap-[0.18em]" aria-hidden="true">
        <Unit value={t.days} digits={t.days > 99 ? 3 : 2} label="Days" />
        <Colon />
        <Unit value={t.hours} digits={2} label="Hrs" />
        <Colon />
        <Unit value={t.minutes} digits={2} label="Min" />
        <Colon />
        <Unit value={t.seconds} digits={2} label="Sec" />
      </div>
    </div>
  )
}
