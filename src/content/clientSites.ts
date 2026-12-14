import snapshot from './clientSites.live.json'
import type { ClientSite } from './types'

export const clientSites: ClientSite[] = snapshot.sites
export const clientSitesCheckedAt: string = snapshot.checkedAt
