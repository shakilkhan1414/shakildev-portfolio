import { act } from '@testing-library/react'
import { hydrateRoot } from 'react-dom/client'
import { renderToString } from 'react-dom/server'
import { afterEach, vi } from 'vitest'
import { Footer } from './Footer'

afterEach(() => vi.useRealTimers())

it('shows the current year even when the page was prerendered in an earlier year', async () => {
  vi.useFakeTimers({ toFake: ['Date'] })
  vi.setSystemTime(new Date('2026-12-17'))
  const html = renderToString(<Footer />)
  vi.setSystemTime(new Date('2031-03-01'))
  const el = document.createElement('div')
  el.innerHTML = html
  document.body.appendChild(el)
  await act(async () => void hydrateRoot(el, <Footer />))
  expect(el.textContent).toContain('© 2031')
  el.remove()
})

it('credits React and WebGL (the orb no longer uses three.js)', () => {
  expect(renderToString(<Footer />)).toContain('Built with React, WebGL')
})
