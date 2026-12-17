import { render, screen } from '@testing-library/react'
import { vi } from 'vitest'
import { skills } from '../content'

const state = vi.hoisted(() => ({ sphere: false }))
vi.mock('../hooks/useCanRender3D', async (orig) => ({
  ...(await orig<typeof import('../hooks/useCanRender3D')>()),
  useCanRender3D: () => state.sphere,
}))

import { TechStack } from './TechStack'

it('renders every skill in grouped lists when the sphere is off', () => {
  render(<TechStack />)
  for (const g of skills) {
    expect(screen.getByRole('heading', { level: 3, name: g.group })).toBeInTheDocument()
    for (const item of g.items) expect(screen.getAllByText(item).length).toBeGreaterThan(0)
  }
  expect(screen.queryByTestId('tech-sphere')).toBeNull()
})

it('adds the interactive sphere when allowed', () => {
  state.sphere = true
  render(<TechStack />)
  expect(screen.getByTestId('tech-sphere')).toBeInTheDocument()
})

describe('on small screens', () => {
  beforeEach(() => {
    state.sphere = true
  })

  it('does not hide the sphere behind a desktop-only breakpoint', () => {
    render(<TechStack />)
    let el: HTMLElement | null = screen.getByTestId('tech-sphere')
    while (el) {
      expect(el.className).not.toMatch(/(^|\s)hidden(\s|$)/)
      el = el.parentElement
    }
  })

  it('shows the drag hint on every screen size', () => {
    render(<TechStack />)
    const hint = screen.getByText(/drag the sphere to spin it/i)
    expect(hint.className).not.toMatch(/(^|\s)hidden(\s|$)/)
  })

  it('lets vertical swipes scroll the page instead of blocking all touch', () => {
    render(<TechStack />)
    const sphere = screen.getByTestId('tech-sphere')
    expect(sphere.className).toContain('touch-pan-y')
    expect(sphere.className).not.toContain('touch-none')
  })

  it('shows logos only on phones, with names from the small breakpoint up', () => {
    render(<TechStack />)
    const sphere = screen.getByTestId('tech-sphere')
    const labels = sphere.querySelectorAll('li > span:last-child')
    expect(labels.length).toBeGreaterThan(0)
    labels.forEach((l) => expect(l.className).toMatch(/\bhidden\b.*\bsm:inline\b/))
  })
})

describe('sphere rendering cost', () => {
  beforeEach(() => {
    state.sphere = true
  })

  it('draws chips as plain panels (no per-chip glass blur or GPU layer hint)', () => {
    render(<TechStack />)
    screen.getByTestId('tech-sphere').querySelectorAll('li').forEach((li) => {
      expect(li.className).not.toMatch(/\bglass\b/)
      expect(li.className).not.toMatch(/will-change/)
    })
  })

  it('moves chips with 2D transforms and opacity only, never a per-frame blur', () => {
    let calls = 0
    const raf = vi.spyOn(window, 'requestAnimationFrame').mockImplementation((cb) => {
      if (calls++ === 0) cb(0)
      return calls
    })
    render(<TechStack />)
    const li = screen.getByTestId('tech-sphere').querySelector('li')!
    expect(li.style.transform).toMatch(/translate\(/)
    expect(li.style.transform).not.toMatch(/translate3d/)
    expect(li.style.filter).toBe('')
    raf.mockRestore()
  })
})
