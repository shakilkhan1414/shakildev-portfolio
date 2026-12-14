# shakildev.com Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A dark, animated, 3D, responsive single-page React portfolio for MD Shakil Khan. It replaces the WordPress site at shakildev.com and comes with a new logo, a favicon set and an edited portrait.

**Architecture:**
- A Vite + React + TypeScript static site.
- All copy and facts live in one typed content module, `src/content/`.
- Sections are focused components, one folder per section.
- 3D is lazy-loaded behind a capability gate (WebGL available, not reduced-motion, not low-power).
- Node scripts in `scripts/` generate the images (sharp) and brand assets.
- The page is prerendered to static HTML at build time for SEO.
- The contact form posts to a small `public/contact.php`.

**Tech Stack:**
- React 19, Vite 6, TypeScript 5, Tailwind CSS v4 (`@tailwindcss/vite`).
- motion (Framer Motion), @react-three/fiber, @react-three/drei, three, lenis.
- Vitest + @testing-library/react + jsdom.
- sharp, @imgly/background-removal-node, png-to-ico.
- PHP 8 (installed locally: 8.2.4).

**Spec:** `docs/superpowers/specs/2026-12-14-portfolio-design.md`

## Global Constraints
- **Facts:** come only from the spec's "Content sources and rules":
  - CraftCode AI Limited, Nov 2023–present.
  - 300K+ users, 100K+ downloads, 100+ projects, 5+ years.
  - Freelance Feb 2023–Oct 2023.
  - Artsspy Agency, WordPress Developer, Oct 2021–Jan 2023.
  - AIUB BSc CSE 2018–2022, CGPA 3.63 / 4.00.
- **Forbidden anywhere in `src/` or `public/`:** "CraftCode AG", "150+", "15 countries", "50,000".
- **Contact:**
  - email khan.shakil.1414@gmail.com, phone +8801736928117, location Dhaka, Bangladesh;
  - linkedin.com/in/shakilkhan19, github.com/shakilkhan1414, fiverr.com/shakil_khan_19.
- **Palette (CSS variables in `src/styles/theme.css`):**
  - bg `#05070f`, surface `#0a0f1f`;
  - cyan `#22d3ee`, violet `#a78bfa`, pink `#f472b6`;
  - text `#e6edf7`, muted `#94a3b8`.
- **Fonts:** self-hosted via @fontsource (Space Grotesk headings, Inter body, JetBrains Mono accents). No Google Fonts CDN.
- **3D:** never renders when `prefers-reduced-motion: reduce` or when WebGL is unavailable. The page must be complete without it.
- **Mobile:** every section usable at 360 px wide; no horizontal scroll.
- **Contrast:** body text WCAG AA (≥ 4.5:1) on its background.
- **Images:** WebP. Screenshots at widths 640 and 1280. All `<img>` have width, height and alt.
- **Isolation:** original files in `d:\career-claude\portfolio\` and the attached screenshots are read, never modified.
- **Commits:** plain messages with **no** Co-Authored-By / Claude lines (workspace rule).
- **Confirm first:** nothing is deployed, pushed or published without Shakil's explicit confirmation.

## Review Focus
1. **No WebGL or reduced motion:** the hero still shows name, role, CTAs and portrait; no blank canvas, no console error. Test in Task 5.
2. **Phone at 360 px:** the menu opens and closes, links scroll to sections, and no element overflows the viewport. Test in Tasks 4 and 11 (Playwright overflow check).
3. **Contact form abuse and failure:** empty or invalid email is rejected client- and server-side; a filled honeypot is silently accepted but not sent; a 6th post from one IP within 10 min gets 429; a network error shows a retry message, not a frozen spinner. Tests in Task 10.
4. **Dead client sites:** a site that times out or returns ≥ 400 is excluded from the gallery, and the build does not fail when the network is down (it keeps the last snapshot). Test in Task 2.
5. **Copy drifts from the CV:** forbidden strings or wrong stats fail the test suite. Test in Task 1.

---

### Task 1: Scaffold, theme and the content module

**Files:**
- Create: `package.json`, `vite.config.ts`, `tsconfig.json`, `index.html`, `src/main.tsx`, `src/App.tsx`, `src/styles/theme.css`, `src/content/types.ts`, `src/content/index.ts`, `.gitignore`.
- Test: `src/content/content.test.ts`.

**Interfaces:**
- Produces, from `src/content/index.ts`:
  - `profile: Profile` with fields `{ name, role, roles: string[], location, email, phone, availability, summary: string[], socials: Social[], cvUrl }`.
  - `stats: Stat[]` where `Stat = { value: number; suffix: string; label: string }`.
  - `featured: CaseStudy[]` where `CaseStudy = { slug, title, client, period, role, summary, problem, built: string[], impact: string[], stack: string[], image: Img, device: 'browser'|'phone', links: Link[] }`.
  - `repos: Repo[]` where `Repo = { name, title, description, stack: string[], banner: Img, repoUrl, liveUrl?: string }`.
  - `experience: Job[]` where `Job = { company, title, period, location, bullets: string[] }`.
  - `education: Edu[]`, `certifications: Cert[]`, `skills: SkillGroup[]`.
  - `navItems: { id: string; label: string }[]`.
  - `Img = { src: string; w: number; h: number; alt: string }`.

- [ ] **Step 1: Scaffold the project.**
  - Run `npm create vite@latest . -- --template react-ts`.
  - Add the dependencies from the Tech Stack.
  - Configure `@tailwindcss/vite` and the Vitest `jsdom` environment in `vite.config.ts`.
  - Run `git init`.
- [ ] **Step 2: Write the failing test** `content.test.ts`:
  - `stats` contains `{value:5,suffix:'+'}`, `{value:300,suffix:'K+'}`, `{value:100,suffix:'K+'}` (downloads) and `{value:100,suffix:'+'}` (projects).
  - `experience[0]` is company `'CraftCode AI Limited'`, period `'Nov 2023 – Present'`.
  - `experience.map(j=>j.company)` equals `['CraftCode AI Limited','Self-Employed','Artsspy Agency']`.
  - `featured.map(f=>f.slug)` equals `['shc100','green-guard-ai','recruitment-system','bookmate']`.
  - `repos` has 6 entries, each `repoUrl` starting with `https://github.com/shakilkhan1414/`.
  - A recursive scan of the file text under `src/` and `public/` (excluding binaries) contains none of the forbidden strings.
  - Every `navItems[].id` is unique.
- [ ] **Step 3: Run `npx vitest run src/content`.** Expected: FAIL (module missing).
- [ ] **Step 4: Write `types.ts` and `index.ts` with the real content.**
  - Copy is rewritten from the CV.
  - Case study text is limited to what the CV states for each project.
  - Project names are confirmed: Green Guard AI and the Recruitment Management System.
- [ ] **Step 5: Run `npx vitest run src/content`.** Expected: PASS.
- [ ] **Step 6: Write `theme.css`.**
  - Palette variables, font imports, base styles: dark background, selection colour, focus-visible ring in cyan.
- [ ] **Step 7: Commit:** `git commit -m "Scaffold portfolio, theme and typed content"`.

### Task 2: Asset pipeline (screenshots, portrait, client-site snapshot)

**Files:**
- Create:
  - `scripts/images.mjs`, `scripts/portrait.mjs`, `scripts/check-sites.mjs`;
  - `src/content/clientSites.ts` (exports `allClientSites`);
  - `src/content/clientSites.live.json` (generated).
- Test: `scripts/check-sites.test.mjs`.

**Interfaces:**
- Produces:
  - `public/img/work/<slug>-{640,1280}.webp`;
  - `public/img/repos/<name>.webp`;
  - `public/img/clients/<id>-640.webp`;
  - `public/img/portrait/{portrait-cutout-800.webp, portrait-cutout-400.webp, portrait-square-400.webp}`;
  - `clientSites.live.json: { checkedAt: string; sites: ClientSite[] }` where `ClientSite = { id, name, url, image: Img, tags: string[] }`;
  - `check-sites.mjs` exports `filterLive(sites, fetcher, timeoutMs=8000): Promise<ClientSite[]>`.

- [ ] **Step 1: Write the failing test** `check-sites.test.mjs` (run with Vitest):
  - Use a fake fetcher.
  - 200 kept; 301→200 kept; 404 dropped; 500 dropped; timeout dropped; DNS error dropped.
  - When **every** fetch throws a network error, `main()` leaves the existing JSON untouched and exits 0.
- [ ] **Step 2: Run `npx vitest run scripts`.** Expected: FAIL.
- [ ] **Step 3: Implement `filterLive` and `main()`.**
  - Use the HEAD method with a GET fallback, a browser User-Agent, and the timeout via `AbortSignal.timeout`.
  - Run the real check against the 30 old WordPress client sites listed in the old site's gallery (names, URLs and screenshot files come from `wp-content/uploads/2023/04`).
- [ ] **Step 4: Run `npx vitest run scripts`.** Expected: PASS.
- [ ] **Step 5: Implement `images.mjs` (sharp).**
  - Featured screenshots from the 4 attached PNGs, the repo banners and screenshots from the `github/repos` clones, and the client screenshots.
  - Resize to WebP at the widths in Global Constraints, quality 82.
  - Print a manifest line per file.
- [ ] **Step 6: Implement `portrait.mjs`.**
  - Background removal on `shakil_khan_19.png` (local model), trimmed alpha.
  - Light grade: slight contrast lift, cool shadows via `sharp.modulate` / `linear`.
  - Outputs as listed.
  - Read the output image and check it visually for halo or cut-off hair before continuing.
- [ ] **Step 7: Run `node scripts/check-sites.mjs && node scripts/images.mjs && node scripts/portrait.mjs`.**
  - Expected: the JSON is written; all listed files exist.
- [ ] **Step 8: Commit:** `git commit -m "Add image pipeline, portrait cutout and client-site live check"`.

### Task 3: Brand — logo, favicon set, OG image

**Files:**
- Create: `src/components/brand/Logo.tsx`, `public/brand/logo-mark.svg`, `scripts/brand.mjs`.
- Test: `scripts/brand.test.mjs`.

**Interfaces:**
- Produces:
  - `<Logo variant?: 'mark'|'full'; className?: string />`;
  - files `public/favicon.svg`, `public/favicon.ico` (16/32/48), `public/apple-touch-icon.png` (180), `public/icon-192.png`, `public/icon-512.png`, `public/site.webmanifest`, `public/og.png` (1200×630).

- [ ] **Step 1: Write the failing test.** `brand.test.mjs` asserts each output file exists and that sharp metadata reports exactly the sizes above.
- [ ] **Step 2: Run it.** Expected: FAIL.
- [ ] **Step 3: Design the mark.**
  - An SVG monogram "SK" built from code-bracket geometry, with a cyan→violet gradient on `#05070f`.
  - Keep strokes ≥ 2 px at 32 px, so it stays legible at 16 px.
  - The wordmark is `shakil` + gradient `.dev`.
- [ ] **Step 4: Implement `brand.mjs`.**
  - Rasterise the SVG with sharp, build the ico with png-to-ico, write the manifest.
  - The OG image composes the mark, name, role and the portrait cutout on the dark grid background.
- [ ] **Step 5: Run the tests.** Expected: PASS.
  - Read `og.png` and the 32 px favicon visually.
- [ ] **Step 6: Commit:** `git commit -m "Add logo, favicon set and OG image"`.

### Task 4: Layout shell — navbar, footer, smooth scroll, motion helpers

**Files:**
- Create:
  - `src/components/layout/{Navbar,Footer,Section,SectionHeading}.tsx`;
  - `src/hooks/{useReducedMotionPref,useScrollSpy,useCanRender3D}.ts`;
  - `src/lib/smoothScroll.ts`.
- Test: `src/components/layout/Navbar.test.tsx`, `src/hooks/useCanRender3D.test.ts`.

**Interfaces:**
- Consumes: `navItems`, `profile`, `<Logo>`.
- Produces:
  - `<Section id title? kicker?>`;
  - `useCanRender3D(): boolean`, false when reduced-motion, no WebGL, `navigator.hardwareConcurrency <= 2`, or `saveData`;
  - `useScrollSpy(ids: string[]): string`.

- [ ] **Step 1: Write the failing tests.**
  - Navbar renders one link per `navItems` with `href="#"+id`.
  - The mobile toggle button flips `aria-expanded` false→true and shows the menu.
  - Pressing Escape closes it; clicking a link closes it.
  - `useCanRender3D` returns false with `matchMedia('(prefers-reduced-motion: reduce)')` true, and false when `getContext('webgl2')` and `getContext('webgl')` return null.
- [ ] **Step 2: Run them.** Expected: FAIL.
- [ ] **Step 3: Implement.**
  - Glass navbar (backdrop blur), shrinks on scroll, highlights the active section.
  - Lenis smooth scroll disabled under reduced motion.
  - Footer: logo, socials, ©year.
- [ ] **Step 4: Run them.** Expected: PASS.
- [ ] **Step 5: Commit:** `git commit -m "Add layout shell and motion helpers"`.

### Task 5: Hero with lazy 3D scene

**Files:**
- Create: `src/sections/hero/{Hero,HeroScene,PortraitFrame,RotatingRole}.tsx`.
- Test: `src/sections/hero/Hero.test.tsx`.

**Interfaces:**
- Consumes: `profile`, `useCanRender3D`, portrait images.
- Produces: `<Hero />`.
  - `HeroScene` is default-exported and only imported via `React.lazy`.

- [ ] **Step 1: Write the failing test.** With `useCanRender3D` mocked false:
  - the h1 contains "MD Shakil Khan";
  - the CTA links `#work`, `#contact` and the CV PDF are present;
  - the portrait img is present;
  - `HeroScene` is never requested (the lazy import spy is not called).
  - With it mocked true, a `Suspense` fallback renders first.
- [ ] **Step 2: Run it.** Expected: FAIL.
- [ ] **Step 3: Implement.**
  - `HeroScene`: R3F canvas with an instanced particle field (desktop ~6k, mobile ~1.5k) forming a distorted icosahedron that follows the pointer. Bloom-like glow via additive blending; `frameloop="demand"` when offscreen (IntersectionObserver); dpr capped at 1.5.
  - `PortraitFrame`: the cutout over a rotating conic-gradient ring with a holographic scanline, tilt on pointer.
  - `RotatingRole`: cycles `profile.roles`.
  - Static fallback background: a CSS gradient grid.
- [ ] **Step 4: Run it.** Expected: PASS.
  - `npm run dev`, and check the desktop and 360 px screenshots visually in Edge.
- [ ] **Step 5: Commit:** `git commit -m "Add hero with lazy 3D scene and portrait frame"`.

### Task 6: Stats and About

**Files:**
- Create: `src/sections/{Stats,About}.tsx`, `src/components/ui/CountUp.tsx`.
- Test: `src/sections/Stats.test.tsx`.

**Interfaces:**
- Consumes: `stats`, `profile`.
- Produces: `<CountUp to suffix />`, which shows the final value immediately under reduced motion.

- [ ] **Step 1: Write the failing test.** Under reduced motion Stats renders the text "300K+", "5+", "100K+", "100+" and each label.
- [ ] **Step 2: Run it.** Expected: FAIL.
- [ ] **Step 3: Implement.**
  - Counters animate once when in view.
  - About: story paragraphs, square portrait, socials, Download CV button, availability badge.
- [ ] **Step 4: Run it.** Expected: PASS.
- [ ] **Step 5: Commit:** `git commit -m "Add stats and about"`.

### Task 7: Featured work case studies

**Files:**
- Create: `src/sections/work/{FeaturedWork,CaseStudyCard}.tsx`, `src/components/ui/{TiltCard,DeviceFrame}.tsx`.
- Test: `src/sections/work/FeaturedWork.test.tsx`.

**Interfaces:**
- Consumes: `featured`.
- Produces:
  - `<TiltCard maxTilt=8>` (disabled on touch and reduced motion);
  - `<DeviceFrame kind='browser'|'phone' image: Img>`.

- [ ] **Step 1: Write the failing test.**
  - Renders 4 articles, in order SHC100, Green Guard AI, Recruitment Management System, BookMate.
  - Each has its stack chips and an img with non-empty alt.
  - The BookMate link `https://bookmate.shakildev.com` has `rel="noopener noreferrer"` and `target="_blank"`.
- [ ] **Step 2: Run it.** Expected: FAIL.
- [ ] **Step 3: Implement.**
  - Alternating left/right layout on desktop, stacked on mobile.
  - Screenshot in the device frame with a glow and tilt.
  - Blocks: "Problem", "What I built", "Impact"; scroll-reveal.
- [ ] **Step 4: Run it.** Expected: PASS.
- [ ] **Step 5: Commit:** `git commit -m "Add featured case studies"`.

### Task 8: Open source and client websites gallery

**Files:**
- Create: `src/sections/{OpenSource,ClientSites}.tsx`.
- Test: `src/sections/ClientSites.test.tsx`.

**Interfaces:**
- Consumes: `repos`, `clientSites.live.json`.
- Produces: `<OpenSource />`, `<ClientSites />`.

- [ ] **Step 1: Write the failing test** (with a 3-site fixture tagged `['wordpress']`, `['wordpress','ecommerce']`, `['laravel']`):
  - "All" shows 3, "ecommerce" shows 1;
  - the filter buttons expose `aria-pressed`;
  - with 0 sites the section is not rendered.
- [ ] **Step 2: Run it.** Expected: FAIL.
- [ ] **Step 3: Implement.**
  - Repo cards: banner, description, stack, GitHub button, live button only when `liveUrl`.
  - Client gallery: lazy images, animated layout filter, "Show more" after 9.
- [ ] **Step 4: Run it.** Expected: PASS.
- [ ] **Step 5: Commit:** `git commit -m "Add open source and client sites sections"`.

### Task 9: Experience, education, certifications, tech stack

**Files:**
- Create: `src/sections/{Experience,TechStack,TechSphere}.tsx`.
- Test: `src/sections/Experience.test.tsx`.

**Interfaces:**
- Consumes: `experience`, `education`, `certifications`, `skills`, `useCanRender3D`.
- Produces: `<Experience />`, `<TechStack />`.
  - `TechSphere` is lazy, desktop only, and falls back to a grouped icon grid.

- [ ] **Step 1: Write the failing test.**
  - The timeline lists the 3 jobs with their periods.
  - Education shows "BSc in Computer Science & Engineering" and "3.63".
  - 4 certifications are shown.
  - TechStack under `useCanRender3D=false` renders a grid with every skill name from `skills`.
- [ ] **Step 2: Run it.** Expected: FAIL.
- [ ] **Step 3: Implement.**
  - Vertical neon timeline with a progress line that draws on scroll.
  - Sphere: skill icons as billboarded sprites on a Fibonacci sphere, drag to rotate, auto-spin.
  - Icons: simple-icons SVGs bundled locally.
- [ ] **Step 4: Run it.** Expected: PASS.
- [ ] **Step 5: Commit:** `git commit -m "Add experience timeline and tech stack"`.

### Task 10: Contact form and PHP mailer

**Files:**
- Create: `src/sections/Contact.tsx`, `src/lib/contactApi.ts`, `public/contact.php`.
- Test: `src/sections/Contact.test.tsx`, `tests/php/contact_test.sh`.

**Interfaces:**
- Produces:
  - `sendContact(data: {name; email; message; company?: string}): Promise<'ok'|'invalid'|'rate_limited'|'error'>`, which POSTs JSON to `/contact.php`;
  - `contact.php` responses: 200 `{ok:true}`, 422 `{ok:false,error:'invalid'}`, 429 `{ok:false,error:'rate_limited'}`, 405 for non-POST;
  - `company` is the honeypot field.

- [ ] **Step 1: Write the failing tests.**
  - Vitest:
    - empty name or bad email shows inline errors and does not call fetch;
    - a valid submit shows the success state and resets the form;
    - a rejected fetch shows "Couldn't send. Try again or email me directly." and re-enables the button;
    - 429 shows a rate-limit message.
  - Shell (starts `php -S 127.0.0.1:8099 -t public`, with env `CONTACT_DRY_RUN=1` so mail is logged not sent):
    - valid → 200;
    - bad email → 422;
    - message > 5000 chars → 422;
    - honeypot filled → 200 with nothing logged;
    - GET → 405;
    - 6th valid post within 600 s → 429.
- [ ] **Step 2: Run them.** Expected: FAIL.
- [ ] **Step 3: Implement.**
  - Server-side validation.
  - Header-injection-safe `mail()` to the profile email, with `Reply-To` set to the sender.
  - File-based IP rate limit in `sys_get_temp_dir()`.
  - Same-origin check on `Origin`.
- [ ] **Step 4: Run them.** Expected: PASS.
- [ ] **Step 5: Commit:** `git commit -m "Add contact form and PHP mailer"`.

### Task 11: SEO, prerender, performance, responsive and accessibility pass

**Files:**
- Create: `src/entry-server.tsx`, `scripts/prerender.mjs`, `public/.htaccess`, `public/robots.txt`, `public/sitemap.xml`.
- Modify: `index.html`, `src/main.tsx`, `package.json` (`build` = `vite build && vite build --ssr src/entry-server.tsx --outDir dist-ssr && node scripts/prerender.mjs`).
- Test: `tests/e2e/smoke.spec.ts` (Playwright, Edge channel).

**Interfaces:**
- Consumes: `<App />`.
- Produces:
  - `dist/index.html` containing the server-rendered markup;
  - `main.tsx` uses `hydrateRoot`;
  - 3D lazy chunks are excluded from SSR.

- [ ] **Step 1: Write the failing Playwright tests** against `vite preview`:
  - at 360×800 and 1440×900, `document.documentElement.scrollWidth <= innerWidth`;
  - the mobile menu opens and the "Contact" link scrolls `#contact` into view;
  - no console errors;
  - with `reducedMotion: 'reduce'` no `<canvas>` exists;
  - the `dist/index.html` raw text contains "MD Shakil Khan" and "300K+";
  - `<title>`, meta description, `og:image`, canonical and JSON-LD `Person` are present.
- [ ] **Step 2: Run `npx playwright test`.** Expected: FAIL.
- [ ] **Step 3: Implement.**
  - SSR entry and prerender injection.
  - Meta and Open Graph tags, JSON-LD (`Person`: name, jobTitle, sameAs socials, address Dhaka).
  - `.htaccess`: gzip/brotli, long cache for hashed assets, no-cache for `index.html`, HTTPS redirect.
- [ ] **Step 4: Run Playwright.** Expected: PASS.
  - Then run `npx lighthouse http://localhost:4173 --preset=desktop` and the mobile default, with `CHROME_PATH` set to Edge. Expected: every category ≥ 90.
  - Fix and re-run until it does.
- [ ] **Step 5: Commit:** `git commit -m "Add prerender, SEO, htaccess and e2e checks"`.

### Task 12: Preview, review and deploy bundle

**Files:**
- Create: `README.md` (what it is, scripts, how to edit content, how to deploy), `scripts/package-deploy.mjs` (zips `dist/` → `shakildev-site.zip`).

- [ ] **Step 1: Run the checks.** `npm test && npm run build && npx playwright test`. Expected: all green.
- [ ] **Step 2: Take full-page screenshots** at desktop and mobile; Shakil reviews them in a local preview.
- [ ] **Step 3: Run `node scripts/package-deploy.mjs`.** Expected: a zip with `index.html`, `assets/`, `contact.php`, `.htaccess`.
- [ ] **Step 4: Commit:** `git commit -m "Add README and deploy packaging"`.
- [ ] **Step 5 (only with Shakil's explicit OK):** deploy.
  - Shakil backs up WordPress (files and database) in cPanel.
  - Move the WP files into `/old-wp/`, upload the zip contents to the domain root, leave the subdomain folders alone.
  - Verify the live site and the contact form.
  - Optionally publish the repo to GitHub.
