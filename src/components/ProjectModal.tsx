import { useEffect, useRef } from "react";
import type { Project } from "../types/projects";

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
  isInkMode: boolean;
}

export default function ProjectModal({ project, onClose, isInkMode }: ProjectModalProps) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    dialog?.showModal();
    document.body.classList.add("no-scroll");
    return () => {
      dialog?.close();
      document.body.classList.remove("no-scroll");
      previous?.focus();
    };
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby="case-title"
      className={`case-dialog modal-inner w-[calc(100%-2rem)] max-w-2xl border-[6px] border-black p-5 md:p-10 shadow-comic text-black ${isInkMode ? "bg-white" : "bg-comic-paper"}`}
      onCancel={event => { event.preventDefault(); onClose(); }}
      onClick={event => { if (event.target === event.currentTarget) {
        const rect = event.currentTarget.getBoundingClientRect();
        if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) onClose();
      } }}
    >
      <button autoFocus onClick={onClose} aria-label="Close case file" className="float-right ml-3 border-4 border-black px-3 py-1 font-display text-xl bg-comic-red text-black">X</button>
      <span className="inline-block border-2 border-black bg-white px-2 font-bold text-sm">{project.status}</span>
      <h2 id="case-title" className="font-display text-4xl md:text-5xl mt-2">{project.title}</h2>
      <p className="font-bold text-xl text-gray-700 mb-5">{project.desc}</p>
      <p className="border-y-4 border-black py-5 mb-5 text-lg leading-relaxed">{project.fullDesc}</p>
      {project.highlights && <section className="mb-5">
        <h3 className="font-display text-2xl mb-2">MISSION BRIEF</h3>
        <ul className="list-disc pl-6 space-y-1">{project.highlights.map(detail => <li key={detail}>{detail}</li>)}</ul>
      </section>}
      {project.architecture && <section className="mb-5">
        <h3 className="font-display text-2xl mb-2">SYSTEM BLUEPRINT</h3>
        <p className="bg-white border-2 border-black p-3 font-bold">{project.architecture}</p>
      </section>}
      <h3 className="font-display text-2xl mb-3">TECH STACK</h3>
      <div className="flex flex-wrap gap-2 mb-6">{project.techStack.map(tech => <span key={tech} className="border-2 border-black px-3 py-1 bg-comic-yellow font-bold">{tech}</span>)}</div>
      <div className="flex flex-wrap gap-3">
        {project.githubLink && <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className="comic-action bg-comic-cyan">SOURCE CODE</a>}
        {project.liveLink && <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className="comic-action bg-comic-red">LIVE DEMO</a>}
        {!project.githubLink && !project.liveLink && <p className="text-gray-700">Public source and demo not listed.</p>}
      </div>
    </dialog>
  );
}
