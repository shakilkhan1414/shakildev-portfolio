import { act, renderHook } from '@testing-library/react'
import { afterEach, vi } from 'vitest'
import { media } from '../test/setup'
import { canRender3D, useCanRender3D, useDeferred3D } from './useCanRender3D'

const realGetContext = HTMLCanvasElement.prototype.getContext
afterEach(() => { HTMLCanvasElement.prototype.getContext = realGetContext })

function withWebGL(available: boolean) {
  HTMLCanvasElement.prototype.getContext = vi.fn(() => (available ? ({} as RenderingContext) : null)) as never
}

it('is false when the user prefers reduced motion', () => {
  withWebGL(true)
  media.reducedMotion = true
  expect(canRender3D()).toBe(false)
})

it('is false when WebGL is unavailable', () => {
  withWebGL(false)
  expect(canRender3D()).toBe(false)
})

it('is true with WebGL, motion allowed and enough cores', () => {
  withWebGL(true)
  Object.defineProperty(navigator, 'hardwareConcurrency', { value: 8, configurable: true })
  expect(canRender3D()).toBe(true)
})

it('is false on 2-core devices', () => {
  withWebGL(true)
  Object.defineProperty(navigator, 'hardwareConcurrency', { value: 2, configurable: true })
  expect(canRender3D()).toBe(false)
})

it('the hook starts false (SSR-safe) and settles to the capability', () => {
  withWebGL(false)
  const { result } = renderHook(() => useCanRender3D())
  expect(result.current).toBe(false)
})

it('useDeferred3D stays false until the page is loaded and idle', async () => {
  withWebGL(true)
  Object.defineProperty(navigator, 'hardwareConcurrency', { value: 8, configurable: true })
  vi.useFakeTimers()
  const { useDeferred3D } = await import('./useCanRender3D')
  expect(canRender3D()).toBe(true)
  const { result } = renderHook(() => useDeferred3D(true, 1000))
  expect(result.current).toBe(false)
  await act(() => vi.advanceTimersByTimeAsync(999))
  expect(result.current).toBe(false)
  await act(() => vi.advanceTimersByTimeAsync(3100))
  expect(result.current).toBe(true)
  vi.useRealTimers()
})

it('releases the WebGL context it creates for the check (it is only a probe)', () => {
  const loseContext = vi.fn()
  HTMLCanvasElement.prototype.getContext = vi.fn(() => ({ getExtension: () => ({ loseContext }) }) as never) as never
  Object.defineProperty(navigator, 'hardwareConcurrency', { value: 8, configurable: true })
  expect(canRender3D()).toBe(true)
  expect(loseContext).toHaveBeenCalled()
})

it('does not probe WebGL at all when the 3D scene is not wanted (touch devices)', async () => {
  const probe = vi.fn(() => ({}) as never)
  HTMLCanvasElement.prototype.getContext = probe as never
  const { result } = renderHook(() => useDeferred3D(false, 0))
  await act(async () => { window.dispatchEvent(new Event('load')); await new Promise((r) => setTimeout(r, 30)) })
  expect(result.current).toBe(false)
  expect(probe).not.toHaveBeenCalled()
})
