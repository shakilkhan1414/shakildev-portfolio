import type { ReactNode } from 'react'
import { SectionHeading } from './SectionHeading'

type Props = { id: string; kicker?: string; title?: ReactNode; intro?: ReactNode; children: ReactNode; className?: string }

export function Section({ id, kicker, title, intro, children, className = '' }: Props) {
  return (
    <section id={id} aria-labelledby={title ? `${id}-title` : undefined} className={`relative mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20 ${className}`}>
      {title && <SectionHeading id={`${id}-title`} kicker={kicker} title={title} intro={intro} />}
      {children}
    </section>
  )
}
