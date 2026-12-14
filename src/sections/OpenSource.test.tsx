import { render, screen, within } from '@testing-library/react'
import { OpenSource } from './OpenSource'

it('renders six repo cards with GitHub links and a live link only when there is one', () => {
  render(<OpenSource />)
  const cards = screen.getAllByRole('article')
  expect(cards).toHaveLength(6)
  for (const c of cards) expect(within(c).getByRole('link', { name: /code/i }).getAttribute('href')).toMatch(/^https:\/\/github\.com\/shakilkhan1414\//)
  expect(screen.getAllByRole('link', { name: /live/i })).toHaveLength(1)
})
