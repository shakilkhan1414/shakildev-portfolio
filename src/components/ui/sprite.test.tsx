import { render } from '@testing-library/react'
import { renderToString } from 'react-dom/server'
import * as simpleIcons from 'simple-icons'
import { siLaravel, siReact } from 'simple-icons'
import github from 'bootstrap-icons/icons/github.svg?raw'
import App from '../../App'
import { renderSprite } from '../../entry-server'
import { Icon } from './Icon'
import { logoHex, TechLogo } from './TechLogo'

const count = (s: string, part: string) => s.split(part).length - 1
const githubPath = github.match(/ d="([^"]{40})/)![1]

it('writes each logo and icon drawing into the page sprite once', () => {
  const sprite = renderSprite()
  expect(count(sprite, siLaravel.path)).toBe(1)
  expect(count(sprite, siReact.path)).toBe(1)
  expect(count(sprite, githubPath)).toBe(1)
  expect(sprite).toContain('id="logo-spring-boot"')
  expect(sprite).toContain('id="icon-fiverr"')
})

it('keeps the drawings out of the app itself, which only points at the sprite', () => {
  const html = renderToString(<App />)
  expect(html).not.toContain(siLaravel.path)
  expect(html).not.toContain(githubPath)
  expect(count(html, 'href="#logo-laravel"')).toBeGreaterThan(1)
})

it('has a brand colour for every logo in the sprite, matching Simple Icons', () => {
  const sprite = renderSprite()
  const ids = [...sprite.matchAll(/id="(logo-[^"]+)"/g)].map((m) => m[1])
  expect(ids).toHaveLength(Object.keys(logoHex).length)
  const all = Object.values(simpleIcons) as { path?: string; hex?: string }[]
  for (const [name, hex] of Object.entries(logoHex)) {
    const { container } = render(<TechLogo name={name} />)
    const id = container.querySelector('use')!.getAttribute('href')!.slice(1)
    expect(ids).toContain(id)
    const path = sprite.match(new RegExp(`id="${id}"[^>]*><path d="([^"]+)"`))![1]
    expect(all.find((i) => i.path === path)?.hex, name).toBe(hex)
  }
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

it('gives every icon in the sprite the 16×16 box the icon frame assumes', () => {
  const boxes = [...renderSprite().matchAll(/id="icon-[^"]+" viewBox="([^"]+)"/g)].map((m) => m[1])
  expect(boxes.length).toBeGreaterThan(10)
  expect(new Set(boxes)).toEqual(new Set(['0 0 16 16']))
})
