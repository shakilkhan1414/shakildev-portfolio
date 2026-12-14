import { readFileSync } from 'node:fs'
import { expect, test } from '@playwright/test'

for (const vp of [{ width: 360, height: 800 }, { width: 1440, height: 900 }]) {
  test(`no horizontal overflow and no console errors at ${vp.width}px`, async ({ page }) => {
    const errors: string[] = []
    page.on('pageerror', (e) => errors.push(String(e)))
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
    await page.setViewportSize(vp)
    await page.goto('/', { waitUntil: 'networkidle' })
    for (let y = 0; y < 20000; y += 700) await page.evaluate((v) => window.scrollTo(0, v), y)
    await page.waitForTimeout(500)
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0)
    expect(errors).toEqual([])
  })
}

test('mobile menu opens and Contact scrolls the contact section into view', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 })
  await page.goto('/', { waitUntil: 'networkidle' })
  await page.getByRole('button', { name: 'Open menu' }).click()
  await page.getByRole('dialog', { name: 'Menu' }).getByRole('link', { name: 'Contact' }).click()
  await expect(page.locator('#contact')).toBeInViewport({ ratio: 0.1, timeout: 5000 })
})

test('reduced motion renders no WebGL canvas', async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: 'reduce' })
  const page = await ctx.newPage()
  await page.goto('/', { waitUntil: 'networkidle' })
  await page.waitForTimeout(800)
  await expect(page.locator('canvas')).toHaveCount(0)
  await expect(page.getByRole('heading', { level: 1 })).toContainText('MD Shakil Khan')
  await ctx.close()
})

test('prerendered HTML contains the content and SEO tags', async () => {
  const html = readFileSync('dist/index.html', 'utf8')
  expect(html).toContain('MD Shakil Khan')
  expect(html).toContain('300K+')
  expect(html).toMatch(/<title>[^<]*MD Shakil Khan[^<]*<\/title>/)
  expect(html).toMatch(/<meta name="description" content="[^"]{50,}"/)
  expect(html).toContain('property="og:image" content="https://shakildev.com/og.png"')
  expect(html).toContain('<link rel="canonical" href="https://shakildev.com/"')
  const ld = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)
  expect(ld).not.toBeNull()
  expect(JSON.parse(ld![1])['@type']).toBe('Person')
})

test('the CV downloads as a PDF', async ({ request }) => {
  const res = await request.get('/cv/MD_Shakil_Khan_CV.pdf')
  expect(res.status()).toBe(200)
  expect((await res.body()).subarray(0, 4).toString()).toBe('%PDF')
})
