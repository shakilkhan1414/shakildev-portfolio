// Builds optimised images for the site from the original screenshots (originals are never modified).
// Usage: node scripts/images.mjs
import { copyFileSync, existsSync, mkdirSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const pub = (...p) => join(root, 'public', ...p)
const UPLOADS = 'D:/career-claude/portfolio/wp-content/uploads/2023/04'
const REPOS = 'D:/career-claude/github/repos'

const featured = {
  shc100: join(root, 'assets/shc100-source.png'),
  'green-guard-ai': join(root, 'assets/green-guard-ai-source.png'),
  bookmate: join(root, 'assets/bookmate-source.png'),
  'recruitment-system': join(root, 'assets/recruitment-system-source.png'), // real RMS screenshot
}
const repoFolders = {
  bookmate: 'bookmate-Laravel_React',
  'vaultx-finance-tracker': 'finance-tracker_React',
  'tender-management-system': 'tender-management-system-react-laravel',
  'invento-inventory-pos': 'Invento-Laravel-vuejs',
  movio: 'movio-reactjs',
  promptify: 'promptify-nextjs',
}

async function cover(src, out, w, h) {
  const info = await sharp(src).resize(w, h, { fit: 'cover', position: 'top' }).webp({ quality: 82 }).toFile(out)
  console.log(`${out.replace(root, '')}  ${info.width}x${info.height}  ${(info.size / 1024).toFixed(0)} KB`)
}

mkdirSync(pub('img/work'), { recursive: true })
mkdirSync(pub('img/repos'), { recursive: true })
mkdirSync(pub('img/clients'), { recursive: true })

for (const [slug, src] of Object.entries(featured)) {
  for (const w of [640, 1280]) await cover(src, pub('img/work', `${slug}-${w}.webp`), w, w / 2)
}
// The repo banners and client screenshots come from folders that may not be on this PC (the old WordPress site now
// lives in a private repo). Their built images are already in public/, so a missing source folder is skipped.
const skip = (dir, what) => {
  if (existsSync(dir)) return false
  console.log(`skipped ${what}: ${dir} not found (existing images in public/ kept)`)
  return true
}
if (!skip(REPOS, 'repo banners')) for (const [name, folder] of Object.entries(repoFolders)) {
  copyFileSync(join(REPOS, folder, '.github/assets/banner.svg'), pub('img/repos', `${name}.svg`))
  console.log(`/public/img/repos/${name}.svg  (animated SVG)`)
}
const sources = JSON.parse(readFileSync(join(root, 'scripts/client-sites.source.json'), 'utf8'))
const live = new Set(JSON.parse(readFileSync(join(root, 'src/content/clientSites.live.json'), 'utf8')).sites.map((s) => s.id))
if (!skip(UPLOADS, 'client screenshots')) for (const s of sources.filter((s) => live.has(s.id))) await cover(join(UPLOADS, s.file), pub('img/clients', `${s.id}-640.webp`), 640, 320)
