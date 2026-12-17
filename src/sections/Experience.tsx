import { revealOnce } from '../lib/reveal'
import { motion, useScroll, useSpring } from 'motion/react'
import { useRef } from 'react'
import { Section } from '../components/layout/Section'
import { certifications, education, experience } from '../content'

export function Experience() {
  const line = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: line, offset: ['start 75%', 'end 60%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 80, damping: 20 })

  return (
    <Section id="experience" kicker="Experience" title={<>Where I&apos;ve <span className="text-gradient">shipped</span></>}>
      <ol ref={line} className="relative ml-3 space-y-12 border-l border-line pl-8 sm:ml-4 sm:pl-12">
        <motion.span
          aria-hidden="true"
          style={{ scaleY: progress }}
          className="absolute -left-px top-0 h-full w-0.5 origin-top bg-gradient-to-b from-cyan via-violet to-pink shadow-[0_0_12px_rgba(34,211,238,0.6)]"
        />
        {experience.map((j, i) => (
          <motion.li
            key={j.company}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={revealOnce}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="relative"
          >
            <span className="absolute -left-[41px] top-2 grid size-4 place-items-center rounded-full bg-bg ring-2 ring-cyan sm:-left-[57px]">
              <span className={`size-1.5 rounded-full ${i === 0 ? 'bg-green fine:motion-safe:animate-pulse' : 'bg-cyan'}`} />
            </span>
            <div className="glass rounded-2xl p-6 sm:p-7">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-xl font-semibold text-text">
                  {j.title} <span className="text-gradient">· {j.company}</span>
                </h3>
                <p className="font-mono text-xs text-muted">{j.period}</p>
              </div>
              <p className="mt-1 text-sm text-muted">{j.location}</p>
              <ul className="mt-4 space-y-2">
                {j.bullets.map((b) => (
                  <li key={b} className="flex gap-3 leading-relaxed text-muted">
                    <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-violet" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </motion.li>
        ))}
      </ol>

      <div className="mt-12 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <h3 className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-cyan">Education</h3>
          {education.map((e) => (
            <div key={e.degree} className="glass rounded-2xl p-6">
              <p className="text-lg font-semibold text-text">{e.degree}</p>
              <p className="mt-1 text-muted">{e.school}</p>
              <p className="mt-3 flex flex-wrap gap-2 text-sm">
                <span className="rounded-md border border-line px-2 py-0.5 font-mono text-muted">{e.period}</span>
                {e.detail && <span className="rounded-md bg-cyan/10 px-2 py-0.5 font-mono text-cyan ring-1 ring-cyan/30">{e.detail}</span>}
              </p>
            </div>
          ))}
        </div>
        <div>
          <h3 className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-cyan">Certifications</h3>
          <ul className="grid gap-3 sm:grid-cols-2">
            {certifications.map((c) => (
              <li key={c.title} className="glass rounded-2xl p-4">
                <p className="text-sm font-medium leading-snug text-text">{c.title}</p>
                <p className="mt-2 font-mono text-xs text-muted">
                  {c.issuer} · {c.year}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}
