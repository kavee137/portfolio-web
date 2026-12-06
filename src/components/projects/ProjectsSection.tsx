import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Bus,
  Calculator,
  Globe,
  QrCode,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { GrainOverlay } from '@/components/animations/GrainOverlay';
import { RevealText } from '@/components/animations/RevealText';
import { PROJECTS } from '@/data/projects';
import { SITE_CONFIG } from '@/data/site';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { gsap } from '@/lib/gsap';
import type { ProjectCategoryGroup, ProjectIconKind, ProjectItem } from '@/types/portfolio';
import { ProjectDetailModal } from './ProjectDetailModal';

type ProjectFilter = 'ALL' | ProjectCategoryGroup;

const PROJECT_FILTERS: { key: ProjectFilter; label: string }[] = [
  { key: 'ALL', label: 'All Projects' },
  { key: 'MOBILE', label: 'Mobile Apps' },
  { key: 'WEB', label: 'Frontend Web' },
];

function ProjectIcon({ kind }: { kind: ProjectIconKind }) {
  const iconClass = 'h-5 w-5 text-white';
  switch (kind) {
    case 'qr':
      return <QrCode className={iconClass} />;
    case 'web':
      return <Globe className={iconClass} />;
    case 'bus':
      return <Bus className={iconClass} />;
    case 'ai':
      return <Sparkles className={iconClass} />;
    case 'calculator':
      return <Calculator className={iconClass} />;
  }
}

export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('ALL');

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'ALL') return PROJECTS;
    return PROJECTS.filter((p) => p.group === activeFilter);
  }, [activeFilter]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.project-card',
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.07,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion, activeFilter]);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative bg-[#faf8f5] py-14 transition-colors duration-300 dark:bg-[#0c0807] sm:py-20 lg:py-24"
    >
      <div className="w-full px-3 sm:px-5 lg:px-6">
        {/* Hero-Consistent Editorial Container */}
        <div className="overflow-hidden rounded-[26px] border border-[#141414]/10 bg-white p-6 shadow-[0_24px_70px_-30px_rgba(20,10,5,0.14)] transition-colors duration-300 dark:border-white/10 dark:bg-[#140e0b] sm:rounded-[32px] sm:p-10 lg:p-14">
          {/* Header Row */}
          <div className="flex flex-col justify-between gap-6 border-b border-[#141414]/10 pb-8 dark:border-white/10 lg:flex-row lg:items-end">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#141414]/12 bg-[#faf8f5] px-3.5 py-1 dark:border-white/12 dark:bg-[#1e1511]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#d9480f] dark:bg-[#ff8a2b]" />
                <span className="font-mono text-[10px] tracking-[0.22em] text-[#3d3a36] uppercase dark:text-white/75">
                  03 / Selected Work
                </span>
              </div>
              <RevealText>
                <h2 className="mt-4 font-display text-[clamp(2.8rem,6.5vw,5.2rem)] leading-[0.9] tracking-[0.01em] text-[#141414] dark:text-[#f7f3ee]">
                  FEATURED WORK.
                </h2>
              </RevealText>
              <p className="mt-2 font-serif-editorial text-2xl italic text-[#d9480f] dark:text-[#ff8a2b] sm:text-3xl">
                Published Mobile Apps &amp; Frontend Builds
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div
                className="flex flex-wrap gap-1.5 rounded-full border border-[#141414]/12 bg-[#faf8f5] p-1.5 dark:border-white/12 dark:bg-[#1e1511]"
                role="tablist"
                aria-label="Filter projects"
              >
                {PROJECT_FILTERS.map((filter) => {
                  const selected = activeFilter === filter.key;
                  return (
                    <button
                      key={filter.key}
                      role="tab"
                      aria-selected={selected}
                      type="button"
                      onClick={() => setActiveFilter(filter.key)}
                      className={`relative rounded-full px-4 py-2 font-mono text-[11px] tracking-[0.14em] uppercase transition-colors ${
                        selected
                          ? 'text-white dark:text-[#141414]'
                          : 'text-[#3d3a36] hover:text-[#141414] dark:text-white/70 dark:hover:text-white'
                      }`}
                    >
                      {selected && (
                        <motion.span
                          layoutId="project-filter-pill"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                          className="absolute inset-0 rounded-full bg-[#141414] dark:bg-white"
                        />
                      )}
                      <span className="relative z-10">{filter.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Compact Modern Editorial Grid */}
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => {
              const hasBgImage = Boolean(project.thumbnailSrc);
              return (
                <article
                  key={project.id}
                  className={`project-card group relative flex flex-col justify-between overflow-hidden rounded-[22px] border p-6 transition-all duration-300 hover:-translate-y-1 sm:p-7 ${
                    hasBgImage
                      ? 'border-[#141414]/15 bg-[#120b08] text-white shadow-[0_22px_55px_-24px_rgba(20,10,5,0.4)] hover:border-[#d9480f]/75 hover:shadow-[0_26px_65px_-22px_rgba(217,72,15,0.35)] dark:border-white/15'
                      : 'border-[#141414]/10 bg-[#faf8f5] hover:border-[#d9480f]/50 hover:bg-white hover:shadow-[0_24px_55px_-24px_rgba(217,72,15,0.22)] dark:border-white/10 dark:bg-[#1e1511] dark:hover:border-[#ff8a2b]/60 dark:hover:bg-[#261a15]'
                  }`}
                >
                  {/* Optional Background Image with Editorial Readability Scrim */}
                  {hasBgImage && project.thumbnailSrc && (
                    <>
                      <img
                        src={project.thumbnailSrc}
                        alt={project.thumbnailAlt || project.title}
                        loading="lazy"
                        decoding="async"
                        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#110a07]/95 via-[#110a07]/82 to-[#110a07]/62 transition-opacity duration-300 group-hover:via-[#110a07]/76 group-hover:to-[#110a07]/54"
                      />
                    </>
                  )}

                  <div className="relative z-10">
                    {/* Card Top Bar */}
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span
                          className={`inline-flex h-10 w-10 items-center justify-center rounded-xl transition-colors duration-300 ${
                            hasBgImage
                              ? 'bg-[#d9480f] shadow-lg group-hover:bg-[#f76707]'
                              : 'bg-[#141414] group-hover:bg-[#d9480f] dark:bg-[#2d1e17]'
                          }`}
                        >
                          <ProjectIcon kind={project.iconKind} />
                        </span>
                        <span
                          className={`font-display text-2xl transition-colors ${
                            hasBgImage
                              ? 'text-white/65 group-hover:text-[#ffbe76]'
                              : 'text-[#141414]/35 group-hover:text-[#d9480f] dark:text-white/25 dark:group-hover:text-[#ff8a2b]'
                          }`}
                        >
                          {project.index}
                        </span>
                      </div>

                      <span
                        className={`rounded-full px-3 py-1 font-mono text-[10px] font-medium tracking-[0.14em] uppercase ${
                          hasBgImage
                            ? 'border border-white/25 bg-black/45 text-[#ffbe76] backdrop-blur-sm'
                            : 'border border-[#d9480f]/25 bg-white text-[#d9480f] dark:border-[#ff8a2b]/30 dark:bg-[#140e0b] dark:text-[#ff8a2b]'
                        }`}
                      >
                        {project.badge}
                      </span>
                    </div>

                    {/* Title & Category */}
                    <h3
                      className={`mt-6 text-2xl font-semibold tracking-tight ${
                        hasBgImage
                          ? 'text-white'
                          : 'text-[#141414] dark:text-[#f7f3ee]'
                      }`}
                    >
                      {project.title}
                    </h3>
                    <p
                      className={`mt-1 font-serif-editorial text-lg italic ${
                        hasBgImage
                          ? 'text-[#ffbe76]'
                          : 'text-[#d9480f] dark:text-[#ff8a2b]'
                      }`}
                    >
                      {project.category}
                    </p>

                    {/* Concise Description */}
                    <p
                      className={`mt-3 text-sm leading-relaxed ${
                        hasBgImage
                          ? 'text-white/88'
                          : 'text-[#3d3a36] dark:text-white/75'
                      }`}
                    >
                      {project.description}
                    </p>

                    {/* Compact Tech Pills */}
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.technologies.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className={`rounded-full px-2.5 py-1 font-mono text-[10px] ${
                            hasBgImage
                              ? 'border border-white/20 bg-black/40 text-white/90 backdrop-blur-sm'
                              : 'border border-[#141414]/10 bg-white text-[#3d3a36] dark:border-white/10 dark:bg-[#120c09] dark:text-white/80'
                          }`}
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 4 && (
                        <span
                          className={`rounded-full px-2.5 py-1 font-mono text-[10px] ${
                            hasBgImage
                              ? 'border border-white/20 bg-black/40 text-white/75 backdrop-blur-sm'
                              : 'border border-[#141414]/10 bg-white text-[#706b64] dark:border-white/10 dark:bg-[#120c09] dark:text-white/55'
                          }`}
                        >
                          +{project.technologies.length - 4}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Action Footer */}
                  <div
                    className={`relative z-10 mt-7 flex items-center justify-between gap-3 border-t pt-4 ${
                      hasBgImage
                        ? 'border-white/20'
                        : 'border-[#141414]/10 dark:border-white/10'
                    }`}
                  >
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-[11px] font-medium tracking-[0.14em] uppercase transition-colors ${
                          hasBgImage
                            ? 'bg-white text-[#141414] hover:bg-[#d9480f] hover:text-white'
                            : 'bg-[#141414] text-white hover:bg-[#d9480f] dark:bg-white dark:text-[#141414] dark:hover:bg-[#d9480f] dark:hover:text-white'
                        }`}
                      >
                        <span>{project.liveLabel || 'Open Link'}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <span
                        className={`font-mono text-[11px] ${
                          hasBgImage
                            ? 'text-white/75'
                            : 'text-[#706b64] dark:text-white/55'
                        }`}
                      >
                        {project.urlNote}
                      </span>
                    )}

                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className={`font-mono text-[11px] font-medium tracking-[0.14em] uppercase underline underline-offset-4 transition-colors ${
                        hasBgImage
                          ? 'text-white/90 decoration-white/40 hover:text-[#ffbe76] hover:decoration-[#ffbe76]'
                          : 'text-[#3d3a36] decoration-[#141414]/25 hover:text-[#d9480f] hover:decoration-[#d9480f] dark:text-white/75 dark:decoration-white/25 dark:hover:text-[#ff8a2b] dark:hover:decoration-[#ff8a2b]'
                      }`}
                    >
                      Details
                    </button>
                  </div>
                </article>
              );
            })}

            {/* Google Play Developer Console Spotlight Card */}
            {activeFilter !== 'WEB' && (
              <a
                href={SITE_CONFIG.contact.googlePlayUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="project-card hero-ember-gradient group relative flex flex-col justify-between overflow-hidden rounded-[22px] p-6 text-white shadow-[0_24px_60px_-24px_rgba(217,72,15,0.5)] transition-transform duration-300 hover:-translate-y-1 sm:p-7"
              >
                <GrainOverlay opacity="opacity-[0.06]" />
                <div className="relative z-10">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm">
                      <Smartphone className="h-5 w-5 text-white" />
                    </span>
                    <span className="rounded-full border border-white/25 bg-white/10 px-3 py-1 font-mono text-[10px] tracking-[0.16em] uppercase">
                      Play Console
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-3xl tracking-wide text-white">
                    GOOGLE PLAY STORE.
                  </h3>
                  <p className="mt-1 font-serif-editorial text-xl italic text-[#ffbe76]">
                    Developer Profile
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-white/90">
                    Explore all published Android applications, release updates, and mobile builds on Google Play.
                  </p>
                </div>

                <div className="relative z-10 mt-7 flex items-center justify-between border-t border-white/20 pt-4">
                  <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 font-mono text-[11px] font-semibold tracking-[0.14em] text-[#141414] uppercase transition-colors group-hover:bg-[#141414] group-hover:text-white">
                    <span>Developer Profile</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </a>
            )}
          </div>
        </div>
      </div>

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
