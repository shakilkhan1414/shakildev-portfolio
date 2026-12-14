import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, extname } from 'node:path'
import { describe, expect, it } from 'vitest'
import { experience, featured, navItems, repos, stats } from './index'

const FORBIDDEN = ['CraftCode AG', '150+', '15 countries', '50,000']
const TEXT_EXT = new Set(['.ts', '.tsx', '.css', '.html', '.json', '.php', '.txt', '.xml', '.svg', '.webmanifest'])

function textFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name)
    if (statSync(p).isDirectory()) return textFiles(p)
    return TEXT_EXT.has(extname(p)) && !p.endsWith('content.test.ts') ? [p] : []
  })
}

describe('content', () => {
  it('uses the CV stats', () => {
    expect(stats).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ value: 5, suffix: '+' }),
        expect.objectContaining({ value: 300, suffix: 'K+' }),
        expect.objectContaining({ value: 100, suffix: 'K+' }),
        expect.objectContaining({ value: 100, suffix: '+' }),
      ]),
    )
  })

  it('lists CraftCode AI Limited first with the CV period', () => {
    expect(experience[0]).toMatchObject({ company: 'CraftCode AI Limited', period: 'Nov 2023 – Present' })
    expect(experience.map((j) => j.company)).toEqual(['CraftCode AI Limited', 'Self-Employed', 'Artsspy Agency'])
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
    const files = [...textFiles('src'), ...textFiles('public')]
    for (const f of files) {
      const text = readFileSync(f, 'utf8')
      for (const bad of FORBIDDEN) expect(text.includes(bad), `${f} contains "${bad}"`).toBe(false)
    }
  })
})
