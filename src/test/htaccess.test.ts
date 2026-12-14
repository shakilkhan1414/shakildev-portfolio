import { readFileSync } from 'node:fs'

const ht = readFileSync('public/.htaccess', 'utf8')

it('keeps index.php as a directory index so PHP subdomain apps still load', () => {
  expect(ht).toMatch(/DirectoryIndex index\.html index\.php/)
})

it('scopes the SPA fallback and long cache headers to the main domain only', () => {
  const spa = ht.slice(ht.indexOf('RewriteRule ^ https'), ht.indexOf('RewriteRule ^ index.html'))
  expect(spa).toMatch(/RewriteCond %\{HTTP_HOST\} \^\(www\\\.\)\?shakildev\\\.com\$ \[NC\]/)
  expect(ht).toMatch(/<If "%\{HTTP_HOST\} =~ \/\^\(www\\\.\)\?shakildev\\\.com\$\/i">[\s\S]*immutable[\s\S]*<\/If>/)
})
