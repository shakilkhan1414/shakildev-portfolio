import { revealOnce } from '../lib/reveal'
import { motion } from 'motion/react'
import { CountUp } from '../components/ui/CountUp'
import { stats } from '../content'

export function Stats() {
  // mt-2: a gap below the hero, whose moving parts must not touch the content after it (see touchRendering.test.ts).
  return (
    <section aria-label="Highlights" className="relative mx-auto mt-2 max-w-6xl px-5 sm:px-8">
      <div className="glass grid grid-cols-2 overflow-hidden rounded-3xl md:grid-cols-4">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={revealOnce}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="group relative border-line p-6 text-center sm:p-8 [&:not(:last-child)]:md:border-r [&:nth-child(-n+2)]:border-b md:[&:nth-child(-n+2)]:border-b-0 [&:nth-child(odd)]:border-r"
          >
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-cyan/0 to-cyan/0 opacity-0 transition group-hover:from-cyan/5 group-hover:opacity-100" />
            <p className="font-display text-4xl font-bold sm:text-5xl">
              <span className="text-gradient">
                <CountUp to={s.value} suffix={s.suffix} />
              </span>
            </p>
            <p className="mt-2 text-sm text-muted">{s.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
