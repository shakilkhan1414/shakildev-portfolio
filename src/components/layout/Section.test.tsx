import { render, screen } from '@testing-library/react'
import { Section } from './Section'

/** Tailwind spacing scale: n -> n * 4px */
const px = (cls: string, prefix: string) => Number(cls.split(' ').find((c) => c.startsWith(prefix))?.slice(prefix.length) ?? NaN) * 4

it('keeps the gap between sections compact on phones (<= 80px) and desktops (<= 112px)', () => {
  render(<Section id="x" title="Title">body</Section>)
  const cls = screen.getByText('body').closest('section')!.className
  expect(px(cls, 'py-') * 2).toBeLessThanOrEqual(80)
  expect(px(cls, 'md:py-') * 2).toBeLessThanOrEqual(112)
})

it('keeps the heading close to its content', () => {
  render(<Section id="y" title="Heading">body</Section>)
  const cls = screen.getByRole('heading', { name: 'Heading' }).parentElement!.className
  expect(px(cls, 'mb-')).toBeLessThanOrEqual(32)
  expect(px(cls, 'md:mb-')).toBeLessThanOrEqual(40)
})
