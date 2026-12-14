import { AnimatePresence, motion } from 'motion/react'
import { useMemo, useState } from 'react'
import { Section } from '../components/layout/Section'
import { Icon } from '../components/ui/Icon'
import type { ClientSite } from '../content'
import { clientSites } from '../content/clientSites'

const PAGE = 9

export function ClientSites({ sites = clientSites }: { sites?: ClientSite[] }) {
  const [tag, setTag] = useState('All')
  const [expanded, setExpanded] = useState(false)
  const tags = useMemo(() => ['All', ...Array.from(new Set(sites.flatMap((s) => s.tags))).sort()], [sites])
  const filtered = tag === 'All' ? sites : sites.filter((s) => s.tags.includes(tag))
  const shown = expanded ? filtered : filtered.slice(0, PAGE)

  if (!sites.length) return null

  return (
    <Section
      id="clients"
      kicker="Portfolio"
      title={<>Apps &amp; 100+ websites for <span className="text-gradient">clients worldwide</span></>}
      intro="The applications above, plus a selection of the WordPress and custom websites I built for businesses in Europe and the US."
    >
      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter by industry">
        {tags.map((t) => (
          <button
            key={t}
            type="button"
            aria-pressed={tag === t}
            onClick={() => {
              setTag(t)
              setExpanded(false)
            }}
            className={`rounded-full px-4 py-1.5 text-sm capitalize transition ${
              tag === t ? 'bg-gradient-to-r from-cyan to-violet font-semibold text-bg' : 'border border-line text-muted hover:border-cyan/50 hover:text-text'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <motion.ul layout aria-label="Client websites" className="grid grid-cols-[minmax(0,1fr)] gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence initial={false} mode="popLayout">
          {shown.map((s) => {
            const external = s.url.startsWith('http')
            return (
            <motion.li
              key={s.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
            >
              <a
                href={s.url}
                target={external ? '_blank' : undefined}
                rel={external ? 'noopener noreferrer' : undefined}
                className="group block overflow-hidden rounded-2xl border border-line bg-surface transition hover:-translate-y-1 hover:border-cyan/40"
              >
                <div className="relative aspect-[2/1] overflow-hidden">
                  <img src={s.image.src} width={s.image.w} height={s.image.h} alt={s.image.alt} loading="lazy" decoding="async" className="size-full object-cover object-top transition duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-bg/80 via-transparent to-transparent opacity-60 transition group-hover:opacity-30" />
                  {s.kind === 'app' && (
                    <span className="absolute left-3 top-3 rounded-full bg-gradient-to-r from-cyan to-violet px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-bg">App</span>
                  )}
                </div>
                <div className="flex items-center justify-between gap-3 px-4 py-3">
                  <span className="min-w-0 truncate font-medium text-text">{s.name}</span>
                  <span className="flex shrink-0 items-center gap-1 whitespace-nowrap text-xs text-muted transition group-hover:text-cyan">
                    {external ? new URL(s.url).hostname.replace(/^www\./, '') : 'Case study'}
                    <Icon name="arrowUpRight" className="size-3" />
                  </span>
                </div>
              </a>
            </motion.li>
            )
          })}
        </AnimatePresence>
      </motion.ul>

      {!expanded && filtered.length > PAGE && (
        <div className="mt-10 text-center">
          <button type="button" onClick={() => setExpanded(true)} className="glass rounded-full px-6 py-2.5 text-sm font-semibold text-text transition hover:border-cyan/50">
            Show all {filtered.length}
          </button>
        </div>
      )}
    </Section>
  )
}
