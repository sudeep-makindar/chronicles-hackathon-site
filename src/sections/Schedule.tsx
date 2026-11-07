import { PENDING_LABEL, SCHEDULE } from '../content/schedule'
import { NAV } from '../content/site'
import { SectionHeader } from '../components/layout/SectionHeader'
import { Reveal } from '../components/layout/Reveal'
import { CrtScreen } from '../components/tva/CrtScreen'
import { BranchLines } from '../components/tva/BranchLines'

const Pending = ({ children }: { children: string }) => <span className="text-orange-dim">{children}</span>

export function Schedule() {
  return (
    <section id="schedule" aria-labelledby="schedule-title" className="relative scroll-mt-16 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <SectionHeader
          id="schedule-title"
          index="03"
          label="Schedule"
          title="Temporal schedule"
          intro={`Two dates are fixed. Everything else is ${PENDING_LABEL.toLowerCase()} and will appear here once announced.`}
        />

        <Reveal className="mt-12">
          <CrtScreen
            title={
              <span>
                CHR <span className="text-orange-dim">// TIMELINE MONITOR</span>
              </span>
            }
            menu={
              <>
                <span className="text-tva-orange">CHR</span>
                {NAV.map((n) => (
                  <a key={n.href} href={n.href} className="hover:text-tva-orange">
                    {n.label.toUpperCase()}
                  </a>
                ))}
              </>
            }
          >
            <BranchLines className="h-20 w-full sm:h-32" />
            <div className="mt-4 h-1.5 bg-tva-rust/80" />

            {/* desktop: the terminal table from reference 05 */}
            <table className="t-crt mt-5 hidden w-full text-left text-xl text-tva-orange md:table">
              <caption className="sr-only">Chronicles schedule</caption>
              <thead>
                <tr className="text-tva-amber">
                  <th scope="col" className="pb-2 font-normal">EVENT#</th>
                  <th scope="col" className="pb-2 font-normal">EVENT</th>
                  <th scope="col" className="pb-2 font-normal">DATE</th>
                  <th scope="col" className="pb-2 font-normal">TIME</th>
                  <th scope="col" className="pb-2 font-normal">LOCATION</th>
                </tr>
              </thead>
              <tbody>
                {SCHEDULE.map((s) => (
                  <tr key={s.id} className="border-t border-tva-rust/40 align-top">
                    <td className="py-3 pr-4 text-orange-dim">{s.code}</td>
                    <td className="py-3 pr-4">
                      <span className="text-paper">{s.event}</span>
                      <span className="block text-lg text-orange-dim">{s.themed}</span>
                    </td>
                    <td className="py-3 pr-4">{s.date ?? <Pending>PENDING</Pending>}</td>
                    <td className="py-3 pr-4">{s.time ?? <Pending>--:--</Pending>}</td>
                    <td className="py-3">
                      {s.location ?? <Pending>PENDING</Pending>}
                      {s.detail && <span className="block text-lg text-orange-dim">{s.detail}</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* phones: one readout per event */}
            <ol className="t-crt mt-4 space-y-4 md:hidden">
              {SCHEDULE.map((s) => (
                <li key={s.id} className="border-t border-tva-rust/50 pt-4">
                  <p className="text-base text-orange-dim">{s.code}</p>
                  <p className="text-2xl text-paper">{s.event}</p>
                  <p className="text-lg text-orange-dim">{s.themed}</p>
                  <dl className="mt-2 grid grid-cols-[5.5rem_1fr] gap-x-2 text-xl text-tva-orange">
                    <dt className="text-tva-amber">DATE</dt>
                    <dd>{s.date ?? <Pending>{PENDING_LABEL.toUpperCase()}</Pending>}</dd>
                    {s.time && (
                      <>
                        <dt className="text-tva-amber">TIME</dt>
                        <dd>{s.time}</dd>
                      </>
                    )}
                    <dt className="text-tva-amber">WHERE</dt>
                    <dd>{s.location ?? <Pending>PENDING</Pending>}</dd>
                    {s.detail && (
                      <>
                        <dt className="text-tva-amber">NOTE</dt>
                        <dd>{s.detail}</dd>
                      </>
                    )}
                  </dl>
                </li>
              ))}
            </ol>
          </CrtScreen>
        </Reveal>
      </div>
    </section>
  )
}
