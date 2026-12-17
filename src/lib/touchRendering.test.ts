/**
 * iOS (Safari and Chrome, both WebKit) leaves areas black when the page needs more graphics layers than the
 * phone can paint. These checks keep the causes out: blur filters, endless animations on touch devices,
 * and the hero overlapping the content after it.
 */
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'

const root = join(__dirname, '..')
const files = (dir: string): string[] =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f)
    return statSync(p).isDirectory() ? files(p) : /\.tsx$/.test(f) && !/\.test\.tsx$/.test(f) ? [p] : []
  })
const sources = files(root).map((p) => ({ p, s: readFileSync(p, 'utf8') }))
const css = readFileSync(join(root, 'styles/theme.css'), 'utf8')
const fineBlocks = [...css.matchAll(/@media \(hover: hover\) and \(pointer: fine\) \{([\s\S]*?)\n  \}/g)].map((m) => m[1])

it('defines a `fine` variant for mouse/trackpad devices', () => {
  expect(css).toContain('@custom-variant fine (@media (hover: hover) and (pointer: fine));')
})

it('uses no CSS blur filters for decorative glows (radial gradients instead)', () => {
  for (const { p, s } of sources) expect(s, p).not.toMatch(/\bblur-\[/)
})

it('runs endless decorative animations only on mouse/trackpad devices', () => {
  for (const { p, s } of sources) {
    for (const m of s.matchAll(/(\S*)motion-safe:animate-\S+/g)) expect(m[1], `${p}: ${m[0]}`).toMatch(/fine:$/)
  }
})

it('pans the name gradient only on mouse/trackpad devices', () => {
  const base = css.match(/\.text-gradient-animated \{([^}]*)\}/)?.[1] ?? ''
  expect(base).not.toMatch(/animation/)
  expect(fineBlocks.some((b) => /\.text-gradient-animated \{[^}]*animation: gradient-pan/.test(b))).toBe(true)
})

it('gives the navbar an opaque background on touch devices, so content never shows through it', () => {
  const base = css.match(/\.glass-nav \{([^}]*)\}/)?.[1] ?? ''
  expect(base).toMatch(/background: linear-gradient/)
  expect(base).not.toMatch(/\/ 0?\.\d/)
  expect(fineBlocks.some((b) => /\.glass-nav \{/.test(b))).toBe(true)
})

it('does not pull the stats strip up over the hero', () => {
  const stats = sources.find(({ p }) => /Stats\.tsx$/.test(p))!.s
  expect(stats).not.toMatch(/-mt-\d/)
})

it('lets the hero entrance animations end, so they release their layers (fill backwards, not both/forwards)', () => {
  for (const cls of ['rise', 'pop']) {
    const rule = css.match(new RegExp(`\\.${cls} \\{([^}]*)\\}`))?.[1] ?? ''
    expect(rule, cls).toMatch(/animation:/)
    expect(rule, cls).toMatch(/\bbackwards\b/)
    expect(rule, cls).not.toMatch(/\b(both|forwards)\b/)
  }
})

it('pauses CSS animations inside a paused section (the hero once it is scrolled away)', () => {
  expect(css).toMatch(/\[data-paused\][^{]*\{[^}]*animation-play-state:\s*paused/)
})
