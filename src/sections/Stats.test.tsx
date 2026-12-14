import { render, screen } from '@testing-library/react'
import { media } from '../test/setup'
import { stats } from '../content'
import { Stats } from './Stats'

it('shows the final stat values immediately under reduced motion', async () => {
  media.reducedMotion = true
  render(<Stats />)
  for (const v of ['300K+', '5+', '100K+', '100+']) expect(await screen.findByText(v)).toBeInTheDocument()
  for (const s of stats) expect(screen.getByText(s.label)).toBeInTheDocument()
})
