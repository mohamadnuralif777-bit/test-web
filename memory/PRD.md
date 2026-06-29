# Quran Hub — PRD

## Problem Statement
Rebuild & upgrade the Islamic learning platform "Quran Hub" (Indonesian) from scratch with a
brand-new premium design, far better than the previous deployed version
(quran-hub-96.emergent.host). Key complaint to fix: in-page navigation inside a lesson ("materi")
Table of Contents did not work after deployment.

## User Choices
- Combination upgrade (new design + new features + bug fix).
- Brand-new, distinctly different & more premium design ("bebaskan kreativitas").
- AI Tutor kept, using Claude Sonnet 4.6 (streaming).
- Audio murottal: SKIPPED for now (deferred by user).
- Extra features: search materials, bookmark, learning progress.
- Materi content is HTML-based; user has a backup to import later.

## Architecture
- Frontend: React 19 + React Router 7 + Tailwind + framer-motion + lucide-react + react-query.
- Backend: FastAPI + MongoDB (motor). Self-seeds 6 categories + 8 materials on startup.
- AI Tutor: emergentintegrations LlmChat (anthropic/claude-sonnet-4-6), SSE streaming, history in Mongo.
- Bookmarks & progress: client-side localStorage (no auth).

## Design
- "Quiet Luxury" Islamic: Deep Emerald (#0F3830) + Matte Gold (#C2A26C) on Alabaster (#FDFBF7).
- Fonts: Playfair Display (headings), Outfit (body), Amiri (Arabic).

## Implemented (2026-06-29)
- Home (hero, category grid, progress band, featured materials).
- Materi list with search + category filter chips.
- Materi detail with rich HTML rendering + robust Table of Contents navigation (BUG FIXED:
  scrollTo re-queries headings + scrollIntoView, IntersectionObserver active sync).
- Bookmark system (header badge count + /bookmark page).
- Learning progress (mark complete + home percentage).
- Floating AI Tutor chat panel with streaming (claude-sonnet-4-6).
- Tested: 100% backend (10 pytest) + 100% frontend.

## Backlog / Next
- P1: Audio murottal player (deferred by user) — likely per-ayah/surah via public API or uploads.
- P1: Import user's real HTML materi backup (admin/upload flow or seed replacement).
- P2: Deep-link via URL hash to ToC sections.
- P2: User accounts to sync bookmarks/progress across devices.
- P2: Migrate FastAPI startup/shutdown to lifespan context manager.

## Update (2026-06-29) — Interactive HTML import fix
- Problem: uploaded standalone interactive HTML books lost their design (CSS/JS stripped).
- Fix: new `MaterialContent` component renders full-document HTML inside an auto-resizing
  iframe (srcDoc, sandbox allow-scripts+same-origin) preserving original CSS/JS/design;
  simple rich-text snippets still use site styling + Table of Contents.
- Admin importer now stores the FULL original HTML (not just <body>); backend make_excerpt()
  strips head/style/script so excerpts stay clean.
- MateriDetail branches: full-doc mode = slim header + iframe (no ToC); snippet mode = hero + ToC.
- Verified: imported user's "Adab Terhadap Guru (Interaktif)" — renders identically to source.

## Update (2026-06-29) — Visual revamp + book navigation fix
- Interactive book nav error FIXED: switched iframe from srcDoc to Blob URL + fixed-height
  iframe with internal scrolling. Anchor (#bab) and data-target navigation now work exactly
  like the original standalone file (verified: #bab7->8085px, data-target bab10->9295px, stays blob:).
- Fonts: ALL Latin -> 'Comic Neue' (Google), ALL Arabic -> 'UthmanicHafs' (KFGQPC HAFS,
  @font-face from jsdelivr kfgqpc-uthmanic-script-hafs-regular/arabic.otf).
- Colors: vibrant per-category gradient themes (emerald/teal/terracotta/royal-blue/plum/rose)
  defined in src/lib/categories.js; applied to category cards, material card covers, hero.
- Icons/Illustrations: 6 custom AI-generated Islamic category illustrations (image_generation_tool)
  used as category icons + default material thumbnails.
- Thumbnails: material cards now show cover image (material.thumbnail || category illustration);
  added `thumbnail` field to backend MaterialIn + admin form field.
- Hero redesigned with multi-color gradient + floating illustration cluster.

## Update (2026-06-29) — Admin access + Dark mode
- Added visible Admin entry point: "Kelola Materi (Admin)" link in footer -> /admin (token gate).
- Dark mode (Islamic night): toggle (sun/moon) in header, persisted in localStorage 'qh_theme',
  pre-applied via inline script in index.html (no flash). Implemented via `.dark` CSS overrides
  remapping alabaster/sand/ink/white surfaces + shadcn hsl tokens + prose-quran dark colors.
  Category gradients & verse boxes retained for vibrant night look.

## Update (2026-06-29) — Context-aware AI Tutor + Disclaimer
- AI Tutor now auto-aware of the currently open material: MateriDetail dispatches
  qh-set-material/qh-clear-material; AITutor sends material_id + per-material session_id;
  backend injects stripped material text into the system prompt. Panel shows "Membahas: <title>",
  a context chip, and material-specific suggestions. Verified: tutor cites the open material.
- Added site disclaimer in footer (data-testid="site-disclaimer"): simplified Islamic content,
  refer to ustadz/kyai/ulama for deeper study.
