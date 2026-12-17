import { render } from '@testing-library/react'
import { renderToString } from 'react-dom/server'
import { siLaravel, siReact } from 'simple-icons'
import github from 'bootstrap-icons/icons/github.svg?raw'
import App from '../../App'
import { Icon } from './Icon'
import { TechLogo } from './TechLogo'

const count = (s: string, part: string) => s.split(part).length - 1
const githubPath = github.match(/ d="([^"]{40})/)![1]

it('writes each logo and icon drawing into the page once, however often it is shown', () => {
  const html = renderToString(<App />)
  expect(count(html, siLaravel.path)).toBe(1)
  expect(count(html, siReact.path)).toBe(1)
  expect(count(html, githubPath)).toBe(1)
  expect(count(html, 'href="#logo-laravel"')).toBeGreaterThan(1)
})

it('draws a tech logo by reference to the shared sprite, in its brand colour', () => {
  const { container } = render(<TechLogo name="Laravel" />)
  const svg = container.querySelector('svg')!
  expect(svg.querySelector('use')).toHaveAttribute('href', '#logo-laravel')
  expect(svg.querySelector('path')).toBeNull()
  expect(svg).toHaveAttribute('fill', `#${siLaravel.hex}`)
})

it('draws an icon by reference too, keeping its accessible label', () => {
  const { container } = render(<Icon name="github" label="GitHub" />)
  expect(container.querySelector('[role="img"]')).toHaveAttribute('aria-label', 'GitHub')
  expect(container.querySelector('use')).toHaveAttribute('href', '#icon-github')
})
