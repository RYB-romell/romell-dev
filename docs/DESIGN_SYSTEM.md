# Romell.dev Design System

## Brand Character

Romell.dev should feel warm, formal, technically grounded, and memorable. Use editorial hierarchy and precise engineering details instead of generic gradients, neon effects, or heavy visual clutter.

## Color Tokens

### Light Mode - Warm Cream

| Token | Hex | Purpose |
|---|---|---|
| `--color-bg` | `#FBF7F0` | Page background |
| `--color-surface` | `#F3E8D8` | Tinted sections and surfaces |
| `--color-card` | `#FFFFFF` | Cards and elevated content |
| `--color-border` | `#E7D5BC` | Dividers and outlines |
| `--color-text` | `#493027` | Primary text |
| `--color-muted` | `#75503E` | Secondary text |
| `--color-accent` | `#B96D4A` | Primary actions and links |
| `--color-accent-hover` | `#86563D` | Hover state |
| `--color-highlight` | `#C28A38` | Amber emphasis and status detail |

### Dark Mode - Deep Espresso

| Token | Hex | Purpose |
|---|---|---|
| `--color-bg` | `#1A120E` | Page background |
| `--color-surface` | `#251A14` | Tinted sections and surfaces |
| `--color-card` | `#2B1F18` | Cards and elevated content |
| `--color-border` | `#3D2B22` | Dividers and outlines |
| `--color-text` | `#F4ECE1` | Primary text |
| `--color-muted` | `#C9B59E` | Secondary text |
| `--color-accent` | `#C97A54` | Primary actions and links |
| `--color-accent-hover` | `#D98B66` | Hover state |
| `--color-highlight` | `#D49B4B` | Amber emphasis and status detail |

## Typography

- **UI and body:** Plus Jakarta Sans.
- **Technical text:** JetBrains Mono for tech tags, status pills, dates, labels, and code-like metadata.
- Use a compact, clear type scale with strong contrast between heading and body sizes.
- Prefer sentence case in section headings and labels.
- Avoid overusing all-caps or oversized display text.
- Preserve comfortable line length, especially for biography and project descriptions.

## Layout

- Desktop: roomy max-width container with a strong reading column and a restrained multi-column project grid.
- Tablet: reduce columns and preserve visual hierarchy.
- Mobile: one primary column, no horizontal overflow, and large enough touch targets.
- Use consistent spacing, hairline borders, subtle surface shifts, and cards sparingly.
- Editorial projects can use numbered metadata and ruled dividers instead of decorative panels.
- Technical sections should include clear labels, dates, and status where confirmed.

## Interaction and States

- Accent is primarily for actions and meaningful emphasis.
- Amber is reserved for highlights and status cues.
- Buttons and links use clear hover and focus states.
- Support `prefers-reduced-motion`.
- Dark mode should use the espresso tokens rather than simply inverting light colors.

## Square Robot-Face Motif

- Use a custom geometric, square inline SVG icon.
- Keep corners crisp or minimally rounded; avoid cartoon-like complexity.
- Default motif proportions should align to a compact 24px or 32px UI mark.
- Include a subtle two-eye face and compact antenna or engineering detail only if it remains legible at small sizes.
- Use current text/border colors or an accent fill through CSS variables.
- The motif may appear in the header, favicon, loading marker, and section numerals.
- Do not use a rasterized logo as the source of truth.
- The SVG should include accessible labeling through its owner or use `aria-hidden="true"` when it is decorative.

## Starter Cleanup

The existing Vite starter UI, assets, and demo content must not remain in the final portfolio. The starter cleanup belongs in the implementation phase, not this documentation step.
