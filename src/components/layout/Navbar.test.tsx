import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { navItems } from '../../content'
import { Navbar } from './Navbar'

it('renders one link per nav item pointing at its section', () => {
  render(<Navbar />)
  const nav = screen.getByRole('navigation', { name: 'Primary' })
  for (const item of navItems) {
    expect(within(nav).getByRole('link', { name: item.label })).toHaveAttribute('href', `#${item.id}`)
  }
})

it('toggles the mobile menu with aria-expanded, closes on Escape and on link click', async () => {
  render(<Navbar />)
  const toggle = screen.getByRole('button', { name: /menu/i })
  expect(toggle).toHaveAttribute('aria-expanded', 'false')
  fireEvent.click(toggle)
  expect(toggle).toHaveAttribute('aria-expanded', 'true')
  fireEvent.keyDown(document, { key: 'Escape' })
  expect(toggle).toHaveAttribute('aria-expanded', 'false')
  fireEvent.click(toggle)
  fireEvent.click(within(screen.getByRole('navigation', { name: 'Mobile' })).getByRole('link', { name: 'Contact' }))
  expect(toggle).toHaveAttribute('aria-expanded', 'false')
  await waitFor(() => expect(screen.queryByRole('navigation', { name: 'Mobile' })).toBeNull())
})

it('moves focus into the menu on open and back to the toggle on Escape', async () => {
  render(<Navbar />)
  const toggle = screen.getByRole('button', { name: /menu/i })
  fireEvent.click(toggle)
  await waitFor(() => expect(document.activeElement).toBe(within(screen.getByRole('navigation', { name: 'Mobile' })).getAllByRole('link')[0]))
  fireEvent.keyDown(document, { key: 'Escape' })
  expect(document.activeElement).toBe(toggle)
  expect(document.querySelector('[aria-modal]')).toBeNull()
})

it('closes the menu and unlocks scrolling when the screen becomes wide (phone rotated to landscape)', async () => {
  const listeners: ((e: { matches: boolean }) => void)[] = []
  const real = window.matchMedia
  window.matchMedia = ((q: string) => ({
    ...real(q),
    matches: false,
    addEventListener: (_: string, fn: (e: { matches: boolean }) => void) => q.includes('min-width: 768px') && listeners.push(fn),
    removeEventListener: () => {},
  })) as unknown as typeof window.matchMedia
  try {
    render(<Navbar />)
    const toggle = screen.getByRole('button', { name: /menu/i })
    fireEvent.click(toggle)
    expect(document.body.style.overflow).toBe('hidden')
    expect(listeners.length).toBeGreaterThan(0)
    act(() => listeners.forEach((fn) => fn({ matches: true })))
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    expect(document.body.style.overflow).toBe('')
  } finally {
    window.matchMedia = real
  }
})

it('gives the logo link an accessible name that includes its visible text', () => {
  render(<Navbar />)
  expect(screen.getByRole('link', { name: /^Shakil/ })).toHaveAttribute('href', '#top')
})
