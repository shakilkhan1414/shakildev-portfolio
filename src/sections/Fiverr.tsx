import { revealOnce } from '../lib/reveal'
import { motion } from 'motion/react'
import { Section } from '../components/layout/Section'
import { Icon } from '../components/ui/Icon'
import { TechLogo } from '../components/ui/TechLogo'
import { profile } from '../content'

const FIVERR = '#1dbf73'
const fiverrUrl = profile.socials.find((s) => s.icon === 'fiverr')?.href ?? 'https://www.fiverr.com/shakil_khan_19'

// Mirrors the gigs on the Fiverr profile.
const services: { label: string; logo?: string }[] = [
  { label: 'Full-stack web apps & SaaS MVPs' },
  { label: 'Laravel web apps & REST APIs', logo: 'Laravel' },
  { label: 'React & Next.js websites', logo: 'React' },
  { label: 'Flutter apps for iOS & Android', logo: 'Flutter' },
  { label: 'WordPress fixes, redesigns & Figma to WordPress', logo: 'WordPress' },
]

const perks = ['Fixed-price packages', 'Secure payment through Fiverr', 'Clear delivery dates & revisions']

export function Fiverr() {
  return (
    <Section
      id="fiverr"
      kicker="Freelance"
      title={
        <>
          Hire me on <span className="bg-gradient-to-r from-[#1dbf73] to-[#86efac] bg-clip-text text-transparent">Fiverr</span>
        </>
      }
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={revealOnce}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative isolate overflow-hidden rounded-3xl border border-[#1dbf73]/25 bg-[linear-gradient(140deg,rgba(29,191,115,0.10),rgba(10,15,31,0.85)_45%,rgba(10,15,31,0.95))] p-6 sm:p-10"
      >
        <div className="pointer-events-none absolute -right-[226px] -top-[226px] -z-10 size-[580px] bg-[radial-gradient(closest-side,rgb(29_191_115/0.16),rgb(29_191_115/0.15)_31%,rgb(29_191_115/0.1)_55%,rgb(29_191_115/0.03)_86%,transparent)]" />
        <div className="pointer-events-none absolute inset-0 -z-10 opacity-50 [background-image:radial-gradient(rgba(29,191,115,0.18)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(120deg,transparent_35%,black)]" />

        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div>
            <div className="flex items-center gap-4">
              <span className="grid size-14 place-items-center rounded-2xl text-white shadow-[0_0_40px_-6px_rgba(29,191,115,0.8)]" style={{ background: FIVERR }}>
                <Icon name="fiverr" className="size-8" />
              </span>
              <div>
                <p className="font-display text-lg font-bold text-text">shakil_khan_19</p>
                <p className="mt-0.5 inline-flex items-center gap-1.5 rounded-full border border-[#1dbf73]/40 bg-[#1dbf73]/10 px-2.5 py-0.5 text-xs font-semibold text-[#86efac]">
                  <Icon name="stars" className="size-3" /> Level 1 Seller
                </p>
              </div>
            </div>

            <p className="mt-6 max-w-lg leading-relaxed text-muted">
              Prefer to work through a marketplace? Order a package on Fiverr. You get the same engineer and the same standards, with Fiverr handling payment and delivery.
            </p>

            <ul className="mt-5 flex flex-wrap gap-2">
              {perks.map((p) => (
                <li key={p} className="flex items-center gap-1.5 rounded-full border border-line bg-white/[0.03] px-3 py-1 text-xs text-text">
                  <span className="size-1.5 rounded-full" style={{ background: FIVERR }} />
                  {p}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={fiverrUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold text-[#04120b] shadow-[0_0_36px_-8px_rgba(29,191,115,0.9)] transition hover:brightness-110"
                style={{ background: FIVERR }}
              >
                Visit my Fiverr profile
                <Icon name="arrowUpRight" className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <a href="#contact" className="text-sm font-medium text-muted underline-offset-4 transition hover:text-text hover:underline">
                or message me directly
              </a>
            </div>
          </div>

          <ul className="grid gap-3" aria-label="Services on Fiverr">
            {services.map((s, i) => (
              <motion.li
                key={s.label}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={revealOnce}
                transition={{ duration: 0.45, delay: 0.1 + i * 0.07 }}
                className="glass flex items-center gap-3 rounded-2xl px-4 py-3.5 transition hover:border-[#1dbf73]/50"
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-white/[0.05] ring-1 ring-white/10">
                  {s.logo ? <TechLogo name={s.logo} className="size-[18px]" /> : <Icon name="code" className="size-[18px] text-[#86efac]" />}
                </span>
                <span className="text-sm font-medium text-text sm:text-[15px]">{s.label}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </motion.div>
    </Section>
  )
}
