import { fireEvent, render, screen, waitFor, within } from '@testing-library/react'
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
  fireEvent.click(within(screen.getByRole('dialog', { name: 'Menu' })).getByRole('link', { name: 'Contact' }))
  expect(toggle).toHaveAttribute('aria-expanded', 'false')
  await waitFor(() => expect(screen.queryByRole('dialog', { name: 'Menu' })).toBeNull())
})
