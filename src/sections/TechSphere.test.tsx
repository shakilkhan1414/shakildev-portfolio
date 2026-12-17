import { render } from '@testing-library/react'
import { afterEach, vi } from 'vitest'
import { media } from '../test/setup'
import { TechSphere } from './TechSphere'

const frames: FrameRequestCallback[] = []
afterEach(() => {
  vi.restoreAllMocks()
  frames.length = 0
})

function drawsPer(ticks: number) {
  vi.spyOn(window, 'requestAnimationFrame').mockImplementation((cb) => (frames.push(cb), frames.length))
  vi.spyOn(window, 'cancelAnimationFrame').mockImplementation(() => {})
  const { container } = render(<TechSphere items={['React', 'Laravel', 'Docker', 'Git']} />)
  const chip = container.querySelector('li')!
  let draws = 0
  let last = chip.style.transform
  for (let t = 1; t <= ticks; t++) {
    const cb = frames.shift()
    cb?.(t * 16.7)
    if (chip.style.transform !== last) draws++
    last = chip.style.transform
  }
  return draws
}

it('redraws every frame on mouse/trackpad devices', () => {
  media.finePointer = true
  expect(drawsPer(20)).toBeGreaterThanOrEqual(19)
})

it('redraws every other frame on touch devices (same rotation speed, half the work)', () => {
  const n = drawsPer(20)
  expect(n).toBeGreaterThanOrEqual(9)
  expect(n).toBeLessThanOrEqual(11)
})
