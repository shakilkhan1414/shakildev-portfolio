import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { filterLive, main } from './check-sites.mjs'

const site = (id) => ({ id, name: id, url: `https://${id}.test`, image: { src: '', w: 1, h: 1, alt: '' }, tags: [] })
const res = (status) => ({ ok: status >= 200 && status < 300, status })

function fakeFetcher(map) {
  return async (url, opts) => {
    const behaviour = map[new URL(url).hostname.split('.')[0]]
    if (behaviour === 'timeout') {
      return new Promise((_, reject) => opts.signal.addEventListener('abort', () => reject(new DOMException('timeout', 'TimeoutError'))))
    }
    if (behaviour === 'dns' || behaviour === undefined) throw new TypeError('fetch failed: getaddrinfo ENOTFOUND')
    return res(behaviour)
  }
}

describe('filterLive', () => {
  it('keeps 2xx and redirected-to-2xx sites, drops errors, timeouts and DNS failures', async () => {
    const sites = ['ok', 'redir', 'gone', 'broken', 'slow', 'dns'].map(site)
    const fetcher = fakeFetcher({ ok: 200, redir: 200, gone: 404, broken: 500, slow: 'timeout', dns: 'dns' })
    const live = await filterLive(sites, fetcher, 50)
    expect(live.map((s) => s.id)).toEqual(['ok', 'redir'])
  })

  it('retries with GET when HEAD is refused', async () => {
    const fetcher = async (_url, opts) => res(opts.method === 'HEAD' ? 405 : 200)
    const live = await filterLive([site('headless')], fetcher, 50)
    expect(live).toHaveLength(1)
  })
})

describe('main', () => {
  it('keeps the previous snapshot when every request fails (offline)', async () => {
    const dir = mkdtempSync(join(tmpdir(), 'sites-'))
    const out = join(dir, 'live.json')
    writeFileSync(out, '{"checkedAt":"before","sites":[]}')
    const code = await main({ fetcher: fakeFetcher({}), outFile: out, sites: [site('a'), site('b')] })
    expect(code).toBe(0)
    expect(readFileSync(out, 'utf8')).toBe('{"checkedAt":"before","sites":[]}')
  })

  it('writes the live sites with a timestamp', async () => {
    const dir = mkdtempSync(join(tmpdir(), 'sites-'))
    const out = join(dir, 'live.json')
    await main({ fetcher: fakeFetcher({ a: 200, b: 404 }), outFile: out, sites: [site('a'), site('b')] })
    const json = JSON.parse(readFileSync(out, 'utf8'))
    expect(json.sites.map((s) => s.id)).toEqual(['a'])
    expect(typeof json.checkedAt).toBe('string')
  })
})
