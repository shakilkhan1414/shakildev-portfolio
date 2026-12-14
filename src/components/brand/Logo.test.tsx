import { render, screen } from '@testing-library/react'
import { Logo } from './Logo'

it('renders the wordmark and an accessible name', () => {
  render(<Logo />)
  expect(screen.getByText('MD Shakil Khan, home')).toBeInTheDocument()
  expect(screen.getByText('dev')).toBeInTheDocument()
})

it('renders only the mark for variant="mark"', () => {
  render(<Logo variant="mark" />)
  expect(screen.queryByText('dev')).toBeNull()
})
