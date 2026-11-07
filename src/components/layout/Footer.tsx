import wordmark from '../../assets/wordmark.png'
import { EVENT, LINKS } from '../../content/event'
import { CONTACT, FOOTER, NAV } from '../../content/site'
import { DiamondRule } from '../tva/DiamondRule'
import { Ticker } from '../tva/Ticker'
import { TemPad } from './TemPad'
import { useJump } from './SmoothScroll'

export function Footer() {
  const jump = useJump()
  const contacts = [
    CONTACT.instagram && { label: 'Instagram', href: CONTACT.instagram, text: 'Instagram · @mic_vitc' },
    CONTACT.linkedin && { label: 'LinkedIn', href: CONTACT.linkedin, text: 'LinkedIn' },
    CONTACT.github && { label: 'GitHub', href: CONTACT.github, text: 'GitHub' },
  ].filter(Boolean) as { label: string; href: string; text: string }[]

  return (
    <footer className="relative overflow-hidden bg-chron-green-deep">
      <div className="relative bg-crt-black pt-4">
        <Ticker reverse tilt={0} />
      </div>
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgb(46_80_45/0.85),transparent_70%)]" />
      <div className="relative mx-auto max-w-7xl px-4 pt-16 pb-10 sm:px-8">
        <img src={wordmark} alt={EVENT.name} width={1650} height={230} loading="lazy" className="mx-auto w-full max-w-xl opacity-95" />
        <DiamondRule className="mx-auto mt-5 max-w-xl font-serif text-sm tracking-[0.2em] text-paper sm:text-base">{EVENT.tagline}</DiamondRule>

        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="t-meta text-paper/60">Navigate</p>
            <ul className="mt-4 space-y-2">
              {NAV.map((n) => (
                <li key={n.href}>
                  <a href={n.href} onClick={jump} className="text-paper hover:text-tva-amber">
                    {n.label}
                  </a>
                </li>
              ))}
              <li>
                <a href={LINKS.register.href ?? '#register'} onClick={LINKS.register.href ? undefined : jump} className="text-paper hover:text-tva-amber">
                  {LINKS.register.label}
                </a>
              </li>
            </ul>
          </div>
          <div>
            <p className="t-meta text-paper/60">Organiser</p>
            <p className="mt-4 text-paper">{FOOTER.organizedBy}</p>
            <p className="t-meta mt-6 text-paper/60">Contact</p>
            <ul className="mt-3 space-y-2">
              {CONTACT.email && (
                <li>
                  <a href={`mailto:${CONTACT.email}`} className="break-all text-paper hover:text-tva-amber">
                    {CONTACT.email}
                  </a>
                </li>
              )}
              {CONTACT.coordinators.map((c) => (
                <li key={c.tel}>
                  <a href={`tel:${c.tel}`} className="text-paper hover:text-tva-amber">
                    {c.name} · {c.phone}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="t-meta text-paper/60">TemPad</p>
            <div className="mt-4">
              <TemPad />
            </div>
          </div>
          <div>
            <p className="t-meta text-paper/60">Follow MIC</p>
            {contacts.length ? (
              <ul className="mt-4 space-y-2">
                {contacts.map((c) => (
                  <li key={c.label}>
                    <a href={c.href} target="_blank" rel="noopener noreferrer" className="text-paper hover:text-tva-amber">
                      {c.text}
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-4 text-paper/80">Contact details coming soon.</p>
            )}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-paper/15 pt-6 text-sm text-paper/65 sm:flex-row sm:items-start sm:justify-between">
          <p>
            {FOOTER.copyright} · {EVENT.organizerShort}, {EVENT.host}
          </p>
          <p className="max-w-md sm:text-right">{FOOTER.disclaimer}</p>
        </div>
      </div>
    </footer>
  )
}
