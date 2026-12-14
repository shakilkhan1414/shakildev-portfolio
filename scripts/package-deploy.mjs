// Zips dist/ (including .htaccess and contact.php) into shakildev-site.zip for upload to the host.
// Usage: npm run build && node scripts/package-deploy.mjs
import { execFileSync } from 'node:child_process'
import { existsSync, rmSync, statSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const out = join(root, 'shakildev-site.zip')
for (const f of ['index.html', 'contact.php', '.htaccess', 'cv/MD_Shakil_Khan_CV.pdf']) {
  if (!existsSync(join(dist, f))) throw new Error(`package-deploy: dist/${f} is missing. Run npm run build first.`)
}
rmSync(out, { force: true })
// Windows' bundled bsdtar writes real zip files and keeps dotfiles like .htaccess.
const tar = process.platform === 'win32' ? 'C:\\Windows\\System32\\tar.exe' : 'zip'
if (process.platform === 'win32') execFileSync(tar, ['-a', '-c', '-f', out, '-C', dist, '.'])
else execFileSync('zip', ['-qr', out, '.'], { cwd: dist })
console.log(`package-deploy: ${out} (${(statSync(out).size / 1024 / 1024).toFixed(2)} MB)`)
