import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { revealOnce } from './reveal'

const src = join(__dirname, '..')
const files = (dir: string): string[] =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f)
    return statSync(p).isDirectory() ? files(p) : /\.tsx?$/.test(f) && !/\.test\./.test(f) ? [p] : []
  })

it('treats anything already above the screen as seen, and starts just before content scrolls in', () => {
  const [top, , bottom] = revealOnce.margin.split(' ')
  expect(parseFloat(top)).toBeGreaterThanOrEqual(10000)
  expect(bottom.endsWith('%') && parseFloat(bottom)).toBeGreaterThan(0)
  expect(revealOnce.once).toBe(true)
})

it('every scroll reveal in the site uses the shared trigger', () => {
  const offenders = files(src).filter((f) => {
    const code = readFileSync(f, 'utf8')
    return /viewport=\{\{/.test(code) || /useInView\([^)]*\{/.test(code)
  })
  expect(offenders).toEqual([])
})
