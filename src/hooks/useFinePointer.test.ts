import { renderHook } from '@testing-library/react'
import { media } from '../test/setup'
import { FINE_POINTER_QUERY, useFinePointer } from './useFinePointer'

it('uses the same media query as the CSS `fine` variant', () => {
  expect(FINE_POINTER_QUERY).toBe('(hover: hover) and (pointer: fine)')
})

it('is false on touch devices (phones, tablets)', () => {
  const { result } = renderHook(() => useFinePointer())
  expect(result.current).toBe(false)
})

it('is true on mouse/trackpad devices', () => {
  media.finePointer = true
  const { result } = renderHook(() => useFinePointer())
  expect(result.current).toBe(true)
})
