import { revealOnce } from '../lib/reveal'
import { motion } from 'motion/react'
import { Section } from '../components/layout/Section'
import { Icon } from '../components/ui/Icon'
import { profile, repos } from '../content'

export function OpenSource() {
  return (
    <Section
      id="open-source"
      kicker="Open source"
      title={<>Code you can <span className="text-gradient">read</span></>}
      intro="Full-stack projects on GitHub, each with a documented architecture and setup guide."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {repos.map((r, i) => (
          <motion.article
            key={r.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={revealOnce}
            transition={{ duration: 0.55, delay: (i % 3) * 0.08 }}
            className="group glass relative flex flex-col overflow-hidden rounded-2xl transition duration-300 hover:-translate-y-1 hover:border-cyan/40 hover:shadow-[0_20px_60px_-25px_rgba(34,211,238,0.45)]"
          >
            <div className="relative aspect-[4/1] overflow-hidden border-b border-line bg-bg">
              <img src={r.banner.src} width={r.banner.w} height={r.banner.h} alt={r.banner.alt} loading="lazy" className="size-full object-cover transition duration-500 group-hover:scale-105" />
            </div>
            <div className="flex flex-1 flex-col p-5">
              <h3 className="text-lg font-semibold text-text">{r.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{r.description}</p>
              <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tech stack">
                {r.stack.map((t) => (
                  <li key={t} className="rounded-md border border-line px-2 py-0.5 font-mono text-[11px] text-muted">
                    {t}
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex gap-2">
                <a href={r.repoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-line px-3.5 py-1.5 text-sm text-text transition hover:border-cyan/60 hover:text-cyan">
                  <Icon name="github" className="size-3.5" /> Code
                </a>
                {r.liveUrl && (
                  <a href={r.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-cyan/10 px-3.5 py-1.5 text-sm text-cyan ring-1 ring-cyan/30 transition hover:bg-cyan/20">
                    <Icon name="external" className="size-3.5" /> Live
                  </a>
                )}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
      <p className="mt-10 text-center">
        <a href={profile.socials.find((s) => s.icon === 'github')?.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-muted transition hover:text-cyan">
          <Icon name="github" /> More on github.com/shakilkhan1414 <Icon name="arrowUpRight" className="size-3.5" />
        </a>
      </p>
    </Section>
  )
}
