import { multiply, perspective, rotationXYZ, transform, translation } from './matrix'

const close = (a: ArrayLike<number>, b: number[]) => b.forEach((v, i) => expect(a[i]).toBeCloseTo(v, 5))

it('projects like a 45° camera: a point 1 unit right at distance 6 lands at x = 0.4024 on screen', () => {
  const p = perspective((45 * Math.PI) / 180, 1, 0.1, 100)
  const [x, y, z, w] = transform(p, [1, 0, -6, 1])
  expect(x / w).toBeCloseTo(1 / Math.tan(Math.PI / 8) / 6, 4)
  expect(y / w).toBeCloseTo(0)
  expect(z / w).toBeGreaterThan(-1)
  expect(z / w).toBeLessThan(1)
})

it('corrects for the canvas aspect ratio', () => {
  const [x, , , w] = transform(perspective(Math.PI / 4, 2, 0.1, 100), [1, 0, -6, 1])
  expect(x / w).toBeCloseTo(1 / Math.tan(Math.PI / 8) / 6 / 2, 4)
})

it('rotates in the same X·Y·Z order as three.js Euler angles', () => {
  close(transform(rotationXYZ(Math.PI / 2, 0, 0), [0, 1, 0, 1]), [0, 0, 1, 1])
  close(transform(rotationXYZ(0, Math.PI / 2, 0), [1, 0, 0, 1]), [0, 0, -1, 1])
  close(transform(rotationXYZ(0, 0, Math.PI / 2), [1, 0, 0, 1]), [0, 1, 0, 1])
  // X·Y·Z: Z is applied to the point first, then Y, then X
  close(transform(rotationXYZ(Math.PI / 2, Math.PI / 2, 0), [1, 0, 0, 1]), Array.from(transform(rotationXYZ(Math.PI / 2, 0, 0), [0, 0, -1, 1])))
})

it('composes transforms: translate after rotate', () => {
  const m = multiply(translation(0, 0, -6), rotationXYZ(0, Math.PI / 2, 0))
  close(transform(m, [1, 0, 0, 1]), [0, 0, -7, 1])
})
