import { useEffect } from 'react'
import { Footer } from './components/layout/Footer'
import { Navbar } from './components/layout/Navbar'
import { startSmoothScroll } from './lib/smoothScroll'
import { About } from './sections/About'
import { Hero } from './sections/hero/Hero'
import { ClientSites } from './sections/ClientSites'
import { Contact } from './sections/Contact'
import { Experience } from './sections/Experience'
import { TechStack } from './sections/TechStack'
import { OpenSource } from './sections/OpenSource'
import { Stats } from './sections/Stats'
import { FeaturedWork } from './sections/work/FeaturedWork'

export default function App() {
  useEffect(() => startSmoothScroll(), [])
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-cyan focus:px-4 focus:py-2 focus:text-bg">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <Stats />
        <About />
        <FeaturedWork />
        <OpenSource />
        <ClientSites />
        <Experience />
        <TechStack />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
