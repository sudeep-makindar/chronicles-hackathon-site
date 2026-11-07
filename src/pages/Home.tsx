import { Nav } from '../components/layout/Nav'
import { Footer } from '../components/layout/Footer'
import { Ticker } from '../components/tva/Ticker'
import { MascotGuide } from '../components/mascot/MascotGuide'
import { Hero } from '../sections/Hero'
import { DoorPass } from '../sections/DoorPass'
import { About } from '../sections/About'
import { Multiverse } from '../sections/Multiverse'
import { Join } from '../sections/Join'
import { Schedule } from '../sections/Schedule'
import { CaseFiles } from '../sections/CaseFiles'
import { Prizes } from '../sections/Prizes'
import { Jury } from '../sections/Jury'
import { Sponsors } from '../sections/Sponsors'
import { Faq } from '../sections/Faq'

export function Home() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:rounded focus:bg-tva-orange focus:px-4 focus:py-2 focus:text-crt-black">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <DoorPass />
        <About />
        <Multiverse />
        <div className="overflow-hidden">
          <Ticker />
        </div>
        <Join />
        <Schedule />
        <CaseFiles />
        <Prizes />
        <Jury />
        <Sponsors />
        <Faq />
      </main>
      <Footer />
      <MascotGuide />
    </>
  )
}
