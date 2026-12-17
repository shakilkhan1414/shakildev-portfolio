/** Particle layouts for the hero orb. `rand` is injectable so tests are deterministic. */
export type Cloud = { pos: Float32Array; seed: Float32Array }

/** `count` points spread evenly over a sphere (golden-angle spiral), pole to pole. */
export function fibonacciSphere(count: number, radius: number, rand: () => number = Math.random): Cloud {
  const pos = new Float32Array(count * 3)
  const seed = new Float32Array(count)
  const golden = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / Math.max(1, count - 1)) * 2
    const r = Math.sqrt(1 - y * y)
    const t = golden * i
    pos.set([Math.cos(t) * r * radius, y * radius, Math.sin(t) * r * radius], i * 3)
    seed[i] = rand()
  }
  return { pos, seed }
}

/** A thin, slightly jittered ring of `count` points around the sphere. */
export function ring(count: number, radius: number, rand: () => number = Math.random): Cloud {
  const pos = new Float32Array(count * 3)
  const seed = new Float32Array(count)
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2
    const jitter = (rand() - 0.5) * 0.18
    pos.set([Math.cos(a) * (radius + jitter), (rand() - 0.5) * 0.06, Math.sin(a) * (radius + jitter)], i * 3)
    seed[i] = rand() * 0.6
  }
  return { pos, seed }
}
