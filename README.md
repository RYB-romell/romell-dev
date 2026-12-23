# Romell.dev

Personal portfolio for Romell Yenyi Boh, focused on software engineering, full-stack development, applied AI, and intelligent systems.

## Stack

- Vite
- React
- TypeScript
- Tailwind CSS v4
- lucide-react

## Local Development

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production Build

```bash
npm run build
```

Preview the production build with:

```bash
npm run preview
```

## Content Updates

- Update project repositories in `src/data/projects.ts` by setting a project's `repoUrl`.
- Keep repository values `undefined` until a verified public URL is available.
- Add project screenshots under `public/images/projects/`.
- Add a downloadable CV PDF under `public/resume/`, then replace the résumé state and request action in `src/components/AboutSection.tsx`.
- Project data, experience, profile facts, and skills are maintained in `src/data/`.
