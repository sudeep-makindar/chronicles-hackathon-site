import { Link } from 'react-router'
import { MASCOT_LINES } from '../content/mascot'
import { HudDialog } from '../components/tva/HudDialog'
import { MissMinutes } from '../components/mascot/MissMinutes'

/** "You have been pruned." */
export function NotFound() {
  return (
    <main className="tva-grid grid min-h-svh place-items-center px-4 py-16">
      <div className="w-full max-w-lg text-center">
        <HudDialog title="You have been pruned" code="ERR 404 · TIMELINE NOT FOUND">
          {MASCOT_LINES.pruned[0]}
        </HudDialog>
        <MissMinutes pose="shrug" expression="worried" className="mx-auto mt-6 w-48" />
        <Link
          to="/"
          className="t-display mt-8 inline-block rounded-md bg-tva-orange px-6 py-3 text-2xl font-bold text-crt-black hover:bg-tva-amber"
        >
          Return to the Sacred Timeline
        </Link>
      </div>
    </main>
  )
}
