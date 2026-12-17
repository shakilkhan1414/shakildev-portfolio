import { chipOpacity, IDLE, idleStep } from './sphereMotion'

it('eases a fast vertical spin (after a drag or a swipe that started on the sphere) back to the idle speed', () => {
  let s = { ax: 0, ay: 0, vx: 0.03, vy: 0.05 }
  for (let i = 0; i < 600; i++) s = idleStep(s) // ~10 s at 60 fps
  expect(s.vx).toBeCloseTo(IDLE.vx, 4)
  expect(s.vy).toBeCloseTo(IDLE.vy, 4)
})

it('never tips the sphere over: the tilt stays within ±1.2 rad', () => {
  let s = { ax: 1.1, ay: Math.PI, vx: 0.05, vy: 0.0035 }
  for (let i = 0; i < 2000; i++) {
    s = idleStep(s)
    expect(Math.abs(s.ax)).toBeLessThanOrEqual(1.2)
  }
})

it('keeps chips at the back readable (label contrast ≥ 4.5:1 needs opacity ≥ 0.55) while the front ones are fully opaque', () => {
  expect(chipOpacity(0)).toBeGreaterThanOrEqual(0.55)
  expect(chipOpacity(1)).toBe(1)
  expect(chipOpacity(0.5)).toBeGreaterThan(chipOpacity(0))
})
