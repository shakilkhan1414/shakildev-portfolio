import { revealOnce } from '../../lib/reveal'
import { motion } from 'motion/react'
import type { ReactNode } from 'react'

type Props = { id: string; kicker?: string; title: ReactNode; intro?: ReactNode }

export function SectionHeading({ id, kicker, title, intro }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={revealOnce}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="mb-8 md:mb-10"
    >
      {kicker && (
        <p className="mb-3 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-cyan">
          <span className="h-px w-8 bg-gradient-to-r from-cyan to-transparent" />
          {kicker}
        </p>
      )}
      <h2 id={id} className="text-balance text-3xl font-bold leading-tight text-text sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {intro && <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{intro}</p>}
    </motion.div>
  )
}
