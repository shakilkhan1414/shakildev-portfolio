import { heroSceneSettings } from './sceneSettings'

it('gives desktops the full particle orb at up to 1.5x resolution', () => {
  expect(heroSceneSettings({ width: 1440, coarse: false })).toEqual({ count: 5200, size: 4.2, dpr: [1, 1.5], powerPreference: 'high-performance' })
})

it('gives phones fewer, larger particles at 1x resolution without asking for the high-power GPU', () => {
  expect(heroSceneSettings({ width: 390, coarse: true })).toEqual({ count: 1600, size: 5, dpr: [1, 1], powerPreference: 'default' })
})

it('treats a wide touch tablet (iPad) as a light device too', () => {
  const s = heroSceneSettings({ width: 1024, coarse: true })
  expect(s.dpr).toEqual([1, 1])
  expect(s.powerPreference).toBe('default')
  expect(s.count).toBeLessThan(5200)
})
