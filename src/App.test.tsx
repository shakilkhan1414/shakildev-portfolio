import { render } from '@testing-library/react'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import App from './App'
import { navItems } from './content'

it('places the tech stack right after About, and the Fiverr section after the client gallery', async () => {
  const { container } = render(<App />)
  const ids = [...container.querySelectorAll('main section[id]')].map((s) => s.id)
  expect(ids.indexOf('stack')).toBe(ids.indexOf('about') + 1)
  expect(ids.indexOf('fiverr')).toBe(ids.indexOf('clients') + 1)
  // the nav follows the page order
  const navOrder = navItems.map((n) => ids.indexOf(n.id))
  expect(navOrder).toEqual([...navOrder].sort((a, b) => a - b))
})

it('styles every button with a pointer cursor and ships a custom scrollbar', () => {
  const css = readFileSync(join(__dirname, 'styles/theme.css'), 'utf8')
  expect(css).toMatch(/button[^{]*\{[^}]*cursor:\s*pointer/)
  expect(css).toMatch(/::-webkit-scrollbar-thumb/)
  expect(css).toMatch(/scrollbar-color/)
})

describe('device-friendly glass', () => {
  const css = () => readFileSync(join(__dirname, 'styles/theme.css'), 'utf8')
  const glassRule = (c: string) => c.match(/\.glass\s*\{([^}]*)\}/)?.[1] ?? ''

  it('keeps the costly backdrop blur off the base glass style (phones and tablets get a solid panel)', () => {
    expect(glassRule(css())).not.toMatch(/backdrop-filter/)
  })

  it('adds the blur back only on devices with a mouse or trackpad', () => {
    expect(css()).toMatch(/@media\s*\(hover:\s*hover\)\s*and\s*\(pointer:\s*fine\)\s*\{[^@]*\.glass[\s,][^{]*\{[^}]*backdrop-filter:\s*blur/)
  })

  it('frosts the navbar on mouse/trackpad devices (touch devices get a near-solid bar, see touchRendering.test)', () => {
    expect(css()).toMatch(/@media\s*\(hover:\s*hover\)\s*and\s*\(pointer:\s*fine\)\s*\{[^@]*\.glass-nav\s*\{[^}]*-webkit-backdrop-filter:\s*blur/)
  })
})

describe('per-section hydration', () => {
  it('keeps prerendered reveal content visible per section until that section is hydrated (not the whole page)', () => {
    const css = readFileSync(join(__dirname, 'styles/theme.css'), 'utf8')
    expect(css).toMatch(/\[data-island\]:not\(\[data-ready\]\)\s*\[style\*='opacity:0\.001'\]\s*\{[^}]*opacity:\s*1\s*!important/)
    expect(css).not.toMatch(/html:not\(\.hydrated\)\s*\[style/)
  })

  it('wraps every section in an island that marks itself ready once hydrated, without adding layout', async () => {
    const { container } = render(<App />)
    const islands = [...container.querySelectorAll<HTMLElement>('[data-island]')]
    expect(islands.length).toBeGreaterThanOrEqual(12)
    for (const el of islands) {
      expect(el.style.display).toBe('contents')
      expect(el.hasAttribute('data-ready')).toBe(true)
    }
    for (const s of container.querySelectorAll('main section[id]')) expect(s.closest('[data-island]')).not.toBeNull()
  })
})
