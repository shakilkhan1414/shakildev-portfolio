import { render } from '@testing-library/react'
import { media } from '../../test/setup'
import { TiltCard } from './TiltCard'

const has3D = (c: HTMLElement) =>
  [c, ...c.querySelectorAll<HTMLElement>('*')].some(
    (el) => el.style.transformStyle === 'preserve-3d' || /perspective/.test(el.getAttribute('class') ?? ''),
  )

it('renders flat on touch devices: no perspective or 3D layer for a tilt that cannot happen', () => {
  const { container } = render(<TiltCard><p>card</p></TiltCard>)
  expect(container).toHaveTextContent('card')
  expect(has3D(container)).toBe(false)
})

it('tilts in 3D on mouse/trackpad devices', () => {
  media.finePointer = true
  const { container } = render(<TiltCard><p>card</p></TiltCard>)
  expect(has3D(container)).toBe(true)
})
