import { vi } from 'vitest'
import { createOrbRenderer } from './renderer'

/** A WebGL stand-in that records every call; constants are their own names. */
function fakeGl() {
  const calls: { name: string; args: unknown[] }[] = []
  const lose = { loseContext: vi.fn() }
  const gl: Record<string, unknown> = new Proxy(
    {},
    {
      get(_, key: string) {
        if (/^[A-Z_0-9]+$/.test(key)) return key
        if (key === 'getExtension') return (n: string) => (n === 'WEBGL_lose_context' ? lose : null)
        if (key === 'getShaderParameter' || key === 'getProgramParameter') return () => true
        if (key === 'isContextLost') return () => false
        return (...args: unknown[]) => {
          calls.push({ name: key, args })
          return { id: calls.length }
        }
      },
    },
  )
  return { gl: gl as unknown as WebGLRenderingContext, calls, lose }
}

const canvas = (gl: unknown) => ({ getContext: vi.fn(() => gl), width: 0, height: 0 }) as unknown as HTMLCanvasElement

it('returns null when the browser has no WebGL', () => {
  expect(createOrbRenderer(canvas(null), { count: 100, size: 4 })).toBeNull()
})

it('draws the sphere and the orbit ring as additive points', () => {
  const { gl, calls } = fakeGl()
  const r = createOrbRenderer(canvas(gl), { count: 1600, size: 5 })!
  r.resize(500, 400, 1)
  r.frame(0.016, { x: 0, y: 0 })
  const draws = calls.filter((c) => c.name === 'drawArrays').map((c) => c.args)
  expect(draws).toEqual([['POINTS', 0, 1600], ['POINTS', 0, 400]])
  expect(calls).toContainEqual({ name: 'blendFunc', args: ['SRC_ALPHA', 'ONE'] })
  expect(calls).toContainEqual({ name: 'viewport', args: [0, 0, 500, 400] })
})

it('asks for a transparent, non-antialiased context with the given power preference', () => {
  const { gl } = fakeGl()
  const c = canvas(gl)
  createOrbRenderer(c, { count: 10, size: 4, powerPreference: 'high-performance' })
  expect(c.getContext).toHaveBeenCalledWith('webgl', expect.objectContaining({ alpha: true, antialias: false, premultipliedAlpha: true, depth: false, powerPreference: 'high-performance' }))
})

it('frees its GPU memory when disposed', () => {
  const { gl, calls, lose } = fakeGl()
  createOrbRenderer(canvas(gl), { count: 10, size: 4 })!.dispose()
  expect(calls.filter((c) => c.name === 'deleteBuffer')).toHaveLength(4)
  expect(calls.filter((c) => c.name === 'deleteProgram')).toHaveLength(1)
  expect(lose.loseContext).toHaveBeenCalled()
})
