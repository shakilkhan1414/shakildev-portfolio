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
