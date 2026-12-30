import strideSignIn from "../assets/case-files/stride-sign-in.jpg";
import ccHome from "../assets/case-files/cc-home.jpg";
import ccDomains from "../assets/case-files/cc-domains.jpg";

export type CaseScreenshot = {
  image: string;
  alt: string;
  caption: string;
  url: string;
};

export type BlueprintStep = { label: string; description: string };

export type LiveCaseData = {
  kind: "stride" | "club" | "research";
  screenshots: CaseScreenshot[];
  blueprint: BlueprintStep[];
  note: string;
};

export const liveCaseFiles: Partial<Record<number, LiveCaseData>> = {
  3: {
    kind: "stride",
    screenshots: [
      { image: strideSignIn, alt: "STRIDE public sign-in screen, showing the campus wayfinding identity and access form", caption: "Public entry screen · deployed STRIDE, December 2026. The full map requires campus sign-in.", url: "https://stridee-ecru.vercel.app/" },
    ],
    blueprint: [
      { label: "PostgreSQL graph", description: "Campus nodes and edges are stored in the relational database." },
      { label: "Express graph API", description: "The backend retrieves a building graph through /api/graph/:building." },
      { label: "React pathfinder", description: "The client-side usePathfinder hook computes Dijkstra shortest paths over weighted graph edges, with floor-transition handling." },
      { label: "SVG map canvas", description: "MapCanvas renders the active floor, highlighted path, room markers and navigation controls." },
    ],
    note: "Architecture based on the public STRIDE repository. The mini-demo uses a public same-floor data excerpt; it is not a screenshot of an authenticated session or a live navigation service.",
  },
  2: {
    kind: "club",
    screenshots: [
      { image: ccHome, alt: "Creativity Club homepage hero with the CREATE CARVE CAPTIVATE links and cyan starfield", caption: "Public homepage hero · cropped to focus on the interface.", url: "https://cc-jy3r.vercel.app/" },
      { image: ccDomains, alt: "Creativity Club Domains page with its geometric backdrop and expressive cyan headline", caption: "Public Domains page · a section of the club’s interactive visual experience.", url: "https://cc-jy3r.vercel.app/domains" },
    ],
    blueprint: [
      { label: "React Router", description: "Routes map the homepage, About, Board, Events, Domains and other pages into the shared navigation and footer." },
      { label: "React components", description: "Reusable components implement the hero, domain puzzle, carousels and custom cursor." },
      { label: "Framer Motion", description: "Motion components reveal sections and animate page content." },
      { label: "Canvas & Three.js", description: "Canvas starfield projection and a React Three Fiber shader component provide visual effects; the Domains puzzle uses SVG shapes." },
    ],
    note: "Screenshots captured from the deployed club site; the live demo opens the original public Domains route. The site is a team project.",
  },
  7: {
    kind: "research",
    screenshots: [],
    blueprint: [
      { label: "Controlled assessment", description: "Proposed authorized tests use synthetic inputs and explicit security expectations." },
      { label: "Evidence verification", description: "Planned independent validation marks whether an observed response satisfies the expected boundary." },
      { label: "Historical assessment data", description: "A proposed curated dataset records validated outcomes and context for research evaluation." },
      { label: "Task-specific ML", description: "A planned learning model uses validated historical data to inform subsequent assessment decisions. Training and results are not claimed." },
    ],
    note: "AICASA is ongoing research. This is a proposed architecture and illustrative workflow, not a deployed application or measured experimental result.",
  },
};
