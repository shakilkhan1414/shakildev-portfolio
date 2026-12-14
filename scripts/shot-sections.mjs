// Scrolls to each element matching a selector and screenshots the viewport. Usage: node scripts/shot-sections.mjs <url> <outPrefix> [width] [height] [selector]
import { chromium } from '@playwright/test'
const [url, prefix, w = '1440', h = '900', sel = 'main > section, main > div > section'] = process.argv.slice(2)
const browser = await chromium.launch({ channel: 'msedge', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] })
const page = await browser.newPage({ viewport: { width: +w, height: +h } })
const errors = []
page.on('pageerror', (e) => errors.push(String(e)))
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
await page.goto(url, { waitUntil: 'networkidle' })
const count = await page.locator(sel).count()
const shots = []
for (let i = 0; i < count; i++) {
  const el = page.locator(sel).nth(i)
  const box = await el.evaluate((e) => { const r = e.getBoundingClientRect(); return { y: r.top + window.scrollY, height: r.height } })
  const segments = Math.max(1, Math.ceil(box.height / +h))
  for (let s = 0; s < segments; s++) {
    await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), box.y + s * +h - 70)
    await page.waitForTimeout(1400)
    const file = `${prefix}-${String(i).padStart(2, '0')}-${s}.png`
    await page.screenshot({ path: file })
    shots.push(file)
  }
}
console.log(JSON.stringify({ shots: shots.length, errors }))
await browser.close()
