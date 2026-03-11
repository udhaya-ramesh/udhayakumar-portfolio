# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Workspace Overview

This workspace contains two versions of Udhayakumar Rameshkumar's personal portfolio website:

- **`udhaya_portfolio/udhaya_portfolio/`** — New project (React 19 + Vite 7 + TypeScript). Currently scaffolded from the Vite template with no portfolio content yet.
- **`udhaya_portfolio_old/`** — Previous portfolio (Next.js 16 App Router + Tailwind CSS v4 + TypeScript). Fully built single-page portfolio with static export.

## Commands

### New project (`udhaya_portfolio/udhaya_portfolio/`)
```
npm run dev       # Vite dev server
npm run build     # TypeScript check + Vite production build
npm run lint      # ESLint
npm run preview   # Preview production build
```

### Old project (`udhaya_portfolio_old/`)
```
npm run dev       # Next.js dev server (Turbopack)
npm run build     # Static export to out/
npm run lint      # ESLint
```

No test framework is configured in either project.

## Architecture — Old Portfolio (reference for migration)

- **Framework**: Next.js 16 App Router, static export (`output: "export"` in `next.config.ts`), images unoptimized.
- **Styling**: Tailwind CSS v4 via `@tailwindcss/postcss`. Custom theme in `src/app/globals.css` using `@theme` directive. Color scheme: amber primary (`#f59e0b`) on near-black bg (`#09090f`).
- **Data layer**: All portfolio content centralized in `src/data/portfolio.ts` (~3000 lines) — personal info, experience, skills, projects, education, certificates, nav links. Components import from this file.
- **Single page layout**: `src/app/page.tsx` renders sections in order: Navbar → Hero → About → Experience → Skills → Projects → Education → Certificates → Contact → Footer.
- **Component organization**:
  - `src/components/layout/` — Navbar, Footer
  - `src/components/sections/` — Hero, About, Experience, Skills, Projects, Education, Certificates, Contact
  - `src/components/ui/` — ScrollReveal (IntersectionObserver animation wrapper)
- **Client vs server split**: `Navbar`, `Hero`, `Certificates`, `ScrollReveal` are `"use client"` (need browser APIs). All other section components are server components.
- **Path alias**: `@/*` → `./src/*`
- **Static assets**: `public/certificates/` has PDFs organized by category; `public/udhaya_photo.png` for profile.
- **Custom CSS classes**: `glass-card`, `gradient-card`, `btn-glow`, `gradient-text`, `glow-sm/md/lg`, `terminal`, `timeline-line/dot`, `section-divider`, `ambient-orb`, `skill-bar`, `animate-fade-in-up`, `animate-float`, `animate-delay-{100-700}`.
- **Fonts**: Inter (sans), JetBrains Mono (mono), Space Grotesk — loaded from Google Fonts in layout.tsx.

## Architecture — New Portfolio

- **Framework**: React 19 + Vite 7 with `@vitejs/plugin-react`.
- **TypeScript**: Strict mode with `noUnusedLocals` and `noUnusedParameters` enforced.
- **Status**: Fresh template — `App.tsx` is still the default Vite counter. Portfolio content, components, and styling need to be built or migrated from the old project.
- **No Tailwind** configured yet (only plain CSS).
