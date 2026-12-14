import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, extname } from 'node:path'
import { describe, expect, it } from 'vitest'
import { experience, featured, navItems, repos, stats } from './index'

const FORBIDDEN = ['CraftCode AG', '150+', '15 countries', '50,000', '60,000',
  // claims the CV and screenshots do not support
  'Deployed for sites', 'spending days reading CVs', 'used by real people', 'clean history', 'Rajshahi']
const TEXT_EXT = new Set(['.ts', '.tsx', '.mjs', '.css', '.html', '.json', '.php', '.txt', '.xml', '.svg', '.webmanifest'])

function textFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name)
    if (statSync(p).isDirectory()) return textFiles(p)
    return TEXT_EXT.has(extname(p)) && !/(content\.test\.ts|\.test\.mjs)$/.test(p) ? [p] : []
  })
}

describe('content', () => {
  it('uses exactly the CV stats with their labels', () => {
    expect(stats).toEqual([
      { value: 5, suffix: '+', label: 'Years building software' },
      { value: 300, suffix: 'K+', label: 'Active users on SHC100' },
      { value: 100, suffix: 'K+', label: 'App downloads' },
      { value: 100, suffix: '+', label: 'Client projects delivered' },
    ])
  })

  it('lists CraftCode AI Limited first with the CV period', () => {
    expect(experience[0]).toMatchObject({ company: 'CraftCode AI Limited', period: 'Nov 2023 – Present' })
    expect(experience.map((j) => j.company)).toEqual(['CraftCode AI Limited', 'Self-Employed', 'Artsspy Agency'])
  })

  it('gives no case study a period the CV does not state', () => {
    expect(featured.filter((f) => f.period)).toEqual([])
  })

  it('features the four case studies in order', () => {
    expect(featured.map((f) => f.slug)).toEqual(['shc100', 'green-guard-ai', 'recruitment-system', 'bookmate'])
  })

  it('links six public GitHub repos', () => {
    expect(repos).toHaveLength(6)
    for (const r of repos) expect(r.repoUrl.startsWith('https://github.com/shakilkhan1414/')).toBe(true)
  })

  it('has unique nav ids', () => {
    const ids = navItems.map((n) => n.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('contains none of the outdated claims', () => {
    const files = [...textFiles('src'), ...textFiles('public'), ...textFiles('scripts'), 'index.html']
    for (const f of files) {
      const text = readFileSync(f, 'utf8')
      for (const bad of FORBIDDEN) expect(text.includes(bad), `${f} contains "${bad}"`).toBe(false)
    }
  })
})
