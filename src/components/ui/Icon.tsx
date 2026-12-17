import type { IconName } from './SvgSprite'

export type { IconName }

/**
 * Icon (Bootstrap Icons, MIT; Fiverr as an "fi" glyph) drawn from the page sprite. Every icon is drawn on a 16×16
 * grid (sprite.test.tsx checks this). Decorative unless `label` is given.
 */
export function Icon({ name, className = 'size-4', label }: { name: IconName; className?: string; label?: string }) {
  return (
    <span className={`inline-block shrink-0 ${className}`} role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <svg width="100%" height="100%" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
        <use href={`#icon-${name}`} />
      </svg>
    </span>
  )
}
