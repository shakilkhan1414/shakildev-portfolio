// Cuts the portrait out of its background (locally, no upload) and grades it to match the site palette.
// Usage: node scripts/portrait.mjs   (the original photo is never modified)
import { existsSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { removeBackground } from '@imgly/background-removal-node'
import sharp from 'sharp'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const SRC = 'D:/career-claude/portfolio/wp-content/uploads/2026/07/shakil_khan_19.png'
const out = (f) => join(root, 'public/img/portrait', f)

// The original photo came from the old WordPress site, which now lives in the private portfolio-wordpress repo.
// Without it, keep the portrait images already in public/img/portrait.
if (!existsSync(SRC)) {
  console.log(`skipped portrait: ${SRC} not found (existing images in public/img/portrait kept)`)
  process.exit(0)
}
mkdirSync(join(root, 'public/img/portrait'), { recursive: true })

const blob = await removeBackground(pathToFileURL(SRC).href, { model: 'medium', output: { format: 'image/png', quality: 1 } })
const rawCut = Buffer.from(await blob.arrayBuffer())

// The model leaves parts of the jacket semi-transparent. Make the body (lower part) solid, keep hair edges soft.
async function solidifyBody(png) {
  const { data, info } = await sharp(png).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
  const { width, height, channels } = info
  const start = Math.round(height * 0.42)
  for (let y = start; y < height; y++) {
    const k = Math.min(1, (y - start) / (height * 0.08)) // blend in over a short band
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * channels + 3
      const a = data[i]
      const hard = a < 24 ? 0 : a > 96 ? 255 : Math.round(((a - 24) / 72) * 255)
      data[i] = Math.round(a + (hard - a) * k)
    }
  }
  return sharp(data, { raw: { width, height, channels } }).png().toBuffer()
}
const cut = await solidifyBody(rawCut)

// Light grade: a touch more contrast and clarity, slightly cooler shadows to sit on the navy/cyan palette.
const graded = await sharp(cut)
  .modulate({ brightness: 1.02, saturation: 1.04 })
  .linear(1.06, -6)
  .recomb([
    [1, 0, 0],
    [0, 1, 0.02],
    [0, 0.03, 1.02],
  ])
  .png()
  .toBuffer()

const trimmed = await sharp(graded).trim({ threshold: 1 }).png().toBuffer()
for (const w of [800, 400]) {
  const info = await sharp(trimmed).resize({ width: w }).webp({ quality: 88, alphaQuality: 95 }).toFile(out(`portrait-cutout-${w}.webp`))
  console.log(`portrait-cutout-${w}.webp ${info.width}x${info.height}`)
}
await sharp(trimmed).resize({ width: 1200 }).png().toFile(join(root, 'assets/portrait-cutout-1200.png'))

// Square version on the brand background for About and the OG image.
const sq = 800
const pad = 56
const resized = await sharp(trimmed).resize({ width: Math.round(sq * 0.86) }).toBuffer()
const rm = await sharp(resized).metadata()
const person = await sharp(resized).extract({ left: 0, top: 0, width: rm.width, height: Math.min(rm.height, sq - pad) }).toBuffer()
const pm = await sharp(person).metadata()
const bg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${sq}" height="${sq}">
  <defs><radialGradient id="g" cx="50%" cy="38%" r="70%"><stop offset="0" stop-color="#14325a"/><stop offset=".55" stop-color="#0a1328"/><stop offset="1" stop-color="#05070f"/></radialGradient></defs>
  <rect width="100%" height="100%" fill="url(#g)"/></svg>`)
const composed = await sharp(bg)
  .composite([{ input: person, left: Math.round((sq - pm.width) / 2), top: sq - pm.height }])
  .png()
  .toBuffer()
const info = await sharp(composed)
  .resize(400, 400)
  .webp({ quality: 88 })
  .toFile(out('portrait-square-400.webp'))
console.log(`portrait-square-400.webp ${info.width}x${info.height}`)
