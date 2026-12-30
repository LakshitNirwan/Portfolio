export interface Project {
  id: number;
  title: string;
  desc: string;
  fullDesc: string;
  techStack: string[];
  githubLink?: string;
  liveLink?: string;
  status: "Deployed" | "In research" | "Project" | "Design";
  highlights?: string[];
  architecture?: string;

  clipClass: string;
  textXY: string;
  bgGray: string;
  bgColor: string;
  textColor: string;
  textureGray: string;
  textureColor: string;
  bgImage: string;
  bgSettings: string;
}
