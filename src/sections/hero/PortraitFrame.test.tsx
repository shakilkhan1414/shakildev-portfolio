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

const chipEls = (c: HTMLElement) => [...c.querySelectorAll<HTMLElement>('[data-chip]')]

it('on touch screens, leaves the chips to the CSS drift (no inline transforms), each at a different point of it', () => {
  const { container } = render(<PortraitFrame />)
  const chips = chipEls(container)
  chips.forEach((c) => {
    expect(c.style.transform).toBe('')
    expect(c.getAttribute('class')).toMatch(/\bportrait-chip\b/)
  })
  expect(new Set(chips.map((c) => c.style.animationDelay)).size).toBe(chips.length)
  expect(container.querySelector('.portrait-ring')).not.toBeNull()
})

it('shows all six chips on phones too, as on desktop', () => {
  const { container } = render(<PortraitFrame />)
  const onPhones = chipEls(container).filter((c) => !/(^|\s)hidden(\s|$)/.test(c.getAttribute('class') ?? ''))
  expect(onPhones.map((c) => c.textContent)).toEqual(['Laravel', 'React', 'Next.js', 'TypeScript', 'Spring Boot', 'Flutter'])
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
