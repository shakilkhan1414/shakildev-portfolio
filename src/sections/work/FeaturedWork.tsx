import { Section } from '../../components/layout/Section'
import { featured } from '../../content'
import { CaseStudyCard } from './CaseStudyCard'

export function FeaturedWork() {
  return (
    <Section
      id="work"
      kicker="Featured work"
      title={<>Applications I&apos;ve <span className="text-gradient">shipped</span></>}
      intro="A few of the platforms I've designed, built and shipped, from a 300K-user pharma e-commerce platform to industrial IoT."
    >
      <div className="grid gap-14 md:gap-16">
        {featured.map((s, i) => (
          <CaseStudyCard key={s.slug} study={s} index={i} />
        ))}
      </div>
    </Section>
  )
}
