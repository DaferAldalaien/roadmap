# Project memory

## Product intent & audience

- roadmap.sh-style visual learning roadmaps, **now English-first**: UI chrome, headings, buttons, and roadmap titles in English; Arabic serves as the inline explanation language (flipped from the original Arabic-first setup).
- Audience: beginners learning frontend development, Arabic-speaking, reading an English-first interface with Arabic glosses.
- Scope built: main (home) page + "Frontend Beginner" roadmap; other roadmap cards link to the beginner roadmap placeholder.

## Brand personality & voice

- Friendly, practical, beginner-oriented; roadmap.sh-inspired feel.
- English titles/terms primary, Arabic explanations inline (e.g. "HTML" with Arabic term beside it).

## Visual design & UX direction

- Dark, premium theme with green accent; now **LTR layout** (was RTL).
- Home: hero ("Developer Roadmaps, explained in Arabic"), stats, CTA buttons, grid of roadmap cards labeled by level (Beginner / Intermediate / Advanced); cards show English title with Arabic description beneath.
- Roadmap page: vertical chain graph (HTML → CSS → JS → Git & GitHub → npm → React → Tailwind → Vitest) with animated flowing SVG connectors and clickable node cards; English node titles with Arabic terms inline.
- Clicking a node opens an **LTR side drawer**: English headings ("What you'll learn", "Suggested resources", "Mark as complete") with RTL Arabic explanations per subtopic.
- Progress tracking: per-node checkmarks, top progress bar with %, persisted in localStorage.
- Icons via lucide-react only; header menu navigation + back button on roadmap page.

## Decisions, constraints & rationale

- Vite + React + Tailwind; no extra UI/icon packages beyond lucide-react (per `.bolt/prompt` instructions); `@/` path alias for imports.
- User explicitly requested switching primary language from Arabic to English (e.g. "Frontend" not "خريطة مطوّر الواجهات"); layout flipped to LTR accordingly.
- Roadmap data lives in dedicated data files (cards + node graph), separate from components: home page, roadmap graph page, shared layout (header/footer).
- Roadmap layout simplified from abandoned multi-column design to clean vertical chain; stale `width` fields removed from node data.
- Progress persistence uses localStorage (no backend); language flip did not affect saved progress.

## Open questions & assumptions

- Non-beginner roadmap cards still lead to the beginner roadmap — real pages unbuilt.
- Future additions (more roadmaps, accounts/synced progress, language toggle) undecided — note the site is now English-primary, so an Arabic toggle would mean reverting direction.
- Resource links in topic drawers are suggested lists; may need curation/verification.