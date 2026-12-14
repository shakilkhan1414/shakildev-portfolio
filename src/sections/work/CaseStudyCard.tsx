import { motion } from 'motion/react'
import { DeviceFrame } from '../../components/ui/DeviceFrame'
import { Icon } from '../../components/ui/Icon'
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
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`grid items-center gap-10 lg:gap-14 ${flip ? "lg:grid-cols-[0.85fr_1.15fr]" : "lg:grid-cols-[1.15fr_0.85fr]"}`}
    >
      <div className={`relative ${flip ? 'lg:order-2' : ''}`}>
        <div className={`pointer-events-none absolute inset-x-0 -inset-y-6 -z-10 lg:-inset-6 rounded-[2.5rem] bg-gradient-to-br ${a.glow} to-transparent blur-3xl`} />
        <TiltCard className="rounded-2xl">
          <DeviceFrame image={study.image} url={host} />
        </TiltCard>
      </div>

      <div className={flip ? 'lg:order-1' : ''}>
        <p className={`font-mono text-xs uppercase tracking-[0.2em] ${a.text}`}>
          {String(index + 1).padStart(2, '0')} · {study.client}
        </p>
        <h3 className="mt-3 text-3xl font-bold text-text sm:text-4xl">{study.title}</h3>
        <p className="mt-1 text-sm text-muted">
          {study.role}
          {study.period ? ` · ${study.period}` : ''}
        </p>
        <p className="mt-5 text-lg leading-relaxed text-text/90">{study.summary}</p>

        <div className="mt-6 grid gap-5">
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-muted">The problem</h4>
            <p className="mt-1.5 leading-relaxed text-muted">{study.problem}</p>
          </div>
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-muted">What I built</h4>
            <ul className="mt-2 space-y-1.5">
              {study.built.map((b) => (
                <li key={b} className="flex gap-2.5 leading-relaxed text-muted">
                  <span className={`mt-2.5 size-1.5 shrink-0 rounded-full ${a.dot}`} />
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Impact">
          {study.impact.map((m) => (
            <li key={m} className={`glass rounded-xl px-3 py-2 text-sm font-medium text-text ring-1 ${a.ring}`}>
              {m}
            </li>
          ))}
        </ul>

        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Tech stack">
          {study.stack.map((t) => (
            <li key={t} className="rounded-md border border-line bg-white/[0.03] px-2.5 py-1 font-mono text-xs text-muted">
              {t}
            </li>
          ))}
        </ul>

        {study.links.length > 0 && (
          <div className="mt-7 flex flex-wrap gap-3">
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
