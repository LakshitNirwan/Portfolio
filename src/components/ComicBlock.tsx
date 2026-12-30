import type { Project } from "../types/projects";

interface ComicBlockProps {
  project: Project;
  isInkMode: boolean;
  onOpenModal: (project: Project) => void;
  compact?: boolean;
  artReady: boolean;
}
export default function ComicBlock({ project, isInkMode, onOpenModal, compact, artReady }: ComicBlockProps) {
  return (
    <button
      type="button"
      onClick={() => onOpenModal(project)}
      aria-label={`Open ${project.title} case file: ${project.desc}`}
      className={`archive-panel group ${project.clipClass} ${project.bgSettings} ${isInkMode ? "bg-white grayscale" : project.bgColor} ${compact ? "archive-compact" : ""}`}
      style={{ backgroundImage: compact || !artReady ? undefined : `url(${project.bgImage})` }}
    >
      <span aria-hidden="true" className={`absolute inset-0 opacity-20 pointer-events-none ${isInkMode ? project.textureGray : project.textureColor}`} />
      <span className={`archive-caption ${project.textXY}`}>
        <span className="text-xs font-bold bg-black text-white px-2 rounded-sm">#{String(project.id).padStart(2,"0")} · {project.status}</span>
        <span className="font-display text-2xl md:text-3xl leading-tight block">{project.title}</span>
        <span className="text-xs sm:text-sm font-bold leading-tight block">{project.desc}</span>
      </span>
    </button>
  );
}
