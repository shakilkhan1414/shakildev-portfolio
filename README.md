# shakildev.com

The portfolio of **MD Shakil Khan**, Full-Stack Software Engineer. It's a dark, animated, single-page React site with a WebGL hero, prerendered for SEO and fast first paint.

**Stack:**
- React 19, Vite, TypeScript, Tailwind CSS v4
- Motion, React Three Fiber, Lenis
- Vitest + Testing Library, Playwright
- A tiny PHP mailer for the contact form

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev -- --host 127.0.0.1 --port 4321` | Local dev server |
| `npm test` | Unit and component tests (run from `D:/…`, uppercase drive) |
| `npm run test:php` | Contact endpoint integration test (needs PHP 8) |
| `npm run build` | Type-check, build, server-render and prerender `dist/index.html` |
| `npm run test:e2e` | Playwright smoke tests against the production build (Edge) |
| `npm run images` | Regenerate the client-site live check, screenshots, portrait cut-out, favicons and OG image |
| `npm run package` | Build and zip `dist/` into `shakildev-site.zip` for upload |

## Editing content

All text lives in [`src/content/index.ts`](src/content/index.ts):
- profile
- stats
- case studies
- repos
- experience
- education
- certifications
- skills

The client-site gallery reads [`src/content/clientSites.live.json`](src/content/clientSites.live.json). That file is produced by `node scripts/check-sites.mjs`, which only keeps sites that still respond.

`src/content/content.test.ts` fails the build if outdated claims creep back in. These are "CraftCode AG", "150+", "15 countries" and "50,000".

The CV served at `/cv/MD_Shakil_Khan_CV.pdf` is exported from `MD_Shakil_Khan_CV_UK_US.docx`. Re-export it after editing the CV.

## Deploying to the cPanel host

1. Run `npm run package`.
2. In cPanel, back up the current WordPress site: the files and the database.
3. Move the old WordPress files out of the web root, to a folder outside `public_html` such as `~/old-wp-backup`. Do not keep them under `public_html`: an old WordPress install there stays reachable and unpatched. Leave the subdomain folders (bookmate, invento and others) where they are.
4. Upload `shakildev-site.zip` to `public_html` and extract it. Check that `.htaccess` and `contact.php` are there.
5. Open https://shakildev.com. Check the hero, the CV download, and that the contact form sends to your inbox.

The root `.htaccess` is scoped to `shakildev.com`, so subdomain folders inside `public_html` keep their own behaviour. They still serve `index.php`, and the portfolio's SPA fallback and long cache headers don't apply to them.

The contact form uses PHP `mail()` from `no-reply@shakildev.com`. If messages land in spam, add an SPF record for the host in DNS.

## Credits

- **Icons:** Bootstrap Icons (MIT) and Simple Icons (CC0).
- **Fonts:** Space Grotesk, Inter and JetBrains Mono (OFL), self-hosted via Fontsource.
