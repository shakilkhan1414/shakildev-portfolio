import { fibonacciSphere, ring } from './geometry'

const len = (p: Float32Array, i: number) => Math.hypot(p[i * 3], p[i * 3 + 1], p[i * 3 + 2])

it('spreads the requested number of particles evenly over a sphere of the given radius', () => {
  const { pos, seed } = fibonacciSphere(500, 1.55, () => 0.5)
  expect(pos).toHaveLength(1500)
  expect(seed).toHaveLength(500)
  for (let i = 0; i < 500; i++) expect(len(pos, i)).toBeCloseTo(1.55, 4)
  expect(pos[1]).toBeCloseTo(1.55) // first particle at the top pole
  expect(pos[499 * 3 + 1]).toBeCloseTo(-1.55) // last at the bottom pole
})

it('lays the orbit ring flat around the sphere, with a little jitter', () => {
  const { pos, seed } = ring(400, 2.35, Math.random)
  expect(pos).toHaveLength(1200)
  expect(seed).toHaveLength(400)
  for (let i = 0; i < 400; i++) {
    expect(Math.abs(pos[i * 3 + 1])).toBeLessThanOrEqual(0.03)
    expect(Math.hypot(pos[i * 3], pos[i * 3 + 2])).toBeGreaterThan(2.35 - 0.1)
    expect(Math.hypot(pos[i * 3], pos[i * 3 + 2])).toBeLessThan(2.35 + 0.1)
    expect(seed[i]).toBeLessThan(0.6)
  }
})
