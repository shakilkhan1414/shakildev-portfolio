/** Idle motion of the tech sphere, per 60 fps frame. Pure, so it can be tested. */
export type SphereState = { ax: number; ay: number; vx: number; vy: number }

/** Spin speeds the sphere settles back to after a drag. */
export const IDLE = { vx: 0.0012, vy: 0.0035 } as const
const MAX_TILT = 1.2

export function idleStep({ ax, ay, vx, vy }: SphereState): SphereState {
  ay += vy
  ax = Math.max(-MAX_TILT, Math.min(MAX_TILT, ax + vx * Math.sin(ay * 0.5)))
  // Both spins ease back to idle; without this a flick left the sphere tumbling end over end forever.
  vy += (IDLE.vy - vy) * 0.02
  vx += (IDLE.vx - vx) * 0.02
  return { ax, ay, vx, vy }
}

/** Chip opacity by depth (0 back, 1 front). The floor keeps back labels at ≥ 4.5:1 contrast on this background. */
export const chipOpacity = (depth: number) => 0.55 + depth * 0.45
