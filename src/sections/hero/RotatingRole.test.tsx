import { render, screen } from '@testing-library/react'
import { RotatingRole } from './RotatingRole'

it('does not announce every rotation and exposes all roles once to screen readers', () => {
  const { container } = render(<RotatingRole roles={['A role', 'B role']} />)
  expect(container.querySelector('[aria-live]')).toBeNull()
  expect(screen.getByText('A role, B role')).toHaveClass('sr-only')
})
