# Site Structure — RouteMaps

Developer roadmaps site (English-first UI with Arabic explanations), built with **Vite + React + TypeScript + Tailwind CSS**.

## Active Routes

| Path | Page Component | Status | In `sitemap.xml` |
|------|----------------|--------|------------------|
| `/` | `src/pages/Home.tsx` | Live | Yes |
| `/frontend-beginner` (currently `/#/frontend-beginner`) | `src/pages/RoadmapFrontendBeginner.tsx` | Live | Yes (see note below) |

### Frontend Beginner Roadmap Nodes

Sequential 8-step graph (`src/data/frontendBeginner.ts`):

1. **HTML** — Short (AI-Era bullet) + Full Course
2. **CSS** — Short (AI-Era bullet) + Full Course
3. **JavaScript** — Short (AI-Era bullet) + Full Course
4. **Git & GitHub** — Short (AI-Era bullet) + Full Course
5. **npm** — Single course video
6. **React** — Short (AI-Era bullet) + Full Course
7. **Tailwind CSS** — Single course video
8. **Vitest** — Single course video

## Planned Roadmaps (Not Yet Built)

Listed in `src/data/roadmaps.ts` — excluded from `sitemap.xml` until dedicated pages exist:

- `backend` — Backend (Intermediate)
- `flutter` — Flutter / Mobile (Beginner)
- `data-science` — Data Science (Intermediate)
- `cybersecurity` — Cybersecurity (Advanced)
- `ai-engineer` — AI Engineer (Advanced)

## Before Deploying (SEO Checklist)

1. **Replace `https://example.com`** in both `public/sitemap.xml` and `public/robots.txt` with your live production domain (e.g. `https://yourdomain.com` or `https://daferaldalaien.github.io/roadmap`).
2. **Switch from hash routing to path routing:** `src/App.tsx` currently uses `window.location.hash` (`/#/frontend-beginner`). Search engines generally ignore URL fragments (`#...`), so switching to History API routing (`react-router-dom` or `window.history.pushState`) is recommended so `/frontend-beginner` is actually crawled and indexed as its own page.
3. **Update `<lastmod>`** in `public/sitemap.xml` only when page content meaningfully changes.
4. **Validate & submit:** Once deployed, confirm `/sitemap.xml` returns HTTP 200 and submit it in Google Search Console and Bing Webmaster Tools.

## Format Notes

- Uses standard Sitemap 0.9 XML schema (`<loc>` and `<lastmod>` only — deprecated `<priority>` and `<changefreq>` tags omitted).
- Vite automatically copies everything in `public/` to `dist/` on `npm run build`.
- Total indexed URLs: **2** (well under the 50,000 URL / 50 MB single-file limit).
