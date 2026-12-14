import { render, screen } from '@testing-library/react'
import { Logo } from './Logo'

it('renders the "Shakil" wordmark in the gradient style and an accessible name', () => {
  render(<Logo />)
  expect(screen.getByText('MD Shakil Khan, home')).toBeInTheDocument()
  const word = screen.getByText('Shakil')
  expect(word).toHaveClass('text-gradient')
  expect(screen.queryByText(/dev/)).toBeNull()
})

it('renders only the mark for variant="mark"', () => {
  render(<Logo variant="mark" />)
  expect(screen.queryByText('Shakil')).toBeNull()
})
