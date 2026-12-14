import { Suspense, useEffect, type ReactNode } from 'react'
import { Footer } from './components/layout/Footer'
import { ErrorBoundary } from './components/ui/ErrorBoundary'
import { Navbar } from './components/layout/Navbar'
import { startSmoothScroll } from './lib/smoothScroll'
import { About } from './sections/About'
import { ClientSites } from './sections/ClientSites'
import { Contact } from './sections/Contact'
import { Experience } from './sections/Experience'
import { Hero } from './sections/hero/Hero'
import { OpenSource } from './sections/OpenSource'
import { Stats } from './sections/Stats'
import { TechStack } from './sections/TechStack'
import { FeaturedWork } from './sections/work/FeaturedWork'

/** Each island hydrates as its own unit (React can yield between sections), and a crash in one section cannot blank the page. */
const Island = ({ children }: { children: ReactNode }) => (
  <ErrorBoundary>
    <Suspense fallback={null}>{children}</Suspense>
  </ErrorBoundary>
)

export default function App() {
  useEffect(() => {
    document.documentElement.classList.add('hydrated')
    return startSmoothScroll()
  }, [])
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-cyan focus:px-4 focus:py-2 focus:text-bg">
        Skip to content
      </a>
      <Island><Navbar /></Island>
      <main id="main">
        <Island><Hero /></Island>
        <Island><Stats /></Island>
        <Island><About /></Island>
        <Island><FeaturedWork /></Island>
        <Island><OpenSource /></Island>
        <Island><ClientSites /></Island>
        <Island><Experience /></Island>
        <Island><TechStack /></Island>
        <Island><Contact /></Island>
      </main>
      <Island><Footer /></Island>
    </>
  )
}
