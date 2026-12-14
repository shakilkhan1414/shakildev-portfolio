// Generates favicon set, web manifest and the Open Graph image from the SVG logo.
// Usage: node scripts/brand.mjs
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import pngToIco from 'png-to-ico'
import sharp from 'sharp'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const pub = (f) => join(root, 'public', f)
const favicon = readFileSync(pub('favicon.svg'))
const mark = readFileSync(pub('brand/logo-mark.svg'))
const png = (svg, size) => sharp(svg, { density: 900 }).resize(size, size).png().toBuffer()

for (const [file, size] of [['apple-touch-icon.png', 180], ['icon-192.png', 192], ['icon-512.png', 512]]) {
  writeFileSync(pub(file), await png(favicon, size))
}
writeFileSync(pub('favicon.ico'), await pngToIco(await Promise.all([16, 32, 48].map((s) => png(favicon, s)))))

writeFileSync(
  pub('site.webmanifest'),
  JSON.stringify(
    {
      name: 'MD Shakil Khan · Full-Stack Software Engineer',
      short_name: 'Shakil',
      icons: [
        { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
        { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
      ],
      theme_color: '#05070f',
      background_color: '#05070f',
      display: 'standalone',
    },
    null,
    2,
  ) + '\n',
)

// Open Graph image 1200x630: grid background, glow, logo, name, role, proof line, portrait.
const W = 1200
const H = 630
const bg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <radialGradient id="a" cx="78%" cy="40%" r="55%"><stop offset="0" stop-color="#1b3a6b" stop-opacity=".9"/><stop offset="1" stop-color="#05070f" stop-opacity="0"/></radialGradient>
    <radialGradient id="b" cx="8%" cy="100%" r="50%"><stop offset="0" stop-color="#6d28d9" stop-opacity=".45"/><stop offset="1" stop-color="#05070f" stop-opacity="0"/></radialGradient>
    <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse"><path d="M48 0H0V48" fill="none" stroke="#94a3b8" stroke-opacity=".08"/></pattern>
    <linearGradient id="t" x1="0" x2="1"><stop offset="0" stop-color="#22d3ee"/><stop offset=".55" stop-color="#a78bfa"/><stop offset="1" stop-color="#f472b6"/></linearGradient>
  </defs>
  <rect width="100%" height="100%" fill="#05070f"/>
  <rect width="100%" height="100%" fill="url(#grid)"/>
  <rect width="100%" height="100%" fill="url(#a)"/>
  <rect width="100%" height="100%" fill="url(#b)"/>
  <circle cx="930" cy="300" r="250" fill="none" stroke="url(#t)" stroke-opacity=".35" stroke-width="2"/>
  <circle cx="930" cy="300" r="282" fill="none" stroke="#22d3ee" stroke-opacity=".12" stroke-width="1" stroke-dasharray="4 10"/>
  <g font-family="Segoe UI, Arial, sans-serif">
    <text x="150" y="104" fill="#e6edf7" font-size="30" font-weight="600">shakil<tspan fill="url(#t)">dev</tspan></text>
    <text x="72" y="270" fill="#e6edf7" font-size="74" font-weight="700" letter-spacing="-2">MD Shakil Khan</text>
    <text x="72" y="336" fill="url(#t)" font-size="40" font-weight="600">Full-Stack Software Engineer</text>
    <text x="72" y="400" fill="#94a3b8" font-size="26">Laravel · Spring Boot · React · Next.js · Flutter</text>
    <rect x="72" y="458" width="424" height="56" rx="28" fill="#0a0f1f" stroke="#22d3ee" stroke-opacity=".5"/>
    <circle cx="102" cy="486" r="7" fill="#4ade80"/>
    <text x="122" y="495" fill="#e6edf7" font-size="24">300K+ users · 5+ years · Remote</text>
    <text x="72" y="580" fill="#94a3b8" font-size="22">shakildev.com</text>
  </g>
</svg>`
const portrait = await sharp(join(root, 'assets/portrait-cutout-1200.png')).resize({ height: 560 }).toBuffer()
const pm = await sharp(portrait).metadata()
const logo = await png(mark, 64)
const composed = await sharp(Buffer.from(bg))
  .composite([
    { input: logo, left: 72, top: 60 },
    { input: portrait, left: Math.round(930 - pm.width / 2), top: H - pm.height },
  ])
  .png()
  .toBuffer()
await sharp(composed).toFile(pub('og.png'))
console.log('brand: favicon.ico, apple-touch-icon.png, icon-192/512.png, site.webmanifest, og.png')
