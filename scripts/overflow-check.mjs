import { chromium } from '@playwright/test'
const b = await chromium.launch({ channel: 'msedge' })
const p = await b.newPage({ viewport: { width: 360, height: 800 } })
await p.goto('http://127.0.0.1:4321', { waitUntil: 'networkidle' })
for (let y = 0; y < 20000; y += 700) await p.evaluate((v) => window.scrollTo(0, v), y)
await p.waitForTimeout(600)
console.log(await p.evaluate(() => {
  const W = document.documentElement.clientWidth
  const out = []
  document.querySelectorAll('body *').forEach((e) => {
    const r = e.getBoundingClientRect()
    if (r.right > W + 1 && r.width > 0) out.push(`${e.tagName.toLowerCase()}.${String(e.className).slice(0, 60)} right=${Math.round(r.right)} w=${Math.round(r.width)}`)
  })
  return [document.documentElement.scrollWidth, W, ...out.slice(0, 12)].join('\n')
}))
await b.close()
