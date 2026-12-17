import '@testing-library/jest-dom/vitest'
import { afterEach, vi } from 'vitest'
import { cleanup } from '@testing-library/react'

afterEach(() => cleanup())

/** Tests can flip these to simulate prefers-reduced-motion and a mouse/trackpad (hover + fine pointer) device. */
export const media = { reducedMotion: false, finePointer: false }

Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: vi.fn((query: string) => ({
    matches: query.includes('prefers-reduced-motion') ? media.reducedMotion : query.includes('pointer: fine') ? media.finePointer : false,
    media: query,
    onchange: null,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
})

class IO {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() { return [] }
}
Object.defineProperty(window, 'IntersectionObserver', { writable: true, value: IO })
Object.defineProperty(globalThis, 'IntersectionObserver', { writable: true, value: IO })
window.scrollTo = vi.fn() as unknown as typeof window.scrollTo
afterEach(() => {
  media.reducedMotion = false
  media.finePointer = false
})

class RO {
  observe() {}
  unobserve() {}
  disconnect() {}
}
Object.defineProperty(globalThis, 'ResizeObserver', { writable: true, value: RO })
