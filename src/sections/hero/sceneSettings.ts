type HeroSceneSettings = {
  count: number
  size: number
  dpr: [number, number]
  powerPreference: 'default' | 'high-performance'
}

/**
 * How heavy the hero's WebGL particle orb may be. It only loads on mouse/trackpad devices (see Hero); a narrow
 * window there gets fewer, larger particles at 1x resolution, which look the same at that size.
 */
export function heroSceneSettings(width: number): HeroSceneSettings {
  return width < 768
    ? { count: 1600, size: 5, dpr: [1, 1], powerPreference: 'default' }
    : { count: 5200, size: 4.2, dpr: [1, 1.5], powerPreference: 'high-performance' }
}

export function currentHeroSceneSettings(): HeroSceneSettings {
  return heroSceneSettings(typeof window === 'undefined' ? 1440 : window.innerWidth)
}
