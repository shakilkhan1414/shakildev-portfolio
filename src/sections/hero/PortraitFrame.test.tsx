import { render, screen } from '@testing-library/react'
import { media } from '../../test/setup'
import { PortraitFrame } from './PortraitFrame'

const all = (c: HTMLElement) => [c, ...c.querySelectorAll<HTMLElement>('*')]

it('renders flat on touch devices: no perspective, preserve-3d or translateZ layers', () => {
  const { container } = render(<PortraitFrame />)
  expect(screen.getByRole('img', { name: /portrait of md shakil khan/i })).toBeInTheDocument()
  for (const el of all(container)) {
    expect(el.getAttribute('class') ?? '').not.toMatch(/perspective/)
    expect(el.style.transformStyle).not.toBe('preserve-3d')
    expect(el.style.transform).not.toMatch(/translateZ/)
  }
})

it('keeps the 3D tilt and pop-out depth on mouse/trackpad devices', () => {
  media.finePointer = true
  const { container } = render(<PortraitFrame />)
  expect(all(container).some((el) => el.style.transformStyle === 'preserve-3d')).toBe(true)
  expect(all(container).some((el) => /translateZ/.test(el.style.transform))).toBe(true)
})

it('does not float the tech chips on touch devices', () => {
  const { container } = render(<PortraitFrame />)
  container.querySelectorAll<HTMLElement>('[data-chip]').forEach((c) => expect(c.style.transform).toBe(''))
})

it('declares the width the portrait really takes (122% of the frame), matching the preload in index.html', async () => {
  const { PORTRAIT_SIZES } = await import('./PortraitFrame')
  const { container } = render(<PortraitFrame />)
  expect(container.querySelector('img')).toHaveAttribute('sizes', PORTRAIT_SIZES)
  // frame is 78vw (max 440px) → image 95vw (max 537px); landscape phones: min(32vw,72vh) → ~39vw
  expect(PORTRAIT_SIZES).toBe('(orientation: landscape) and (max-height: 520px) 39vw, (min-width: 564px) 537px, 95vw')
  const { readFileSync } = await import('node:fs')
  expect(readFileSync('index.html', 'utf8')).toContain(`imagesizes="${PORTRAIT_SIZES}"`)
})
