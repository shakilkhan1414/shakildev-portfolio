import { render, screen } from '@testing-library/react'
import { beforeEach, vi } from 'vitest'

const state = vi.hoisted(() => ({ can3D: false, sceneLoaded: 0 }))

vi.mock('../../hooks/useCanRender3D', async (orig) => ({
  ...(await orig<typeof import('../../hooks/useCanRender3D')>()),
  useCanRender3D: () => state.can3D,
  useDeferred3D: () => state.can3D,
}))
vi.mock('./HeroScene', () => {
  state.sceneLoaded++
  return { default: () => <div data-testid="hero-scene" /> }
})

import { Hero } from './Hero'

beforeEach(() => {
  state.can3D = false
})

it('shows name, CTAs and portrait without loading the 3D scene when 3D is not allowed', () => {
  render(<Hero />)
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('MD Shakil Khan')
  expect(screen.getByRole('link', { name: /view my work/i })).toHaveAttribute('href', '#work')
  expect(screen.getByRole('link', { name: /contact/i })).toHaveAttribute('href', '#contact')
  expect(screen.getByRole('link', { name: /download cv/i })).toHaveAttribute('href', '/cv/MD_Shakil_Khan_CV.pdf')
  expect(screen.getByRole('img', { name: /portrait of md shakil khan/i })).toBeInTheDocument()
  expect(screen.getByText('Open to remote & relocation')).toBeInTheDocument()
  expect(state.sceneLoaded).toBe(0)
  expect(screen.queryByTestId('hero-scene')).toBeNull()
})

it('lazy-loads the 3D scene when the device can render it', async () => {
  state.can3D = true
  render(<Hero />)
  expect(await screen.findByTestId('hero-scene')).toBeInTheDocument()
  expect(state.sceneLoaded).toBe(1)
})
