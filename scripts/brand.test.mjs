import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import sharp from 'sharp'
import { describe, expect, it } from 'vitest'

const pub = (f) => join(process.cwd(), 'public', f)
const sizes = {
  'apple-touch-icon.png': [180, 180],
  'icon-192.png': [192, 192],
  'icon-512.png': [512, 512],
  'og.png': [1200, 630],
}

describe('brand assets', () => {
  it.each(Object.entries(sizes))('%s has the right size', async (file, [w, h]) => {
    const m = await sharp(pub(file)).metadata()
    expect([m.width, m.height]).toEqual([w, h])
  })

  it('has an SVG favicon and logo mark', () => {
    expect(readFileSync(pub('favicon.svg'), 'utf8')).toContain('<svg')
    expect(readFileSync(pub('brand/logo-mark.svg'), 'utf8')).toContain('<svg')
  })

  it('has a multi-size .ico (16, 32, 48)', () => {
    const buf = readFileSync(pub('favicon.ico'))
    expect(buf.readUInt16LE(2)).toBe(1) // icon type
    const count = buf.readUInt16LE(4)
    const dims = Array.from({ length: count }, (_, i) => buf[6 + i * 16] || 256)
    expect(dims.sort((a, b) => a - b)).toEqual([16, 32, 48])
  })

  it('has a web manifest pointing at the icons', () => {
    const m = JSON.parse(readFileSync(pub('site.webmanifest'), 'utf8'))
    expect(m.icons.map((i) => i.sizes)).toEqual(['192x192', '512x512'])
    expect(m.background_color).toBe('#05070f')
    expect(existsSync(pub('icon-512.png'))).toBe(true)
  })
})
