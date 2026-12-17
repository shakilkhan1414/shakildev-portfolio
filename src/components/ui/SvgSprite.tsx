import arrowUp from 'bootstrap-icons/icons/arrow-up.svg?raw'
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
import {
  siClaude, siCss, siDart, siDocker, siFirebase, siFlutter, siGit, siGithub, siHtml5, siJavascript, siJsonwebtokens,
  siLaravel, siLinux, siMongodb, siMysql, siNextdotjs, siOllama, siOpenjdk, siPhp, siPostgresql, siPostman, siReact,
  siRedis, siSpringboot, siTailwindcss, siTypescript, siVuedotjs, siWordpress, siBootstrap,
} from 'simple-icons'
import { logoId } from './TechLogo'

/*
 * The drawings behind every logo and icon. This module is only used at build time (entry-server.tsx writes the
 * sprite into the page HTML) and in dev, so none of these paths end up in the JavaScript visitors download.
 */

const fiverr = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor"><text x="8" y="13.6" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" font-weight="800" letter-spacing="-.6">fi</text></svg>`

const icons = { arrowUp, arrowUpRight, code, download, mail, external, facebook, geo, github, linkedin, menu, phone, send, stars, whatsapp, close, fiverr }
export type IconName = keyof typeof icons

// Named imports keep the build small (the package has 3000+ icons). Brand colours live in TechLogo's logoHex.
const logos: Record<string, { path: string }> = {
  Laravel: siLaravel, PHP: siPhp, 'Spring Boot': siSpringboot, Java: siOpenjdk, JWT: siJsonwebtokens,
  React: siReact, 'Next.js': siNextdotjs, 'Vue.js': siVuedotjs, TypeScript: siTypescript, JavaScript: siJavascript,
  'Tailwind CSS': siTailwindcss, Bootstrap: siBootstrap, HTML5: siHtml5, CSS3: siCss, Flutter: siFlutter, Dart: siDart,
  Firebase: siFirebase, MySQL: siMysql, PostgreSQL: siPostgresql, MongoDB: siMongodb, Redis: siRedis, Docker: siDocker,
  Linux: siLinux, Git: siGit, GitHub: siGithub, Postman: siPostman, WordPress: siWordpress, 'Claude Code': siClaude, Ollama: siOllama,
}

const viewBox = (svg: string) => svg.match(/viewBox="([^"]+)"/)?.[1] ?? '0 0 16 16'
const inner = (svg: string) => svg.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '')

/**
 * Hidden sprite with every logo and icon drawing, written into the page once. Icons elsewhere point at it with
 * <use href="#…">, so a logo shown in the hero, the sphere and three case studies is not repeated in the HTML.
 */
export function SvgSprite() {
  return (
    <svg aria-hidden="true" focusable="false" width="0" height="0" style={{ position: 'absolute', width: 0, height: 0, overflow: 'hidden' }}>
      <defs>
        {Object.entries(logos).map(([name, icon]) => (
          <symbol key={name} id={logoId(name)} viewBox="0 0 24 24">
            <path d={icon.path} />
          </symbol>
        ))}
        {(Object.keys(icons) as IconName[]).map((name) => (
          <symbol key={name} id={`icon-${name}`} viewBox={viewBox(icons[name])} dangerouslySetInnerHTML={{ __html: inner(icons[name]) }} />
        ))}
      </defs>
    </svg>
  )
}
