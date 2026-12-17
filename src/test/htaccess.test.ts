import { readFileSync } from 'node:fs'

const ht = readFileSync('public/.htaccess', 'utf8')

it('keeps index.php as a directory index so PHP subdomain apps still load', () => {
  expect(ht).toMatch(/DirectoryIndex index\.html index\.php/)
})

it('scopes cache headers to the main domain with SetEnvIf + env= (the host ignores <If> blocks)', () => {
  expect(ht).not.toMatch(/<If /)
  expect(ht).toMatch(/SetEnvIfNoCase Host "\^\(www\\\.\)\?shakildev\\\.com\$" SHAKILDEV_MAIN/)
  const rule = (ext: string) => ht.match(new RegExp(`<FilesMatch "[^"]*${ext}[^"]*">\\s*Header set Cache-Control "([^"]+)" env=SHAKILDEV_MAIN`))?.[1]
  expect(rule('js')).toBe('public, max-age=31536000, immutable')
  expect(rule('webp')).toBe('public, max-age=604800')
  expect(rule('html')).toBe('no-cache')
  expect(rule('pdf')).toBe('no-cache') // an updated CV reaches recruiters at once
})

it('answers unknown URLs with a real 404 page instead of the home page', () => {
  expect(ht).not.toMatch(/RewriteRule \^ index\.html/)
  expect(ht).toMatch(/ErrorDocument 404 \/404\.html/)
  const page = readFileSync('public/404.html', 'utf8')
  expect(page).toMatch(/<meta name="robots" content="noindex"/)
  expect(page).toMatch(/href="\/"/)
})

it('compresses JavaScript under both of its MIME types', () => {
  for (const mod of ['DEFLATE', 'BROTLI_COMPRESS']) {
    const line = ht.split('\n').find((l) => l.includes(`AddOutputFilterByType ${mod}`)) ?? ''
    expect(line, mod).toContain('text/javascript')
    expect(line, mod).toContain('application/javascript')
  }
})
