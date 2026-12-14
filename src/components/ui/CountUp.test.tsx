import { render, screen, waitFor } from '@testing-library/react'
import { vi } from 'vitest'

vi.mock('motion/react', async (orig) => ({ ...(await orig<typeof import('motion/react')>()), useInView: () => true }))

import { CountUp } from './CountUp'

it('counts up through intermediate values and finishes on the target', async () => {
  const seen = new Set<string>()
  const { container } = render(<CountUp to={300} suffix="K+" duration={0.3} />)
  const obs = new MutationObserver(() => seen.add(container.textContent ?? ''))
  obs.observe(container, { subtree: true, characterData: true, childList: true })
  await waitFor(() => expect(screen.getByText('300K+')).toBeInTheDocument(), { timeout: 2000 })
  await new Promise((r) => setTimeout(r, 400))
  obs.disconnect()
  expect([...seen].some((t) => t !== '300K+')).toBe(true)
  expect(container.textContent).toBe('300K+')
})
