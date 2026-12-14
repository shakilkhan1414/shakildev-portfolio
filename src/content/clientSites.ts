import { featured } from './index'
import snapshot from './clientSites.live.json'
import type { ClientSite } from './types'

const industry: Record<string, string[]> = { shc100: ['health'], 'green-guard-ai': ['energy'] }

/** The shipped applications, shown first in the gallery: live site when public, otherwise their case study on this page. */
export const appSites: ClientSite[] = featured.map((s) => {
  const live = s.links.find((l) => l.href.startsWith('http') && !l.href.includes('github.com'))
  return {
    id: `app-${s.slug}`,
    name: s.title,
    url: live?.href ?? `#case-${s.slug}`,
    image: { ...s.image, src: s.image.src.replace('-1280.', '-640.'), w: 640, h: 320 },
    tags: ['applications', ...(industry[s.slug] ?? [])],
    kind: 'app',
  }
})

export const clientSites: ClientSite[] = [...appSites, ...snapshot.sites]
export const clientSitesCheckedAt: string = snapshot.checkedAt
