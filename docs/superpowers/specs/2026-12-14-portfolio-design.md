# shakildev.com — portfolio rebuild (design)

## Intent
Replace the 2023 WordPress/Elementor site at shakildev.com with a React portfolio that helps Shakil get hired
(worldwide remote and relocation roles: full-stack, backend or frontend) and also win freelance clients.
It should feel dark, modern, animated, futuristic and 3D, look polished on phones, and load fast.
Shakil asked for a full overhaul, "top to bottom": new logo, favicon, and an edited version of his own photo.

## Goals
- A recruiter understands within 10 seconds who he is, what he builds, the proof (300K+ users), and how to contact him.
- Showcase the newest real work (SHC100, Green Guard AI, the recruitment system, BookMate) as case studies.
- Show the 6 public GitHub repos, plus the old client WordPress sites that are still live.
- One content file drives all the text, so updates are easy.
- Lighthouse ≥ 90 for performance, accessibility, best practices and SEO on mobile.

## Non-goals
- No CMS, blog or admin panel.
- No multi-language site.

## Anti-goals (a failure even if it works)
- Numbers or claims that contradict the CV or LinkedIn.
- 3D or animation that makes phones slow or hot, or hides the content.
- Unreadable low-contrast text for the sake of style.
- Breaking the existing subdomains (bookmate.shakildev.com and others) during deployment.

## Content sources and rules
- **Truth source: the international CV** and the confirmed facts:
  - CraftCode AI Limited (Nov 2023–present).
  - 300K+ users and 100K+ downloads.
  - 100+ projects.
  - 5+ years of experience.
  - Freelance Feb–Oct 2023.
  - Artsspy WordPress Developer, Oct 2021–Jan 2023.
  - AIUB BSc CSE 2018–2022, CGPA 3.63.
  - 4 Udemy certifications.
- Drop the old site's figures ("150+ projects in 15 countries", "50,000+ users", "CraftCode AG").
- Old site: client site screenshots, education timeline, contact details, CV PDF.
- GitHub: the 6 showcase repos with their new banners and descriptions.
- New screenshots from Shakil:
  - SHC100 web.
  - Greenhouse IoT dashboard: Green Guard AI (confirmed by Shakil).
  - AI screening HR screen: the Recruitment Management System (confirmed by Shakil).
  - BookMate.
  - Shakil provided these for the portfolio, so they are treated as cleared to show.

## Page (single page, smooth scroll, sticky glass navbar)
1. **Hero:**
   - an interactive 3D particle object that reacts to the cursor or scroll;
   - name, a rotating role line, an "Open to remote & relocation" badge;
   - CTAs: View work, Download CV, Contact;
   - the edited portrait in a holographic frame.
2. **Stats:** animated counters (5+ years, 300K+ users, 100K+ downloads, 100+ projects).
3. **About:** a short story (rewritten from the CV), photo, socials.
4. **Featured work:** 4 case studies. Each has:
   - the screenshot in a 3D browser or phone frame that tilts with the cursor;
   - problem, role, stack, impact, links.
5. **Open source:** 6 GitHub repo cards (banner, stack chips, repo link, live link if working).
6. **Client websites:** a filterable gallery of the old WordPress client sites, showing only ones still online.
7. **Experience:** a timeline (CraftCode, Freelance, Artsspy) with education and certifications.
8. **Tech stack:** an interactive 3D logo sphere on desktop; a grid or marquee on mobile.
9. **Contact:**
   - a form (name, email, message) sent by a PHP mailer on the same host;
   - email, phone or WhatsApp, LinkedIn, GitHub, Fiverr.
10. **Footer.**

## Brand
- **New logo:**
  - an SVG monogram mark plus a "shakil.dev" style wordmark;
  - cyan → violet gradient on deep navy;
  - readable at 16 px.
- **Favicon set:** svg, ico, 180 px apple-touch, 192/512 px manifest icons.
- **Open Graph image:** 1200×630.
- **Photo:**
  - source: the professional headshot (shakil_khan_19.png);
  - edits: background cut out, light colour grade to match the palette, WebP/AVIF at the needed sizes;
  - original kept untouched.
- **Palette:**
  - background: #05070f / #0a0f1f;
  - accent cyan: #22d3ee; violet: #a78bfa; pink: #f472b6, used sparingly;
  - text: #e6edf7 / #94a3b8 (WCAG AA).
- **Type:** a modern grotesk for headings, Inter-style for body, monospace for code accents. Self-hosted.

## Approaches considered
1. **Vite + React + TypeScript static site (chosen).**
   - Fast to build and fast to load.
   - Deploys as plain files to the current cPanel or LiteSpeed host, so there is no Node server.
   - SEO is handled with static meta tags, JSON-LD and prerendered HTML.
2. **Next.js:**
   - Better SEO by default, but needs Node hosting or static export.
   - Heavier for a one-page site.
3. **Keep WordPress and restyle:**
   - Fails the request (React, futuristic 3D) and keeps the plugin bloat.

Shakil handed over the how. Option 1 is the builder's call.

## Stack
- React 19, Vite, TypeScript, Tailwind CSS v4.
- Motion (Framer Motion) for animation.
- React Three Fiber and drei for 3D: lazy-loaded, paused offscreen, a lighter version on mobile, and off for prefers-reduced-motion.
- Lenis smooth scroll.
- Self-hosted fonts.
- sharp for image processing; local background removal for the portrait.

## Hosting and deploy
- Static build in `dist/`.
- Before deploying:
  - back up the WordPress files and database;
  - the subdomain folders stay untouched;
  - a `.htaccess` rule handles caching, compression and the SPA fallback.
- `contact.php` is a small mailer with honeypot spam protection, rate limiting and server-side validation.
- Deployment is outward-facing, so it happens only after Shakil approves a local preview.
- Source lives in `d:\career-claude\portfolio-react`. It can be published as a public GitHub repo, also only with Shakil's OK.
- Commits carry no Claude co-author line (workspace rule).

## Left to the builder
- Exact 3D scene shape.
- Logo geometry.
- Animation timings.
- Section copy wording, within the facts above.
- Which client sites survive the live check.
