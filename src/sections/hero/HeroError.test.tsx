import { render, screen } from '@testing-library/react'
import { vi } from 'vitest'
import { media } from '../../test/setup'

const calls = vi.hoisted(() => ({ n: 0 }))

vi.mock('../../hooks/useCanRender3D', async (orig) => ({
  ...(await orig<typeof import('../../hooks/useCanRender3D')>()),
  useDeferred3D: () => true,
}))
vi.mock('./HeroScene', () => ({
  default: () => {
    calls.n++
    throw new Error('WebGL context could not be created')
  },
}))

import { Hero } from './Hero'

it('keeps the hero on screen when the 3D scene fails to load or render', async () => {
  vi.spyOn(console, 'error').mockImplementation(() => {})
  media.finePointer = true
  render(<Hero />)
  await vi.waitFor(() => expect(calls.n).toBeGreaterThan(0))
  await new Promise((r) => setTimeout(r, 50))
  await new Promise((r) => setTimeout(r, 300))
  expect(document.body.innerHTML.length).toBeGreaterThan(500)
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('MD Shakil Khan')
})
