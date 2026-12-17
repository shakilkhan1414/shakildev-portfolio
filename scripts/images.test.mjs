import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

const root = join(import.meta.dirname, '..')
const src = readFileSync(join(root, 'scripts/images.mjs'), 'utf8')

it('reads the case-study screenshots from the project, not from a temporary folder', () => {
  expect(src).not.toMatch(/AppData|\/Temp\//i)
  for (const slug of ['shc100', 'green-guard-ai', 'bookmate', 'recruitment-system']) {
    expect(src).toContain(`assets/${slug}-source.png`)
    expect(existsSync(join(root, `assets/${slug}-source.png`)), slug).toBe(true)
  }
})

it('skips the portrait rebuild with a note when the original photo is not on this PC, instead of crashing', () => {
  const portrait = readFileSync(join(root, 'scripts/portrait.mjs'), 'utf8')
  expect(portrait).toMatch(/if \(!existsSync\(SRC\)\)/)
})
