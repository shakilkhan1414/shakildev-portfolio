// Checks which old client websites are still online and writes the snapshot the gallery reads.
// Usage: node scripts/check-sites.mjs
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36'

async function probe(url, fetcher, timeoutMs) {
  for (const method of ['HEAD', 'GET']) {
    try {
      const r = await fetcher(url, { method, redirect: 'follow', headers: { 'user-agent': UA }, signal: AbortSignal.timeout(timeoutMs) })
      if (r.ok) return 'live'
      if (method === 'HEAD') continue
      return 'dead'
    } catch {
      if (method === 'HEAD') continue
      return 'network'
    }
  }
  return 'dead'
}

async function classify(sites, fetcher, timeoutMs) {
  return Promise.all(sites.map(async (s) => ({ site: s, result: await probe(s.url, fetcher, timeoutMs) })))
}

export async function filterLive(sites, fetcher = fetch, timeoutMs = 8000) {
  return (await classify(sites, fetcher, timeoutMs)).filter((x) => x.result === 'live').map((x) => x.site)
}

export function loadSourceSites() {
  const src = JSON.parse(readFileSync(join(root, 'scripts/client-sites.source.json'), 'utf8'))
  return src.map(({ file: _file, ...s }) => ({
    ...s,
    image: { src: `/img/clients/${s.id}-640.webp`, w: 640, h: 320, alt: `${s.name} website home page` },
  }))
}

export async function main({ fetcher = fetch, outFile = join(root, 'src/content/clientSites.live.json'), sites = loadSourceSites(), timeoutMs = 8000 } = {}) {
  const results = await classify(sites, fetcher, timeoutMs)
  if (results.every((x) => x.result === 'network')) {
    console.warn('check-sites: every request failed (offline?) - keeping the previous snapshot')
    return 0
  }
  for (const x of results) console.log(`${x.result.padEnd(7)} ${x.site.url}`)
  const live = results.filter((x) => x.result === 'live').map((x) => x.site)
  writeFileSync(outFile, JSON.stringify({ checkedAt: new Date().toISOString(), sites: live }, null, 2) + '\n')
  console.log(`check-sites: ${live.length}/${sites.length} live -> ${outFile}`)
  return 0
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = await main()
}
