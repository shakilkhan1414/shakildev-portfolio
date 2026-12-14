// Screenshot helper (uses installed Microsoft Edge). Usage: node scripts/shot.mjs <url> <out.png> [width] [height] [full] [waitMs]
import { chromium } from '@playwright/test'
const [url, out, w = '1440', h = '900', full = 'no', wait = '2500', reduced = 'no'] = process.argv.slice(2)
const browser = await chromium.launch({ channel: 'msedge', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] })
const page = await browser.newPage({ viewport: { width: +w, height: +h }, reducedMotion: reduced === 'reduce' ? 'reduce' : 'no-preference' })
const errors = []
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
page.on('pageerror', (e) => errors.push(String(e)))
await page.goto(url, { waitUntil: 'networkidle' })
if (full === 'full') {
  // scroll through so whileInView animations fire
  const H = await page.evaluate(() => document.body.scrollHeight)
  for (let y = 0; y < H; y += 500) { await page.evaluate((v) => window.scrollTo(0, v), y); await page.waitForTimeout(120) }
  await page.evaluate(() => window.scrollTo(0, 0))
}
await page.waitForTimeout(+wait)
await page.screenshot({ path: out, fullPage: full === 'full' })
const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
console.log(JSON.stringify({ out, overflow, canvases: await page.locator('canvas').count(), errors }))
await browser.close()
