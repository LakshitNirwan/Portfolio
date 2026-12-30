import { projects } from "./projects";
import type { Project } from "../types/projects";

type FeaturedProject = Project & { status: "Deployed" | "In research" };

export const featuredProjects: FeaturedProject[] = [
  {
    ...projects[2],
    title: "STRIDE",
    desc: "CAMPUS NAVIGATION",
    fullDesc: "A full-stack spatial navigation platform for VIT Vellore. STRIDE (formerly Atlas) computes multi-floor and inter-building routes across a campus graph and shows them on interactive maps.",
    techStack: ["REACT", "NODE.JS", "EXPRESS", "POSTGRESQL", "DIJKSTRA", "SVG"],
    githubLink: "https://github.com/LakshitNirwan/STRIDE",
    liveLink: "https://stridee-ecru.vercel.app/",
    status: "Deployed",
  },
  {
    ...projects[1],
    title: "CC WEBSITE",
    desc: "CREATIVITY CLUB",
    fullDesc: "Official Creativity Club website, built by a three-person team. I led frontend development and coordinated the project.",
    techStack: ["REACT", "TAILWIND CSS", "FRAMER MOTION", "THREE.JS"],
    githubLink: "https://github.com/tejeswinisure/CC",
    liveLink: "https://cc-jy3r.vercel.app/",
    status: "Deployed",
  },
  {
    ...projects[6],
    title: "AICASA",
    desc: "AI SECURITY RESEARCH",
    fullDesc: "An ongoing computer science capstone exploring adaptive security assessment of explicitly authorized LLM applications. The research is focused on defensively evaluating security boundaries and learning from validated assessment evidence.",
    techStack: ["PYTHON", "MACHINE LEARNING (PLANNED)", "LLM EVALUATION"],
    githubLink: "",
    liveLink: "#",
    status: "In research",
  },
];
