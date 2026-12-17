import { act, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { vi } from 'vitest'
import { media } from '../../test/setup'
import { BackToTop } from './BackToTop'

const scrollTo = (y: number, height = 5000) => {
  Object.defineProperty(window, 'scrollY', { value: y, configurable: true })
  Object.defineProperty(document.documentElement, 'scrollHeight', { value: height, configurable: true })
  act(() => void window.dispatchEvent(new Event('scroll')))
}
const button = () => screen.getByRole('button', { name: /back to top/i, hidden: true })

beforeEach(() => {
  Object.defineProperty(window, 'innerHeight', { value: 800, configurable: true })
  vi.mocked(window.scrollTo).mockClear()
})
afterEach(() => scrollTo(0))

it('stays hidden, and out of reach of keyboard and screen readers, near the top of the page', () => {
  render(<BackToTop />)
  scrollTo(100)
  expect(button().closest('[inert]')).not.toBeNull()
})

it('appears once the visitor has scrolled past most of the first screen', async () => {
  render(<BackToTop />)
  scrollTo(900)
  await waitFor(() => expect(button().closest('[inert]')).toBeNull())
  scrollTo(200)
  await waitFor(() => expect(button().closest('[inert]')).not.toBeNull())
})

it('fills its ring as the page is read', async () => {
  render(<BackToTop />)
  const ring = () => document.querySelector<SVGCircleElement>('[data-progress]')!
  scrollTo(2100, 5000) // (2100) / (5000 - 800) = halfway
  await waitFor(() => expect(Number(ring().style.strokeDashoffset)).toBeCloseTo(Number(ring().getAttribute('stroke-dasharray')) / 2, 0))
  scrollTo(4200, 5000)
  await waitFor(() => expect(Number(ring().style.strokeDashoffset)).toBeCloseTo(0, 0))
})

it('scrolls smoothly back to the top and moves focus there', async () => {
  const top = document.createElement('section')
  top.id = 'top'
  top.tabIndex = -1
  document.body.append(top)
  render(<BackToTop />)
  scrollTo(1500)
  await waitFor(() => expect(button().closest('[inert]')).toBeNull())
  fireEvent.click(button())
  expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, behavior: 'smooth' })
  expect(document.activeElement).toBe(top)
  top.remove()
})

it('jumps without animation under reduced motion', async () => {
  media.reducedMotion = true
  render(<BackToTop />)
  scrollTo(1500)
  await waitFor(() => expect(button().closest('[inert]')).toBeNull())
  fireEvent.click(button())
  expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, behavior: 'auto' })
})
