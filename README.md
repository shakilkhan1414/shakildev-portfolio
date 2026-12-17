<div align="center">

<img src=".github/assets/banner.svg" width="100%" alt="MD Shakil Khan: a dark, animated 3D portfolio built with React and WebGL"/>

<br/>

<a href="https://shakildev.com"><img src="https://img.shields.io/badge/Live%20site-shakildev.com-22d3ee?style=for-the-badge&labelColor=0a111e" alt="Live site"/></a>
<a href="https://www.linkedin.com/in/shakilkhan19"><img src="https://img.shields.io/badge/LinkedIn-shakilkhan19-a78bfa?style=for-the-badge&labelColor=0a111e&logo=linkedin&logoColor=white" alt="LinkedIn"/></a>

<img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React 19"/>
<img src="https://img.shields.io/badge/TypeScript-7-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript"/>
<img src="https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite 8"/>
<img src="https://img.shields.io/badge/Tailwind-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4"/>
<img src="https://img.shields.io/badge/WebGL-GLSL-990000?style=flat-square&logo=webgl&logoColor=white" alt="WebGL with custom GLSL shaders"/>
<img src="https://img.shields.io/badge/Motion-Framer-0055FF?style=flat-square&logo=framer&logoColor=white" alt="Motion"/>
<img src="https://img.shields.io/badge/Tests-Vitest%20%2B%20Playwright-6E9F18?style=flat-square&logo=vitest&logoColor=white" alt="Vitest and Playwright"/>

</div>

This is the source of **[shakildev.com](https://shakildev.com)**, the personal portfolio of **MD Shakil Khan**, a full-stack software engineer. It's a dark, animated single-page site with:

- 🌌 **A real-time WebGL hero**: a shader-driven particle orb around a portrait that pops out of its frame
- 🧩 **Case studies** of production applications: what each project needed, what I built and the impact
- ⚡ **Prerendered HTML**, so the page paints before JavaScript loads and search engines read every word
- 📱 **A fully responsive, accessible layout**, from 360 px phones to wide desktops

<p align="center">
  <a href="https://shakildev.com"><img src=".github/assets/desktop-hero.webp" width="100%" alt="Portfolio hero on desktop"/></a>
</p>

<table>
<tr>
<td width="70%"><img src=".github/assets/desktop-work.webp" width="100%" alt="Featured work case study"/></td>
<td width="30%"><img src=".github/assets/mobile-hero.webp" width="100%" alt="Hero on mobile"/></td>
</tr>
</table>

## ✨ Features

<table>
<tr><td valign="top" width="50%">

**🌌 Hero & visuals**
- Custom GLSL particle orb in plain WebGL (no 3D library, about 4 KB)
- Portrait "pop-out" through a single CSS mask
- Floating tech chips placed in 3D space
- Rotating role headline, with a screen-reader text alternative
- CSS-3D tech sphere with official brand logos

**🧩 Content**
- Featured case studies:
  - SHC100: pharma e-commerce, 300K+ users
  - Green Guard AI
  - Recruitment Management System
  - BookMate
- Open-source repos with animated banners
- A gallery of client websites that are still live
- Experience timeline, certifications and skills
- One-click CV download (PDF)

</td><td valign="top" width="50%">

**✉️ Contact form**
- Small PHP 8 mailer, with no database and no third-party service
- Honeypot field and server-side validation
- **Per-IP rate limiting** (file-locked) and an Origin check
- Client-side timeout and clear error states

**♿ Quality**
- Skip link and visible focus rings
- Keyboard-friendly mobile menu that moves focus in and returns it on Escape
- Respects `prefers-reduced-motion` throughout
- Open Graph and Twitter cards, JSON-LD `Person` data, sitemap and robots.txt
- **Lighthouse (desktop):**
  - Performance 95
  - Accessibility 100
  - Best Practices 100
  - SEO 100

</td></tr>
</table>

## 🏗️ How it works

```
 build time                                     browser
┌──────────────────────────────┐        ┌───────────────────────────────────┐
│ vite build      → client JS  │        │ static HTML paints instantly      │
│ vite build --ssr → renderer  │  ───▶  │ hydrateRoot() in startTransition  │
│ prerender.mjs   → index.html │        │ 3D scene mounts after load + idle │
└──────────────────────────────┘        └───────────────────────────────────┘
```

| Concern | Approach |
| --- | --- |
| **First paint** | The whole app is server-rendered into `dist/index.html` at build time. The hero's entrance animation is pure CSS, so it plays before any JavaScript arrives. |
| **3D cost** | The WebGL scene is lazy-loaded and mounted only after `load` and an idle callback. It's **skipped entirely** when any of these is true: reduced motion is on, the device has 2 cores or fewer, Save-Data is on, or WebGL is unavailable. |
| **Resilience** | Every section is an *island*: an error boundary plus `Suspense`. One failing widget can never blank the page. |
| **Bundle size** | Named icon imports, so only the logos in use ship. Self-hosted variable fonts and responsive WebP images. |
| **Smooth scroll** | Lenis on desktop only. It's off on touch devices and when reduced motion is on. |
| **Content guard** | A unit test fails the build if outdated claims reappear anywhere in the source, which keeps the site consistent with the CV. |

## 🚀 Getting started

You need **Node.js 22+**. PHP 8 is only needed to run the contact endpoint test.

```bash
git clone https://github.com/shakilkhan1414/shakildev-portfolio.git
cd shakildev-portfolio
npm install
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server with hot reload |
| `npm test` | Unit and component tests (Vitest + Testing Library) |
| `npm run test:e2e` | End-to-end tests against the production build (Playwright) |
| `npm run test:php` | Contact endpoint integration test |
| `npm run build` | Type-check, build, server-render and prerender into `dist/` |
| `npm run package` | Build and zip `dist/` for upload |
| `npm run images` | Regenerate the screenshots, portrait cut-out, favicons and social card |
| `npm run lint` | Lint with oxlint |

> **Windows tip:** run Vitest from a path with an uppercase drive letter (`D:\…`). A lowercase `d:\` path makes it load modules twice.

### ✏️ Editing content

Nearly all copy lives in one file, [`src/content/index.ts`](src/content/index.ts):
- profile and stats;
- case studies and repos;
- experience, education and certifications;
- skills.

The client gallery reads [`src/content/clientSites.live.json`](src/content/clientSites.live.json). `node scripts/check-sites.mjs` regenerates that file and keeps only the sites that still respond.

## 📁 Project structure

```
├── src/
│   ├── content/          # all site copy and data, in one place
│   ├── sections/         # Hero, Stats, About, FeaturedWork, OpenSource,
│   │                     # ClientSites, Experience, TechStack, Contact
│   ├── components/       # brand (logo), layout (navbar, footer), ui (icons, cards, frames)
│   ├── hooks/            # 3D capability gating, reduced motion, scroll spy
│   ├── lib/              # smooth scroll, contact API client
│   └── entry-server.tsx  # server-render entry used at build time
├── public/               # images, CV, favicons, contact.php, .htaccess
├── scripts/              # prerender, deploy packaging, image & brand generation
├── tests/                # Playwright e2e and PHP endpoint tests
└── assets/               # source artwork for the image scripts (not deployed)
```

## 🌐 Deployment

`npm run build` produces a **fully static site** in `dist/`, so any static host can serve it. Only the contact form needs PHP.

On Apache or cPanel shared hosting:
1. Run `npm run package`.
2. Upload `shakildev-site.zip` to `public_html` and extract it.
3. Make sure the hidden `.htaccess` file and `contact.php` were extracted too.

The bundled `.htaccess` handles four things:
- the HTTPS redirect;
- the single-page-app fallback;
- long-lived caching for hashed assets;
- Brotli and gzip compression.

Its rules are scoped to the main domain, so subdomain folders keep their own behaviour.

## 🙏 Credits

- **Icons:** [Bootstrap Icons](https://icons.getbootstrap.com/) (MIT) and [Simple Icons](https://simpleicons.org/) (CC0).
- **Fonts:** Space Grotesk, Inter and JetBrains Mono (SIL OFL), self-hosted via [Fontsource](https://fontsource.org/).

## 📜 License

© MD Shakil Khan. You're welcome to read the code and learn from it. The photos, CV, logo and written content are personal and **not licensed for reuse**.

---

<div align="center">

**Built by [MD Shakil Khan](https://shakildev.com)** · [LinkedIn](https://www.linkedin.com/in/shakilkhan19) · [GitHub](https://github.com/shakilkhan1414) · [Facebook](https://www.facebook.com/shakil.khan.1414/)

</div>
