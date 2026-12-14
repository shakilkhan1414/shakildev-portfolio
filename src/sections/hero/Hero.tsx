import { motion } from 'motion/react'
import { lazy, Suspense } from 'react'
import { Icon } from '../../components/ui/Icon'
import { profile } from '../../content'
import { useCanRender3D } from '../../hooks/useCanRender3D'
import { PortraitFrame } from './PortraitFrame'
import { RotatingRole } from './RotatingRole'

const HeroScene = lazy(() => import('./HeroScene'))

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
})

export function Hero() {
  const can3D = useCanRender3D()

  return (
    <section id="top" aria-label="Introduction" className="relative isolate flex min-h-[100svh] items-center overflow-hidden pt-24 pb-16">
      {/* static backdrop: always present, so the hero is complete without WebGL */}
      <div className="grid-bg pointer-events-none absolute inset-0 -z-20 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      <div className="pointer-events-none absolute -left-40 top-10 -z-20 size-[520px] rounded-full bg-violet/20 blur-[120px]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 -z-20 size-[480px] rounded-full bg-cyan/15 blur-[120px]" />

      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="order-2 text-center lg:order-1 lg:text-left">
          <motion.p {...rise(0)} className="glass mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm text-text">
            <span className="relative flex size-2.5">
              <span className="absolute inline-flex size-full rounded-full bg-green opacity-75 motion-safe:animate-ping" />
              <span className="relative inline-flex size-2.5 rounded-full bg-green" />
            </span>
            {profile.availability}
          </motion.p>

          <motion.p {...rise(0.08)} className="mb-3 font-mono text-sm text-cyan">
            <span className="text-muted">&gt;</span> hello world, I&apos;m
          </motion.p>
          <motion.h1 {...rise(0.14)} className="text-5xl font-bold leading-[1.02] text-text sm:text-6xl lg:text-7xl">
            MD Shakil <span className="text-gradient">Khan</span>
          </motion.h1>
          <motion.p {...rise(0.22)} className="mt-5 text-xl font-medium text-text sm:text-2xl">
            <RotatingRole roles={profile.roles} />
          </motion.p>
          <motion.p {...rise(0.3)} className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg lg:mx-0">
            {profile.tagline}
          </motion.p>

          <motion.div {...rise(0.38)} className="mt-9 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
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
            <a href="#contact" className="inline-flex items-center gap-2 rounded-full px-5 py-3 font-semibold text-muted transition hover:text-text">
              Contact
            </a>
          </motion.div>

          <motion.ul {...rise(0.46)} className="mt-9 flex items-center justify-center gap-2 lg:justify-start">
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
          </motion.ul>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative order-1 lg:order-2"
        >
          <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 aspect-square w-[150%] max-w-[760px] -translate-x-1/2 -translate-y-1/2">
            {can3D && (
              <Suspense fallback={null}>
                <HeroScene />
              </Suspense>
            )}
          </div>
          <PortraitFrame />
        </motion.div>
      </div>

      <a href="#about" aria-label="Scroll to About" className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 md:block">
        <span className="flex h-10 w-6 justify-center rounded-full border border-line pt-2">
          <span className="h-2 w-1 rounded-full bg-cyan motion-safe:animate-bounce" />
        </span>
      </a>
    </section>
  )
}
