import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ExternalLink, Maximize2, Plus, X } from 'lucide-react';
import {
  PROJECT_CATEGORIES,
  ProjectCategory,
  ProjectItem,
} from '../../data/portfolioData';
import ProjectPreviewArtwork from '../ProjectPreviewArtwork';

interface ProjectsSectionProps {
  projects: ProjectItem[];
  onOpenAdmin: () => void;
}

export default function ProjectsSection({ projects, onOpenAdmin }: ProjectsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('Barchasi');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    selectedCategory === 'Barchasi'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-10 md:px-10 md:py-14">
      {/* Header + Counter */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end"
      >
        <div>
          <div className="flex items-center gap-2.5 font-mono text-xs tracking-[0.18em] text-[#C9A76A] tabular-nums">
            <span>03</span>
            <span aria-hidden="true">·</span>
            <span>LOYIHALARIM GALEREYASI</span>
          </div>
          <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F5F5F5] sm:text-5xl text-balance">
            Yaratilgan veb-loyihalar
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-sm text-[#999DA8]">
          <span className="font-mono tabular-nums text-[#F5F5F5]">
            Jami loyihalar: <strong className="text-[#C9A76A]">{projects.length} ta</strong>
          </span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums">
            Ko‘rsatilmoqda: {filteredProjects.length} ta
          </span>
          <button
            type="button"
            onClick={onOpenAdmin}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#C9A76A]/45 bg-[#11131A] px-3 py-1.5 text-xs font-medium text-[#C9A76A] transition-colors hover:bg-[#C9A76A] hover:text-[#08090D] whitespace-nowrap shrink-0"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Sayt qo‘shish</span>
          </button>
        </div>
      </motion.div>

      {/* Filter Tabs */}
      <div
        role="tablist"
        aria-label="Loyihalarni toifalash"
        className="mt-8 flex flex-wrap items-center gap-2"
      >
        {PROJECT_CATEGORIES.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelectedCategory(category)}
              className={`rounded-lg px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A76A] ${
                isActive
                  ? 'bg-[#C9A76A] text-[#08090D]'
                  : 'border border-white/10 bg-[#11131A] text-[#999DA8] hover:border-[#C9A76A]/45 hover:text-[#F5F5F5]'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* 18-Project Gallery Grid */}
      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredProjects.map((project, idx) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: Math.min(idx * 0.03, 0.35) }}
            className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#11131A]/90 transition-all duration-200 hover:-translate-y-1 hover:border-[#C9A76A]/55"
          >
            {/* Interactive Preview Visual */}
            <div
              onClick={() => setActiveProject(project)}
              className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden border-b border-white/10"
            >
              <ProjectPreviewArtwork project={project} />
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveProject(project);
                }}
                aria-label={`${project.title} loyihasini kattalashtirib ko‘rish`}
                className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-[#08090D]/80 text-[#F5F5F5] opacity-0 transition-opacity duration-200 group-hover:opacity-100 hover:border-[#C9A76A] hover:text-[#C9A76A] focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A76A]"
              >
                <Maximize2 className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Card Body */}
            <div className="flex flex-1 flex-col justify-between p-5">
              <div>
                <div className="flex items-center gap-2 text-xs text-[#999DA8]">
                  <span className="font-mono text-[#C9A76A] tabular-nums">{project.number}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.category}</span>
                </div>

                <h2 className="mt-2 font-display text-xl font-semibold text-[#F5F5F5] transition-colors group-hover:text-[#C9A76A]">
                  {project.title}
                </h2>

                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#999DA8]">
                  {project.description}
                </p>
              </div>

              <div className="mt-5 border-t border-white/10 pt-4">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] font-mono text-[#607DAB]">
                  {project.technologies.map((tech, tIdx) => (
                    <span key={tech} className="inline-flex items-center gap-2.5">
                      {tIdx > 0 && <span aria-hidden="true">·</span>}
                      <span>{tech}</span>
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="rounded-lg border border-white/10 bg-[#08090D] px-3.5 py-2 text-xs font-medium text-[#F5F5F5] transition-colors hover:border-[#C9A76A]/50 hover:text-[#C9A76A] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A76A]"
                  >
                    Batafsil
                  </button>

                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#C9A76A] px-3.5 py-2 text-xs font-semibold text-[#08090D] transition-colors hover:bg-[#d8b87d] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F5F5]"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Detailed Project Modal */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          onClick={() => setActiveProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-[#C9A76A]/35 bg-[#11131A] shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setActiveProject(null)}
              aria-label="Oynani yopish"
              className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-[#08090D]/90 text-[#F5F5F5] transition-colors hover:border-[#C9A76A] hover:text-[#C9A76A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A76A]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="aspect-[16/9] w-full border-b border-white/10">
              <ProjectPreviewArtwork project={activeProject} large />
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex items-center gap-2.5 text-xs font-mono text-[#999DA8]">
                <span className="text-[#C9A76A] tabular-nums">{activeProject.number}</span>
                <span aria-hidden="true">·</span>
                <span>{activeProject.category}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#607DAB]">{activeProject.technologies.join(' · ')}</span>
              </div>

              <h3
                id="modal-project-title"
                className="mt-2 font-display text-2xl font-semibold text-[#F5F5F5] sm:text-3xl"
              >
                {activeProject.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#999DA8] sm:text-base">
                {activeProject.description}
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                <span className="truncate max-w-xs font-mono text-xs text-[#999DA8]">
                  {activeProject.url}
                </span>

                <a
                  href={activeProject.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#C9A76A] px-5 py-2.5 text-sm font-semibold text-[#08090D] transition-colors hover:bg-[#d8b87d] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F5F5]"
                >
                  <span>Saytni ochish (Live Demo)</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
