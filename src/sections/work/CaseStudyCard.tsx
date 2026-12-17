import { revealOnce } from '../../lib/reveal'
import { motion } from 'motion/react'
import { DeviceFrame } from '../../components/ui/DeviceFrame'
import { Icon } from '../../components/ui/Icon'
import { TechLogo } from '../../components/ui/TechLogo'
import { TiltCard } from '../../components/ui/TiltCard'
import type { CaseStudy } from '../../content'

const accents = {
  cyan: { text: 'text-cyan', glow: 'from-cyan/35', ring: 'ring-cyan/30', dot: 'bg-cyan' },
  violet: { text: 'text-violet', glow: 'from-violet/35', ring: 'ring-violet/30', dot: 'bg-violet' },
  pink: { text: 'text-pink', glow: 'from-pink/35', ring: 'ring-pink/30', dot: 'bg-pink' },
  green: { text: 'text-green', glow: 'from-green/30', ring: 'ring-green/30', dot: 'bg-green' },
}

export function CaseStudyCard({ study, index }: { study: CaseStudy; index: number }) {
  const a = accents[study.accent]
  const flip = index % 2 === 1
  const host = study.links.find((l) => l.href.startsWith('http') && !l.href.includes('github.com'))?.href.replace(/^https?:\/\//, '')

  return (
    <motion.article
      id={`case-${study.slug}`}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={revealOnce}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`grid scroll-mt-24 items-center gap-10 lg:gap-12 ${flip ? 'lg:grid-cols-[0.8fr_1.2fr]' : 'lg:grid-cols-[1.2fr_0.8fr]'}`}
    >
      {/* visual: screenshot with the impact metrics floating over its lower edge */}
      <div className={`relative ${flip ? 'lg:order-2' : ''}`}>
        <div className={`pointer-events-none absolute inset-x-0 -inset-y-6 -z-10 rounded-[2.5rem] bg-gradient-to-br lg:-inset-6 ${a.glow} to-transparent blur-3xl`} />
        <TiltCard className="rounded-2xl">
          <DeviceFrame image={study.image} url={host} />
        </TiltCard>
        <ul aria-label="Impact" className="relative z-10 -mt-8 flex flex-wrap items-start gap-3 px-4 sm:-mt-10 sm:px-6">
          {study.impact.map((m) => (
            <li key={m} className={`glass flex max-w-[17rem] items-start gap-2.5 rounded-xl px-4 py-3 text-sm font-medium leading-snug text-text shadow-[0_18px_40px_-18px_rgba(0,0,0,0.9)] ring-1 ${a.ring}`}>
              <span className={`mt-1.5 size-1.5 shrink-0 rounded-full ${a.dot}`} />
              {m}
            </li>
          ))}
        </ul>
      </div>

      <div className={flip ? 'lg:order-1' : ''}>
        <p className={`font-mono text-xs uppercase tracking-[0.2em] ${a.text}`}>
          {String(index + 1).padStart(2, '0')} · {study.client}
        </p>
        <h3 className="mt-2.5 text-2xl font-bold text-text sm:text-3xl">{study.title}</h3>
        <p className="mt-1 text-sm text-muted">
          {study.role}
          {study.period ? ` · ${study.period}` : ''}
        </p>
        <p className="mt-4 leading-relaxed text-text/90">{study.summary}</p>

        <ul className="mt-4 space-y-2" aria-label="What I built">
          {study.built.map((b) => (
            <li key={b} className="flex gap-2.5 text-[15px] leading-relaxed text-muted">
              <span className={`mt-2.5 size-1.5 shrink-0 rounded-full ${a.dot}`} />
              {b}
            </li>
          ))}
        </ul>

        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Tech stack">
          {study.stack.map((t) => (
            <li key={t} className="flex items-center gap-1.5 rounded-md border border-line bg-white/[0.03] px-2 py-1 font-mono text-xs text-muted">
              <TechLogo name={t} className="size-3.5" />
              {t}
            </li>
          ))}
        </ul>

        {study.links.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-3">
            {study.links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm font-semibold text-text transition hover:border-cyan/60 hover:text-cyan"
              >
                <Icon name={l.href.includes('github.com') ? 'github' : 'external'} className="size-3.5" />
                {l.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </motion.article>
  )
}
