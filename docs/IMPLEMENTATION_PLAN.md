# Romell.dev Implementation Plan

## Product Goal

Build a formal, warm editorial portfolio for Romell Yenyi Boh that presents software engineering and applied AI as connected disciplines. The site must remain English-only and avoid unverified claims, fabricated metrics, and unsupported project links.

## Phase 1 - Workspace and Content Audit

- Confirm the Vite + React + TypeScript setup.
- Verify Tailwind CSS v4 and lucide-react dependencies.
- Record confirmed profile facts and flag unknown content as `[NEEDS CONFIRMATION]`.
- Inventory existing assets and remove or replace the starter UI only during the implementation phase.
- Do not modify application UI code or `index.html` during this documentation step.

## Phase 2 - Design Foundation

- Define light and dark theme tokens in `src/index.css`.
- Configure Plus Jakarta Sans and JetBrains Mono through a reliable font-loading strategy.
- Establish reusable spacing, type scale, radii, borders, focus states, and motion rules.
- Build the geometric square robot-face as an inline SVG component rather than a raster asset.
- Prepare responsive layout primitives and dark-mode behavior.

## Phase 3 - Content Schema and Project Verification

- Create typed content modules under `src/data/`.
- Use placeholders or explicit `[NEEDS CONFIRMATION]` markers until project URLs and details are provided.
- Confirm the featured project set before selecting the top three.
- Confirm TELNET contributions and which project details can be described publicly.
- Confirm skill proficiency tiers; keep Cloud and DevOps learning-oriented rather than established expertise.

## Phase 4 - Page Architecture

Build these sections in this order:

1. Header and navigation
2. Hero / positioning
3. Selected work
4. Experience
5. Skills and learning areas
6. Education
7. Contact
8. Footer

The layout should remain restrained and editorial: strong hierarchy, asymmetric but usable grids, technical metadata, and clear calls to action.

## Phase 5 - Components

- Create small, reusable components with explicit props.
- Keep sections presentational and isolate content in data modules.
- Add accessible navigation, theme controls, external links, keyboard focus, and reduced-motion support.
- Preserve semantic HTML and meaningful heading order.

## Phase 6 - Responsive and Accessibility QA

- Test narrow mobile, tablet, and desktop layouts.
- Verify text contrast in both themes.
- Verify keyboard navigation and visible focus.
- Add descriptive alternative text and `aria-label`s where needed.
- Check external-link behavior and no-JS/fallback concerns.

## Phase 7 - Validation and Delivery

- Run lint and production build.
- Verify the starter assets are no longer presented.
- Check final copy against `CONTENT_TRUTH.md`.
- Document unresolved confirmation items instead of presenting them as facts.

## Target `src/` Architecture

```text
src/
  assets/
  components/
    layout/
    ui/
    BrandMark.tsx
  data/
    profile.ts
    projects.ts
    experience.ts
    skills.ts
  sections/
    Header.tsx
    Hero.tsx
    Projects.tsx
    Experience.tsx
    Skills.tsx
    Education.tsx
    Contact.tsx
    Footer.tsx
  App.tsx
  index.css
  main.tsx
```

The architecture may be adjusted if a new reusable pattern emerges, but content should remain separated from components and no unverified project claims should enter data modules without confirmation.
