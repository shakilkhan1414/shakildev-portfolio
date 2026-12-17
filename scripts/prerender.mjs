// Injects the server-rendered app into dist/index.html. Run after `vite build` and `vite build --ssr`.
import { readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { inlineStylesheets } from './inline-css.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const { render } = await import(pathToFileURL(join(root, 'dist-ssr/entry-server.js')).href)
const file = join(root, 'dist/index.html')
const html = readFileSync(file, 'utf8')
if (!html.includes('<!--app-html-->')) throw new Error('prerender: placeholder <!--app-html--> not found in dist/index.html')
const page = html.replace('<!--app-html-->', render())
writeFileSync(file, inlineStylesheets(page, (href) => readFileSync(join(root, 'dist', href), 'utf8')))
rmSync(join(root, 'dist-ssr'), { recursive: true, force: true })
console.log('prerender: dist/index.html written')
