import { render, screen } from '@testing-library/react'
import { Fiverr } from './Fiverr'

it('invites visitors to hire on Fiverr with a safe link to the profile', () => {
  render(<Fiverr />)
  expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent(/fiverr/i)
  const cta = screen.getByRole('link', { name: /fiverr profile/i })
  expect(cta).toHaveAttribute('href', 'https://www.fiverr.com/shakil_khan_19')
  expect(cta).toHaveAttribute('target', '_blank')
  expect(cta).toHaveAttribute('rel', 'noopener noreferrer')
  expect(screen.getByText(/level 1 seller/i)).toBeInTheDocument()
})
