import { lazy, Suspense, useRef, type CSSProperties } from 'react'
import { ErrorBoundary } from '../../components/ui/ErrorBoundary'
import { Icon } from '../../components/ui/Icon'
import { profile } from '../../content'
import { useDeferred3D } from '../../hooks/useCanRender3D'
import { useFinePointer } from '../../hooks/useFinePointer'
import { useOnScreen } from '../../hooks/useOnScreen'
import { PortraitFrame } from './PortraitFrame'
import { RotatingRole } from './RotatingRole'

const HeroScene = lazy(() => import('./HeroScene'))

const delay = (s: number) => ({ '--d': `${s}s` }) as CSSProperties

export function Hero() {
  // The WebGL orb is desktop-only: on phones it is a large see-through canvas redrawn every frame, which
  // makes iOS fall behind painting the page. The static glow below already completes the look there.
  const fine = useFinePointer()
  const can3D = useDeferred3D(fine) && fine
  // Endless hero animations (name sweep, ring spin, floating chips, role rotation) stop while the hero is out of view.
  const hero = useRef<HTMLElement>(null)
  const inView = useOnScreen(hero)

  return (
    <section ref={hero} id="top" tabIndex={-1} data-paused={inView ? undefined : ''} aria-label="Introduction" className="relative isolate outline-none flex min-h-[100svh] items-center overflow-hidden pt-24 pb-10 short:min-h-0 short:pt-20 short:pb-8">
      {/* static backdrop: always present, so the hero is complete without WebGL. Glows are gradients, not blur filters (cheap to paint). */}
      <div className="grid-bg pointer-events-none absolute inset-0 -z-20 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      <div className="pointer-events-none absolute -left-[340px] -top-[140px] -z-20 size-[880px] bg-[radial-gradient(closest-side,rgb(167_139_250/0.18),rgb(167_139_250/0.17)_30%,rgb(167_139_250/0.1)_59%,rgb(167_139_250/0.03)_86%,transparent)]" />
      <div className="pointer-events-none absolute -right-[308px] -bottom-[180px] -z-20 size-[840px] bg-[radial-gradient(closest-side,rgb(34_211_238/0.13),rgb(34_211_238/0.12)_29%,rgb(34_211_238/0.075)_57%,rgb(34_211_238/0.024)_86%,transparent)]" />

      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] short:grid-cols-[1.35fr_0.65fr] short:gap-6">
        <div className="order-2 text-center lg:order-1 lg:text-left short:order-1 short:text-left">
          <p style={delay(0)} className="rise glass mb-6 short:mb-3 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm text-text">
            <span className="relative flex size-2.5">
              <span className="absolute inline-flex size-full rounded-full bg-green opacity-75 fine:motion-safe:animate-ping" />
              <span className="relative inline-flex size-2.5 rounded-full bg-green" />
            </span>
            {profile.availability}
          </p>

          <p style={delay(0.08)} className="rise mb-3 font-mono text-sm text-cyan">
            <span className="text-muted">&gt;</span> Hello world, I&apos;m
          </p>
          <h1 style={delay(0.14)} className="rise text-5xl font-bold leading-[1.08] text-text sm:text-6xl lg:text-7xl short:text-4xl">
            <span className="text-gradient-animated">MD Shakil Khan</span>
          </h1>
          <p style={delay(0.22)} className="rise mt-5 text-xl font-medium text-text sm:text-2xl short:mt-2 short:text-lg">
            <RotatingRole roles={profile.roles} paused={!inView} />
          </p>
          <p style={delay(0.3)} className="rise mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg lg:mx-0 short:mx-0 short:mt-2 short:text-sm">
            {profile.tagline}
          </p>

          <div style={delay(0.38)} className="rise mt-9 flex flex-wrap items-center justify-center gap-3 lg:justify-start short:mt-4 short:justify-start">
            <a
              href="#work"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan to-violet px-6 py-3 font-semibold text-bg shadow-[0_0_32px_-8px_rgba(34,211,238,0.8)] transition hover:brightness-110"
            >
              View my work
              <Icon name="arrowUpRight" className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <a href={profile.cvUrl} download className="glass inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold text-text transition hover:border-cyan/50">
              <Icon name="download" /> Download CV
            </a>
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full border border-violet/40 bg-violet/[0.06] px-6 py-3 font-semibold text-text transition hover:border-violet hover:bg-violet/15 hover:shadow-[0_0_28px_-8px_rgba(167,139,250,0.9)]"
            >
              <Icon name="send" className="size-4 text-violet transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              Contact me
            </a>
          </div>

          <ul style={delay(0.46)} className="rise mt-9 flex items-center justify-center gap-2 lg:justify-start short:mt-4 short:justify-start">
            {profile.socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target={s.icon === 'mail' ? undefined : '_blank'}
                  rel={s.icon === 'mail' ? undefined : 'noopener noreferrer'}
                  className="grid size-11 place-items-center rounded-xl text-muted ring-1 ring-line transition hover:-translate-y-0.5 hover:text-cyan hover:ring-cyan/50"
                >
                  <Icon name={s.icon} label={s.label} className="size-[18px]" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="pop relative order-1 lg:order-2 short:order-2">
          <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 aspect-square w-[150%] max-w-[760px] -translate-x-1/2 -translate-y-1/2">
            {can3D && (
              <ErrorBoundary>
                <Suspense fallback={null}>
                  <HeroScene />
                </Suspense>
              </ErrorBoundary>
            )}
          </div>
          <PortraitFrame paused={!inView} />
        </div>
      </div>

      <a href="#about" aria-label="Scroll to About" className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 md:block">
        <span className="flex h-10 w-6 justify-center rounded-full border border-line pt-2">
          <span className="h-2 w-1 rounded-full bg-cyan fine:motion-safe:animate-bounce" />
        </span>
      </a>
    </section>
  )
}
