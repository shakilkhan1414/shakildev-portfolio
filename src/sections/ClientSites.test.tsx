import { fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import type { ClientSite } from '../content'
import { ClientSites } from './ClientSites'

const img = { src: '/x.webp', w: 640, h: 320, alt: 'shot' }
const fixture: ClientSite[] = [
  { id: 'a', name: 'Alpha', url: 'https://a.test', image: img, tags: ['wordpress'] },
  { id: 'b', name: 'Beta', url: 'https://b.test', image: img, tags: ['wordpress', 'ecommerce'] },
  { id: 'c', name: 'Gamma', url: 'https://c.test', image: img, tags: ['laravel'] },
]

const cards = () => within(screen.getByRole('list', { name: 'Client websites' })).getAllByRole('listitem')

it('filters by tag with pressed-state buttons', async () => {
  render(<ClientSites sites={fixture} />)
  expect(cards()).toHaveLength(3)
  const all = screen.getByRole('button', { name: 'All' })
  expect(all).toHaveAttribute('aria-pressed', 'true')
  fireEvent.click(screen.getByRole('button', { name: 'ecommerce' }))
  await waitFor(() => expect(cards()).toHaveLength(1))
  expect(screen.getByRole('button', { name: 'ecommerce' })).toHaveAttribute('aria-pressed', 'true')
  expect(all).toHaveAttribute('aria-pressed', 'false')
})

it('links each site in a new tab', () => {
  render(<ClientSites sites={fixture} />)
  const link = screen.getByRole('link', { name: /alpha/i })
  expect(link).toHaveAttribute('href', 'https://a.test')
  expect(link).toHaveAttribute('rel', 'noopener noreferrer')
})

it('shows 9 at first and the rest after "Show more"', () => {
  const many = Array.from({ length: 12 }, (_, i) => ({ ...fixture[0], id: `s${i}`, name: `Site ${i}` }))
  render(<ClientSites sites={many} />)
  expect(cards()).toHaveLength(9)
  fireEvent.click(screen.getByRole('button', { name: /show all 12/i }))
  expect(cards()).toHaveLength(12)
})

it('includes the shipped applications by default, linking to the live site or else to the case study', () => {
  render(<ClientSites />)
  expect(screen.getByRole('link', { name: /shc100/i })).toHaveAttribute('href', 'https://shc100.squaregroup.com')
  const gg = screen.getByRole('link', { name: /green guard ai/i })
  expect(gg).toHaveAttribute('href', '#case-green-guard-ai')
  expect(gg).not.toHaveAttribute('target')
  expect(screen.getByRole('button', { name: 'applications' })).toBeInTheDocument()
})

it('renders nothing when no site is live', () => {
  const { container } = render(<ClientSites sites={[]} />)
  expect(container).toBeEmptyDOMElement()
})
