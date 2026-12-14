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
