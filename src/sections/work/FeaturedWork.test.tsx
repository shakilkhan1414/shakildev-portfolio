import { render, screen, within } from '@testing-library/react'
import { featured } from '../../content'
import { FeaturedWork } from './FeaturedWork'

it('renders the four case studies in order with stack chips and described screenshots', () => {
  render(<FeaturedWork />)
  const articles = screen.getAllByRole('article')
  expect(articles.map((a) => within(a).getByRole('heading', { level: 3 }).textContent)).toEqual([
    'SHC100',
    'Green Guard AI',
    'Recruitment Management System',
    'BookMate',
  ])
  articles.forEach((a, i) => {
    for (const tech of featured[i].stack) expect(within(a).getByText(tech)).toBeInTheDocument()
    const img = within(a).getByRole('img')
    expect(img.getAttribute('alt')?.length).toBeGreaterThan(10)
  })
})

it('keeps each case study compact and addressable by anchor', () => {
  render(<FeaturedWork />)
  expect(screen.queryByText(/the problem/i)).toBeNull()
  for (const s of featured) expect(document.getElementById(`case-${s.slug}`)).not.toBeNull()
})

it('opens external project links in a new tab safely', () => {
  render(<FeaturedWork />)
  const live = screen.getByRole('link', { name: /live site/i })
  expect(live).toHaveAttribute('href', 'https://bookmate.shakildev.com')
  expect(live).toHaveAttribute('target', '_blank')
  expect(live).toHaveAttribute('rel', 'noopener noreferrer')
})
