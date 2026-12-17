import { act, renderHook } from '@testing-library/react'
import { afterEach } from 'vitest'
import { controllableIO } from '../test/io'
import { useScrollSpy } from './useScrollSpy'

let io: ReturnType<typeof controllableIO>
afterEach(() => {
  io.restore()
  document.body.innerHTML = ''
})

function page() {
  document.body.innerHTML = '<main><section id="top"></section><section id="about"></section><section id="clients"></section></main>'
  return (id: string) => document.getElementById(id)!
}

it('watches every section on the page, not only the ones in the menu', () => {
  io = controllableIO()
  page()
  renderHook(() => useScrollSpy())
  expect(io.observed().map((e) => e.id).sort()).toEqual(['about', 'clients', 'top'])
})

it('moves off a menu item when a section without one (Clients, Fiverr, the hero) is in view', () => {
  io = controllableIO()
  const el = page()
  const { result } = renderHook(() => useScrollSpy())
  act(() => io.show(el('about'), true))
  expect(result.current).toBe('about')
  act(() => {
    io.show(el('about'), false)
    io.show(el('clients'), true)
  })
  expect(result.current).toBe('clients')
})
