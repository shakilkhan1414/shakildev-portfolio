import { MotionConfig } from 'motion/react'
import { Suspense, useEffect, useRef, type ReactNode } from 'react'
import { Footer } from './components/layout/Footer'
import { BackToTop } from './components/ui/BackToTop'
import { ErrorBoundary } from './components/ui/ErrorBoundary'
import { Navbar } from './components/layout/Navbar'
import { motionPolicy } from './lib/motionPolicy'
import { startSmoothScroll } from './lib/smoothScroll'
import { About } from './sections/About'
import { ClientSites } from './sections/ClientSites'
import { Contact } from './sections/Contact'
import { Experience } from './sections/Experience'
import { Fiverr } from './sections/Fiverr'
import { Hero } from './sections/hero/Hero'
import { OpenSource } from './sections/OpenSource'
import { Stats } from './sections/Stats'
import { TechStack } from './sections/TechStack'
import { FeaturedWork } from './sections/work/FeaturedWork'

/**
 * Marks its island as hydrated. It sits inside the island's Suspense boundary, so its effect only runs once that
 * section has hydrated. Until then CSS keeps the section's prerendered reveal content visible (see theme.css), so a
 * slow phone never shows a section blank while its JavaScript is still catching up.
 */
function IslandReady() {
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    ref.current?.closest('[data-island]')?.setAttribute('data-ready', '')
  }, [])
  return <span ref={ref} hidden />
}

/** Each island hydrates as its own unit (React can yield between sections), and a crash in one section cannot blank the page. */
const Island = ({ children }: { children: ReactNode }) => (
  <div data-island="" style={{ display: 'contents' }}>
    <ErrorBoundary>
      <Suspense fallback={null}>
        {children}
        <IslandReady />
      </Suspense>
    </ErrorBoundary>
  </div>
)

export default function App() {
  useEffect(() => {
    return startSmoothScroll()
  }, [])
  return (
    <MotionConfig reducedMotion={motionPolicy()}>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-cyan focus:px-4 focus:py-2 focus:text-bg">
        Skip to content
      </a>
      <Island><Navbar /></Island>
      <main id="main">
        <Island><Hero /></Island>
        <Island><Stats /></Island>
        <Island><About /></Island>
        <Island><TechStack /></Island>
        <Island><FeaturedWork /></Island>
        <Island><OpenSource /></Island>
        <Island><ClientSites /></Island>
        <Island><Fiverr /></Island>
        <Island><Experience /></Island>
        <Island><Contact /></Island>
      </main>
      <Island><Footer /></Island>
      <Island><BackToTop /></Island>
    </MotionConfig>
  )
}
