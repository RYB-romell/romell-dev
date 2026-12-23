# Romell.dev V2 Implementation Plan

## Goal

Evolve the single-page portfolio into a bilingual English/French hybrid portfolio with a warm editorial home, a browsable project showcase, and dedicated project case studies. Keep all claims and links tied to verified content in `CONTENT_TRUTH.md`.

## Hybrid Route Architecture

- `/` — Warm Bento + Editorial Home, with profile, focus, experience, skills, education, community, certifications, “Now & Building Next”, and contact.
- `/projects` — Full project showcase with Featured, Archive, and Mini-Builds filters.
- `/projects/:slug` — Dedicated case-study page driven by project data and localized content.
- Vercel rewrites all SPA paths to `/index.html` so direct navigation and refreshes work.

## Phase A - Routing, Documentation, i18n, and Data

- Install `react-router-dom` and add route declarations.
- Add the Vercel SPA rewrite configuration.
- Add an EN | FR language context persisted under `romell-lang`; synchronize the document language.
- Provide complete interface copy in English and French.
- Extend profile, projects, experience, and skills data with typed bilingual content.
- Keep missing project repository URLs undefined. Do not create media links unless assets exist.

## Phase B - V2 Interface

- Rebuild the home page as Warm Bento + Editorial while retaining the existing warm cream/espresso system.
- Add a persistent EN | FR toggle and an accessible `⌘K` / `Ctrl+K` quick-jump palette.
- Make the square robot mark interactive without compromising keyboard or screen-reader access.
- Add “Now & Building Next”, education (2023–2026), community membership, and the three verified certifications.
- Build `/projects` filters for Featured, Archive, and Mini-Builds.
- Build `/projects/:slug` from localized project descriptions, architecture flow, challenges, and screenshots only when available.
- Use `/images/romell.jpg` for the profile photo.

## Phase C - Validation and Release

- Verify direct route loads and refreshes for all three route shapes.
- Test language persistence, page language attributes, keyboard operation, mobile layouts, and reduced motion.
- Check that all published project URLs and profile claims match the verified content.
- Run TypeScript checks, lint, and a production build.

## Target Architecture

```text
src/
  components/
  data/
    profile.ts
    projects.ts
    experience.ts
    skills.ts
  i18n/
    LanguageContext.tsx
    translations.ts
  App.tsx
  main.tsx
```

Assets, including the profile image and project screenshots, belong under `public/images/`. The downloadable CV belongs under `public/resume/` only after a verified PDF is supplied.
