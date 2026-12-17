import { revealOnce } from '../lib/reveal'
import { motion } from 'motion/react'
import { Section } from '../components/layout/Section'
import { Icon } from '../components/ui/Icon'
import { profile } from '../content'

const facts = [
  { k: 'Based in', v: profile.location, icon: 'geo' as const },
  { k: 'Focus', v: 'Full-stack web & mobile', icon: 'code' as const },
  { k: 'Status', v: profile.availability, icon: 'stars' as const },
]

export function About() {
  return (
    <Section id="about" kicker="About me" title={<>Engineer who ships <span className="text-gradient">end to end</span></>}>
      <div className="grid items-start gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={revealOnce}
          transition={{ duration: 0.7 }}
          className="relative mx-auto w-full max-w-sm"
        >
          <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-cyan/40 via-violet/30 to-pink/30 opacity-60 blur-2xl" />
          <div className="relative overflow-hidden rounded-[1.75rem] p-[1.5px] [background:linear-gradient(140deg,#22d3ee,#a78bfa_50%,#f472b6)]">
            <img
              src="/img/portrait/portrait-square-400.webp"
              width={400}
              height={400}
              loading="lazy"
              alt="MD Shakil Khan, full-stack software engineer"
              className="block w-full rounded-[1.65rem]"
            />
          </div>
          <div className="glass absolute -bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 font-mono text-xs text-text">
            <span className="text-cyan">{'</>'}</span> 5+ years · 100+ projects
          </div>
        </motion.div>

        <div>
          <div className="space-y-5 text-base leading-relaxed text-muted sm:text-lg">
            {profile.summary.map((p, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={revealOnce}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className={i === 0 ? 'text-text' : undefined}
              >
                {p}
              </motion.p>
            ))}
          </div>

          <dl className="mt-8 grid gap-3 sm:grid-cols-3">
            {facts.map((f) => (
              <div key={f.k} className="glass rounded-2xl p-4">
                <dt className="flex items-center gap-2 text-xs uppercase tracking-wider text-muted">
                  <Icon name={f.icon} className="size-3.5 text-cyan" /> {f.k}
                </dt>
                <dd className="mt-1 text-sm font-medium text-text">{f.v}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex flex-wrap justify-center gap-3 sm:justify-start">
            <a href={profile.cvUrl} download className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan to-violet px-6 py-3 font-semibold text-bg transition hover:brightness-110">
              <Icon name="download" /> Download CV
            </a>
            <a href="#contact" className="glass inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold text-text transition hover:border-cyan/50">
              Let&apos;s talk <Icon name="arrowUpRight" />
            </a>
          </div>
        </div>
      </div>
    </Section>
  )
}
