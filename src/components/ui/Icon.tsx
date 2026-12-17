import arrowUpRight from 'bootstrap-icons/icons/arrow-up-right.svg?raw'
import code from 'bootstrap-icons/icons/code-slash.svg?raw'
import download from 'bootstrap-icons/icons/download.svg?raw'
import mail from 'bootstrap-icons/icons/envelope-at.svg?raw'
import external from 'bootstrap-icons/icons/box-arrow-up-right.svg?raw'
import facebook from 'bootstrap-icons/icons/facebook.svg?raw'
import geo from 'bootstrap-icons/icons/geo-alt.svg?raw'
import github from 'bootstrap-icons/icons/github.svg?raw'
import linkedin from 'bootstrap-icons/icons/linkedin.svg?raw'
import menu from 'bootstrap-icons/icons/list.svg?raw'
import phone from 'bootstrap-icons/icons/telephone.svg?raw'
import send from 'bootstrap-icons/icons/send.svg?raw'
import stars from 'bootstrap-icons/icons/stars.svg?raw'
import whatsapp from 'bootstrap-icons/icons/whatsapp.svg?raw'
import close from 'bootstrap-icons/icons/x-lg.svg?raw'
const fiverr = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor"><text x="8" y="13.6" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" font-weight="800" letter-spacing="-.6">fi</text></svg>`

const icons = { arrowUpRight, code, download, mail, external, facebook, geo, github, linkedin, menu, phone, send, stars, whatsapp, close, fiverr }
export type IconName = keyof typeof icons

const parsed = Object.fromEntries(
  Object.entries(icons).map(([name, svg]) => [
    name,
    { viewBox: svg.match(/viewBox="([^"]+)"/)?.[1] ?? '0 0 16 16', inner: svg.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '') },
  ]),
) as Record<IconName, { viewBox: string; inner: string }>

/** Every icon drawing once, as <symbol>s for the page sprite (see SvgSprite). */
export function IconSymbols() {
  return (
    <>
      {(Object.keys(parsed) as IconName[]).map((name) => (
        <symbol key={name} id={`icon-${name}`} viewBox={parsed[name].viewBox} dangerouslySetInnerHTML={{ __html: parsed[name].inner }} />
      ))}
    </>
  )
}

/** Icon (Bootstrap Icons, MIT; Fiverr as an "fi" glyph) drawn from the page sprite. Decorative unless `label` is given. */
export function Icon({ name, className = 'size-4', label }: { name: IconName; className?: string; label?: string }) {
  return (
    <span className={`inline-block shrink-0 ${className}`} role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <svg width="100%" height="100%" viewBox={parsed[name].viewBox} fill="currentColor" aria-hidden="true">
        <use href={`#icon-${name}`} />
      </svg>
    </span>
  )
}
