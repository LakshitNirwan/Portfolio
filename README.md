# Lakshit Nirwan · Comic Portfolio

A responsive comic-book developer portfolio built with React, TypeScript, Vite, Tailwind CSS and Framer Motion. Browse the illustrated archive, open project case files, or use the recruiter edition for a condensed overview.

**Live site:** https://portfolio-kappa-gold-69.vercel.app/

## Local development

```sh
npm ci
npm run dev
npm run lint
npm run build
npm run preview
```

## Content and assets

- `src/data/projects.ts`: canonical project descriptions, status, verified public links and archive art.
- `src/types/projects.ts`: project type only.
- `src/data/timeline.ts`: timeline.
- `src/assets/images/Lakshit_Nirwan_Resume.pdf`: existing résumé; replace with an approved current PDF before releasing updated application materials.
- `src/assets/images/Vector-*.webp`: compressed versions of existing comic artwork.
- `src/styles/comic.css`: comic, responsive and accessibility styles.

Use a non-production branch and pull request for changes. Vercel Git integration creates review deployments; review and approve before merging to main.
