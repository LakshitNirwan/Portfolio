# Comic Portfolio · Lakshit Nirwan

A comic-book themed software engineering portfolio. The site presents my projects as missions and illustrated archive panels, with case files that explain how selected projects work.

**[View live portfolio](https://portfolio-kappa-gold-69.vercel.app/)**

## Explore the site

- **Origin Story:** introduction, animated hero, and an ink-variant toggle for the comic cover.
- **Mission Log:** featured projects with direct access to their case files.
- **The Archives:** seven illustrated project panels with project descriptions, status, technology, and available repository and deployment links. The archive uses CSS clip-paths on desktop and stacked panels on smaller screens.
- **Live case files:** project screenshots with zoom, interactive architecture explanations, and project-specific demonstrations.
- **Contact:** direct contact links and a downloadable résumé via the **Download Dossier** button.

### Featured case files

| Project | What you can explore |
| --- | --- |
| [STRIDE](https://github.com/LakshitNirwan/STRIDE) | Public sign-in screen, graph/API/pathfinder architecture, and an interactive Dijkstra demonstration using a public SJT ground-floor data sample. The sample is illustrative and not live walking directions; the full [campus application](https://stridee-ecru.vercel.app/) requires campus sign-in. |
| [Creativity Club](https://github.com/tejeswinisure/CC) | Screenshots and architecture of the team-built club website, plus an optional embedded view of its actual [Domains page](https://cc-jy3r.vercel.app/domains), with a direct link if the embed is unavailable. |
| AICASA | Proposed architecture and illustrative evidence-verification workflow for ongoing, authorized LLM security assessment research. This is a research case file, not a claim of a deployed system or trained-model results. |

## Technology

- **React 19 and TypeScript:** component-based UI, typed project data, shared UI state.
- **Vite:** development server, production build, bundled assets and résumé URL.
- **Tailwind CSS and custom CSS:** responsive layouts, comic panels, halftone textures, and typography.
- **Framer Motion:** animated transitions, hover feedback, and visual effects.
- **Vercel:** production hosting and branch previews.

## Run locally

Prerequisites: Node.js 24 and npm.

```bash
git clone https://github.com/LakshitNirwan/Portfolio.git
cd Portfolio
npm ci
npm run dev
```

Open the local URL printed by Vite. The portfolio is a client-side application; no separate backend or database is required. The external project links and embedded live page require an internet connection.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Type-check and create the production bundle in `dist/` |
| `npm run preview` | Serve the built bundle locally after a build |
| `npm run lint` | Run ESLint against the repository |

After a local build, use `npm run preview` to verify the archive panels, case files, ink variant, outbound links, and résumé download.

## Project structure

```text
src/
├── App.tsx                     # Shared theme, project modal state, navigation
├── sections/
│   ├── Home.tsx                # Origin story and featured mission log
│   ├── About.tsx               # About and timeline content
│   ├── Work.tsx                # Illustrated project archive
│   └── Contact.tsx             # Contact actions and résumé download
├── components/
│   ├── ComicBlock.tsx          # Archive panel rendering
│   ├── ProjectModal.tsx        # Shared project details dialog
│   └── LiveCaseFile.tsx        # Interactive case file content
├── data/
│   ├── projects.ts            # Shared project descriptions and links
│   ├── featuredProjects.ts     # Mission log selection
│   ├── liveCaseFiles.ts        # Screenshot and architecture content
│   └── strideDemoGraph.ts      # Public sample graph and local demo logic
├── styles/comic.css            # Comic-specific styles and responsive archive
└── assets/                     # Illustrations, screenshots, résumé
```

## Deployment

The production site is hosted on [Vercel](https://portfolio-kappa-gold-69.vercel.app/). Git-integrated preview deployments allow changes to be reviewed before merging into `main`.
