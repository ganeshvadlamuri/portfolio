# Ganesh Vadlamuri — Portfolio

Personal portfolio for **Ganesh Vadlamuri** — Application Security Assurance · DevSecOps · Secure Software Delivery.

**Live:** https://ganeshvadlamuri.github.io/portfolio/

## What this is

A zero-build, zero-dependency static site focused on application security leadership at enterprise scale: SAST/DAST, SCA/OSS scanning, CWE-based vulnerability remediation, secure code review, and secure release governance.

- **Design:** editorial dark theme — Instrument Serif display + Inter body + JetBrains Mono labels, multi-accent color system (emerald / cyan / blue / violet / amber / rose), color-coded sections & cards
- **Stack:** handcrafted CSS design system (~730 lines, token-driven) + vanilla JS + inline SVG icons — no Tailwind, no Lucide, no frameworks, no runtime CSS generation
- **Data-driven:** experience & skills load from `data/*.json`; featured projects load from the GitHub API with real-repo fallbacks
- **Accessible & robust:** skip link, focus-visible styles, ARIA states on the mobile drawer, `prefers-reduced-motion` support, no-JS fallbacks, print / Save-as-PDF stylesheet
- **SEO:** canonical + Open Graph + Twitter cards, JSON-LD (`Person` + `BreadcrumbList`), `robots.txt`, `sitemap.xml`, `404.html`, custom OG image

## Structure

```
index.html              Single page · sections 01–08
style.css               Design system: tokens, components, responsive, print, reduced-motion
script.js               Mobile menu, scroll reveal, counters, typing, scroll progress,
                        active-nav scrollspy, experience/skills/projects rendering
data/
  experience.json       5 roles with highlights + tech tags
  skills.json           5 skill categories with proficiency levels
assets/
  profile.jpg           720×720 avatar
  og-image.jpg          1200×630 social card
  resume.pdf            Application Security resume (Download / Résumé buttons)
  favicon.svg           Favicon + apple-touch-icon.png
  logos/                Self-hosted SVG company monograms (Wells Fargo, TXST, AWS, KSR, GNR)
docs/                   Archive of earlier notes & change logs
robots.txt · sitemap.xml · 404.html · .nojekyll
```

## Run locally

```powershell
npm run dev        # → npx serve .  → http://localhost:3000
```

Or just open `index.html` in a browser (data loading uses `fetch`, so a local server is recommended).

## Editing content

| To change… | Edit |
|---|---|
| Colors / palette | `--c1…--c6` and `--accent` tokens at the top of `style.css` |
| Experience / highlights | `data/experience.json` |
| Skills & levels | `data/skills.json` |
| Certifications, metrics, about copy | `index.html` |
| Social / contact links | `index.html` (Contact section + JSON-LD block in `<head>`) |

## SEO

Structured data: JSON-LD `Person` + `ProfilePage` + `WebSite` + `BreadcrumbList` (entity-anchored with `@id`), canonical + Open Graph + Twitter cards, `robots.txt`, `sitemap.xml`, `404.html`.

**To rank for the name query "Ganesh Vadlamuri", follow [`docs/SEO-PLAYBOOK.md`](docs/SEO-PLAYBOOK.md)** — Google Search Console verification, sitemap submission and Request Indexing are the required manual steps.

## Deploy

Push to `main` — GitHub Pages serves the repository root:

```powershell
git add -A
git commit -m "update"
git push origin main
```

Live at https://ganeshvadlamuri.github.io/portfolio/
