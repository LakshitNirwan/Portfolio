import type { Project } from "../data/projects";
import type { Project as BaseProject } from "../types/projects";

interface ComicBlockProps {
  project: Project;
  isInkMode: boolean;
  onOpenModal: (project: BaseProject) => void;
}

export default function ComicBlock({ project, isInkMode, onOpenModal }: ComicBlockProps) {
  return (
    <button
      type="button"
      onClick={() => onOpenModal(project)}
      aria-label={`Open ${project.title} case file: ${project.desc}`}
      className={`archive-panel group ${project.clipClass} ${project.bgSettings} ${isInkMode ? "bg-white grayscale" : project.bgColor}`}
      style={{ backgroundImage: `url(${project.bgImage})` }}
    >
      <span
        aria-hidden="true"
        className={`absolute inset-0 opacity-20 pointer-events-none ${isInkMode ? project.textureGray : project.textureColor}`}
      />
      <span className={`archive-caption ${project.textXY}`}>
        <span className="archive-status text-xs font-bold">#{String(project.id).padStart(2, "0")} · {project.status}</span>
        <span className="archive-title font-display text-2xl md:text-3xl leading-tight block">{project.title}</span>
        <span className="archive-description text-xs sm:text-sm font-bold leading-tight block">{project.desc}</span>
      </span>
    </button>
  );
}
