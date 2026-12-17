import { render } from '@testing-library/react'
import { afterEach, vi } from 'vitest'
import HeroScene from './HeroScene'

function fakeGl() {
  const calls: string[] = []
  const lose = { loseContext: vi.fn() }
  const gl = new Proxy({}, {
    get(_, key: string) {
      if (/^[A-Z_0-9]+$/.test(key)) return key
      if (key === 'getExtension') return () => lose
      if (key === 'getShaderParameter' || key === 'getProgramParameter') return () => true
      if (key === 'isContextLost') return () => false
      return (...args: unknown[]) => { calls.push(key); return { args } }
    },
  })
  return { gl, calls, lose }
}

afterEach(() => vi.restoreAllMocks())

it('draws the orb on a plain canvas, without three.js', async () => {
  const { gl, calls } = fakeGl()
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(gl as never)
  const { container } = render(<HeroScene />)
  expect(container.querySelector('canvas')).toHaveAttribute('aria-hidden', 'true')
  await vi.waitFor(() => expect(calls).toContain('drawArrays'))
})

it('stops drawing, removes its listeners and frees the GPU context when unmounted', async () => {
  const { gl, calls, lose } = fakeGl()
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(gl as never)
  const off = vi.spyOn(window, 'removeEventListener')
  const { unmount } = render(<HeroScene />)
  await vi.waitFor(() => expect(calls).toContain('drawArrays'))
  unmount()
  expect(lose.loseContext).toHaveBeenCalled()
  expect(off).toHaveBeenCalledWith('pointermove', expect.any(Function))
  const n = calls.length
  await new Promise((r) => setTimeout(r, 100))
  expect(calls.length).toBe(n)
})

it('renders nothing visible and does not throw when WebGL is unavailable', () => {
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null)
  expect(() => render(<HeroScene />)).not.toThrow()
})
