import { IconSymbols } from './Icon'
import { LogoSymbols } from './TechLogo'

/**
 * Hidden sprite with every logo and icon drawing, written into the page once. Icons elsewhere point at it with
 * <use href="#…">, so a logo shown in the hero, the sphere and three case studies is not repeated in the HTML.
 */
export function SvgSprite() {
  return (
    <svg aria-hidden="true" focusable="false" width="0" height="0" style={{ position: 'absolute', width: 0, height: 0, overflow: 'hidden' }}>
      <defs>
        <LogoSymbols />
        <IconSymbols />
      </defs>
    </svg>
  )
}
