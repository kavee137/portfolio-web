import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import type { ProjectItem } from '@/types/portfolio';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#140a05]/80 p-4 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} details`}
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[26px] border border-[#141414]/15 bg-[#faf8f5] text-[#141414] shadow-2xl dark:border-white/15 dark:bg-[#140e0b] dark:text-[#f7f3ee]"
          >
            <div className="hero-ember-gradient flex items-center justify-between px-6 py-4 text-white">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-semibold text-[#ffbe76]">
                  PROJECT {project.index}
                </span>
                <span className="text-white/40">/</span>
                <span className="font-mono text-xs text-white/90 uppercase">
                  {project.badge}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#141414] transition-colors hover:bg-[#141414] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              {project.thumbnailSrc && (
                <div className="mb-6 overflow-hidden rounded-2xl border border-[#141414]/10 bg-white dark:border-white/10">
                  <img
                    src={project.thumbnailSrc}
                    alt={project.thumbnailAlt || project.title}
                    className="max-h-72 w-full object-contain object-center"
                  />
                </div>
              )}

              <h3 className="font-display text-4xl tracking-wide text-[#141414] dark:text-[#f7f3ee] sm:text-5xl">
                {project.title.toUpperCase()}
              </h3>
              <p className="mt-1 font-serif-editorial text-2xl italic text-[#d9480f] dark:text-[#ff8a2b]">
                {project.category}
              </p>

              <p className="mt-4 text-base leading-relaxed text-[#3d3a36] dark:text-white/80">
                {project.description}
              </p>

              <div className="mt-6 rounded-2xl border border-[#141414]/10 bg-white p-5 dark:border-white/10 dark:bg-[#1e1511]">
                <p className="font-mono text-[11px] font-medium tracking-[0.18em] text-[#706b64] uppercase dark:text-white/55">
                  Key Highlights
                </p>
                <ul className="mt-3 space-y-2">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#141414] dark:text-white/90"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#d9480f] dark:bg-[#ff8a2b]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[#141414]/12 bg-white px-3 py-1 font-mono text-[11px] text-[#3d3a36] dark:border-white/10 dark:bg-[#1e1511] dark:text-white/80"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#141414]/10 pt-5 dark:border-white/10">
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#d9480f] px-6 py-3 font-mono text-xs font-medium tracking-[0.16em] text-white uppercase transition-colors hover:bg-[#141414] dark:hover:bg-white dark:hover:text-[#141414]"
                  >
                    <span>Open {project.liveLabel || 'Live Project'}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#141414]/15 bg-white px-4 py-2 font-mono text-[11px] text-[#3d3a36] dark:border-white/12 dark:bg-[#1e1511] dark:text-white/75">
                    {project.urlNote || project.badge}
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
