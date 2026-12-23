# Romell.dev V2 Design System

## Brand Character and Palette

Warm, clear, formal, technically grounded, and editorial. Avoid generic AI gradients, neon effects, and excessive decoration.

### Light Mode - Warm Cream

| Token | Hex | Purpose |
|---|---|---|
| Background | `#FBF7F0` | Main canvas |
| Surface | `#F3E8D8` | Tinted sections |
| Card | `#FFFFFF` | Content cards |
| Border | `#E7D5BC` | Rules and outlines |
| Ink | `#493027` | Primary text |
| Muted | `#75503E` | Secondary text |
| Accent | `#B96D4A` | Actions and emphasis |
| Accent hover | `#86563D` | Interactive hover |
| Amber | `#C28A38` | Status and highlight |

### Dark Mode - Deep Espresso

| Token | Hex | Purpose |
|---|---|---|
| Background | `#1A120E` | Main canvas |
| Surface | `#251A14` | Tinted sections |
| Card | `#2B1F18` | Content cards |
| Border | `#3D2B22` | Rules and outlines |
| Ink | `#F4ECE1` | Primary text |
| Muted | `#C9B59E` | Secondary text |
| Accent | `#C97A54` | Actions and emphasis |
| Accent hover | `#D98B66` | Interactive hover |
| Amber | `#D49B4B` | Status and highlight |

## Typography and Layout

- Plus Jakarta Sans for UI and body copy.
- JetBrains Mono for metadata, dates, tags, and status labels.
- Keep reading columns comfortable and layouts responsive from mobile upward.
- Use editorial rules, restrained rounded cards, and clear information hierarchy.
- All interactive elements need visible accent-colored keyboard focus and reduced-motion support.

## V2 Hybrid Architecture

- `/` — Warm Bento + Editorial Home.
- `/projects` — Full Showcase with Featured, Archive, and Mini-Builds filters.
- `/projects/:slug` — Dedicated localized Case Study page.
- Use the same design tokens across routes; case studies may use a structured editorial reading column.

## Bilingual and Interaction Patterns

- Provide a persistent EN | FR language toggle. English is the initial default; save the selection under `romell-lang` and update the root document `lang`.
- Offer a keyboard-accessible quick-jump palette on `⌘K` / `Ctrl+K`.
- The square robot mark may respond to interaction, but must remain legible, keyboard accessible, and nonessential to navigation.
- Use an explicit “Now & Building Next” card for active learning and opportunity status.

## Imagery and Profile Content

- Profile photo path: `/images/romell.jpg`.
- Project screenshots, when supplied, belong under `/images/projects/`; never render a screenshot URL without a real asset.
- Education display: B.Tech in Computer Engineering, College of Technology, University of Buea (2023–2026 · Graduated December 2026).
- Community card: AWS Student Builder Member, Active Member · Joined mid-2026. This is membership, not a certification.
- Show only the verified certifications: HP LIFE Data Science and Analytics, UNDSS BSAFE, and AWS Community Day Certificate of Participation.
- Do not show CGPA, phone numbers, matricule numbers, supervisor names, or unverified links.
