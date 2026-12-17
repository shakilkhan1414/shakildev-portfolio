import { act, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, vi } from 'vitest'
import { media } from '../../test/setup'
import { RotatingRole } from './RotatingRole'

beforeEach(() => vi.useFakeTimers())
afterEach(() => vi.useRealTimers())

const roles = ['Alpha role', 'A much longer beta role']
const shown = (c: HTMLElement, role: string) => c.querySelector(`[data-role="${role}"]`)

it('does not announce every rotation and exposes all roles once to screen readers', () => {
  const { container } = render(<RotatingRole roles={roles} />)
  expect(container.querySelector('[aria-live]')).toBeNull()
  expect(screen.getByText('Alpha role, A much longer beta role')).toHaveClass('sr-only')
})

it('shows the first role right away, so the prerendered hero is complete', () => {
  const { container } = render(<RotatingRole roles={roles} />)
  expect(shown(container, 'Alpha role')?.textContent).toBe('Alpha role')
})

it('reserves the space of the longest role, so the content below never moves', () => {
  const { container } = render(<RotatingRole roles={roles} />)
  const spacer = container.querySelector('[data-spacer]')
  expect(spacer?.textContent).toBe('A much longer beta role')
  expect(spacer).toHaveClass('invisible')
})

it('moves on to the next role after the interval', () => {
  const { container } = render(<RotatingRole roles={roles} interval={3000} />)
  act(() => vi.advanceTimersByTime(3000))
  expect(shown(container, 'A much longer beta role')).not.toBeNull()
})

it('stays on the first role when reduced motion is preferred', () => {
  media.reducedMotion = true
  const { container } = render(<RotatingRole roles={roles} interval={3000} />)
  act(() => vi.advanceTimersByTime(20000))
  expect(shown(container, 'A much longer beta role')).toBeNull()
  expect(shown(container, 'Alpha role')).not.toBeNull()
})

it('animates letters without a blur filter on touch devices', () => {
  const { container } = render(<RotatingRole roles={roles} />)
  act(() => vi.advanceTimersByTime(3200))
  const letters = container.querySelectorAll<HTMLElement>('[data-role] > span')
  expect(letters.length).toBeGreaterThan(0)
  letters.forEach((l) => expect(l.style.filter).toBe(''))
})

it('stops rotating while paused (hero scrolled out of view)', () => {
  const { container } = render(<RotatingRole roles={roles} paused />)
  act(() => vi.advanceTimersByTime(3300))
  expect(shown(container, 'A much longer beta role')).toBeNull()
})
