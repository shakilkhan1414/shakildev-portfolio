import { heroSceneSettings } from './sceneSettings'

it('gives desktop windows the full particle orb at up to 1.5x resolution', () => {
  expect(heroSceneSettings(1440)).toEqual({ count: 5200, size: 4.2, dpr: [1, 1.5], powerPreference: 'high-performance' })
})

it('gives narrow windows fewer, larger particles at 1x resolution without asking for the high-power GPU', () => {
  expect(heroSceneSettings(700)).toEqual({ count: 1600, size: 5, dpr: [1, 1], powerPreference: 'default' })
})
