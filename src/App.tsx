import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router'
import { MotionConfig } from 'motion/react'
import { TimeDoorProvider } from './components/tva/TimeDoor'
import { SmoothScroll } from './components/layout/SmoothScroll'
import { BootIntro } from './components/intro/BootIntro'
import { Cursor } from './components/layout/Cursor'
import { Home } from './pages/Home'
// Off the main bundle: only the home page loads up front.
const DesignKit = lazy(() => import('./pages/DesignKit').then((m) => ({ default: m.DesignKit })))
const NotFound = lazy(() => import('./pages/NotFound').then((m) => ({ default: m.NotFound })))

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <TimeDoorProvider>
        <SmoothScroll>
          <BootIntro>
            <div aria-hidden="true" className="grain" />
            <Suspense fallback={null}>
            <Routes>
              <Route path="/" element={<Home />} />
              {/* Unlisted design-system review page */}
              <Route path="/kit" element={<DesignKit />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
            </Suspense>
            <Cursor />
          </BootIntro>
        </SmoothScroll>
      </TimeDoorProvider>
    </MotionConfig>
  )
}
