export type HeroSceneSettings = {
  count: number
  size: number
  dpr: [number, number]
  powerPreference: 'default' | 'high-performance'
}

/**
 * How heavy the hero's WebGL particle orb may be on this device.
 * Touch devices (phones, iPads) and small screens get fewer, larger particles at 1x resolution: the orb looks the
 * same at that size, and it keeps GPU memory low so iOS Safari has enough left to paint the rest of the page.
 */
export function heroSceneSettings({ width, coarse }: { width: number; coarse: boolean }): HeroSceneSettings {
  const light = coarse || width < 768
  return light
    ? { count: 1600, size: 5, dpr: [1, 1], powerPreference: 'default' }
    : { count: 5200, size: 4.2, dpr: [1, 1.5], powerPreference: 'high-performance' }
}

export function currentHeroSceneSettings(): HeroSceneSettings {
  if (typeof window === 'undefined') return heroSceneSettings({ width: 1440, coarse: false })
  return heroSceneSettings({ width: window.innerWidth, coarse: window.matchMedia('(pointer: coarse)').matches })
}
