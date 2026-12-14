import { motion } from 'motion/react'
import { Section } from '../components/layout/Section'
import { TechLogo } from '../components/ui/TechLogo'
import { skills } from '../content'
import { useCanRender3D } from '../hooks/useCanRender3D'
import { TechSphere } from './TechSphere'

const sphereItems = skills.flatMap((g) => g.items)

export function TechStack() {
  const sphere = useCanRender3D()
  return (
    <Section id="stack" kicker="Tech stack" title={<>Tools I build <span className="text-gradient">with</span></>} intro={sphere ? <span className="hidden lg:inline">Drag the sphere to spin it.</span> : undefined}>
      <div className={`grid items-center gap-12 ${sphere ? 'lg:grid-cols-[1fr_1fr]' : ''}`}>
        {sphere && (
          <div className="hidden lg:block">
            <TechSphere items={sphereItems} />
          </div>
        )}
        <div className={`grid gap-4 sm:grid-cols-2 ${sphere ? '' : 'lg:grid-cols-3'}`}>
          {skills.map((g, i) => (
            <motion.div
              key={g.group}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.05 }}
              className="glass rounded-2xl p-5"
            >
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-cyan">{g.group}</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {g.items.map((item) => (
                  <li key={item} className="flex items-center gap-1.5 rounded-lg border border-line bg-white/[0.02] px-2 py-1 text-sm text-text">
                    <TechLogo name={item} className="size-4" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  )
}
