import { act, render, screen } from '@testing-library/react'
import { beforeEach, vi } from 'vitest'
import { media } from '../../test/setup'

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

it('greets with a capitalised "Hello world" and paints the full name with the animated gradient', () => {
  render(<Hero />)
  expect(screen.getByText(/Hello world, I'm/)).toBeInTheDocument()
  expect(screen.queryByText(/hello world, I'm/)).toBeNull()
  const name = screen.getByRole('heading', { level: 1 }).querySelector('.text-gradient-animated')
  expect(name).toHaveTextContent('MD Shakil Khan')
})

it('labels each floating tech chip with its logo', () => {
  const { container } = render(<Hero />)
  const chips = container.querySelectorAll('[data-chip]')
  expect(chips.length).toBeGreaterThanOrEqual(4)
  chips.forEach((c) => expect(c.querySelector('svg')).not.toBeNull())
})

it('lazy-loads the 3D scene on a mouse/trackpad device that can render it', async () => {
  state.can3D = true
  media.finePointer = true
  render(<Hero />)
  expect(await screen.findByTestId('hero-scene')).toBeInTheDocument()
  expect(state.sceneLoaded).toBe(1)
})

it('links Facebook alongside the other social profiles', () => {
  render(<Hero />)
  expect(screen.getByRole('link', { name: /facebook/i })).toHaveAttribute('href', 'https://www.facebook.com/shakil.khan.1414/')
})

it('never loads the 3D scene on touch devices, even when WebGL is available (the static glow stays)', async () => {
  state.can3D = true
  render(<Hero />)
  await new Promise((r) => setTimeout(r, 50))
  expect(screen.queryByTestId('hero-scene')).toBeNull()
})

it('pauses the hero animations while it is scrolled out of view, and resumes when it returns', async () => {
  const { controllableIO } = await import('../../test/io')
  const io = controllableIO()
  try {
    const { container } = render(<Hero />)
    const section = container.querySelector('section#top')!
    expect(section).not.toHaveAttribute('data-paused')
    await vi.waitFor(() => expect(io.observed()).toContain(section))
    act(() => io.show(section, false))
    expect(section).toHaveAttribute('data-paused')
    act(() => io.show(section, true))
    expect(section).not.toHaveAttribute('data-paused')
  } finally {
    io.restore()
  }
})
