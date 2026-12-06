import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { GrainOverlay } from '@/components/animations/GrainOverlay';
import { MARQUEE_TECHNOLOGIES, SKILL_CATEGORIES } from '@/data/skills';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import type { SkillCategoryKey } from '@/types/portfolio';
import { Capability3DCard } from './Capability3DCard';

type FilterTab = 'ALL' | SkillCategoryKey;

const FILTER_TABS: { key: FilterTab; label: string; index: string }[] = [
  { key: 'ALL', label: 'All Disciplines', index: '00' },
  { key: 'WEB', label: 'Web & Frontend', index: '01' },
  { key: 'MOBILE', label: 'Mobile Apps', index: '02' },
  { key: 'LANGUAGES', label: 'Languages', index: '03' },
  { key: 'STATE_CLOUD', label: 'State & Cloud', index: '04' },
  { key: 'MOTION_DESIGN', label: 'UI/UX & Motion', index: '05' },
  { key: 'TOOLS', label: 'Tools & Stores', index: '06' },
];

export function SkillsSection() {
  const reducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<FilterTab>('ALL');

  const selectedCategory = useMemo(
    () => SKILL_CATEGORIES.find((cat) => cat.key === activeTab) ?? null,
    [activeTab]
  );

  const marqueeDoubled = useMemo(
    () => [...MARQUEE_TECHNOLOGIES, ...MARQUEE_TECHNOLOGIES],
    []
  );

  return (
    <section
      id="skills"
      className="relative overflow-x-clip bg-[#faf8f5] py-14 transition-colors duration-300 dark:bg-[#0c0807] sm:py-20 lg:py-24"
    >
      <div className="w-full px-3 sm:px-5 lg:px-6">
        {/* Hero-Consistent Outer Split Container (overflow-visible so 3D zoomed-in cards fly freely from viewer's side) */}
        <div
          style={{ perspective: '1000px' }}
          className="rounded-[26px] border border-[#141414]/10 bg-white shadow-[0_28px_80px_-28px_rgba(20,10,5,0.16)] transition-colors duration-300 dark:border-white/10 dark:bg-[#140e0b] sm:rounded-[32px]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* LEFT BURNT-ORANGE CORE CAPABILITIES PANEL — Z-Depth Zoom-In-to-Out from Viewer's Side */}
            <motion.div
              initial={
                reducedMotion
                  ? { opacity: 1 }
                  : {
                      opacity: 0,
                      x: 0,
                      y: 0,
                      z: 260,
                      scale: 1.85,
                      rotateX: 6,
                      rotateY: 0,
                    }
              }
              whileInView={{
                opacity: 1,
                x: 0,
                y: 0,
                z: 0,
                scale: 1,
                rotateX: 0,
                rotateY: 0,
              }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{
                duration: reducedMotion ? 0 : 0.78,
                ease: [0.16, 1, 0.3, 1],
              }}
              style={{
                transformPerspective: 850,
                transformStyle: 'preserve-3d',
              }}
              className="hero-ember-gradient relative flex flex-col justify-between overflow-hidden rounded-t-[26px] p-7 text-white sm:rounded-t-[32px] sm:p-10 lg:col-span-4 lg:rounded-tl-[32px] lg:rounded-tr-none lg:rounded-bl-none lg:p-11"
            >
              <GrainOverlay opacity="opacity-[0.04]" />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 -right-20 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(255,138,43,0.28)_0%,transparent_70%)]"
              />

              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#ffbe76]" />
                  <span className="font-mono text-[10px] tracking-[0.22em] text-white/90 uppercase">
                    02 / Technical Stack
                  </span>
                </div>

                <h2 className="mt-5 font-display text-[clamp(2.8rem,5.4vw,4.6rem)] leading-[0.88] tracking-[0.01em] text-white">
                  CORE CAPABILITIES.
                </h2>

                <p className="mt-2 font-serif-editorial text-2xl italic text-[#ffbe76]">
                  Web, Mobile &amp; Motion
                </p>

                <p className="mt-4 text-sm leading-relaxed text-white/88">
                  Select a discipline to inspect specific tools, frameworks, and
                  production workflows.
                </p>
              </div>

              {/* Interactive Vertical Discipline Selector */}
              <div
                role="tablist"
                aria-label="Technical capabilities"
                className="relative z-10 mt-8 flex flex-wrap gap-2 lg:flex-col lg:gap-1.5"
              >
                {FILTER_TABS.map((tab) => {
                  const selected = activeTab === tab.key;
                  return (
                    <button
                      key={tab.key}
                      role="tab"
                      aria-selected={selected}
                      type="button"
                      onClick={() => setActiveTab(tab.key)}
                      className={`group flex items-center justify-between rounded-full px-4 py-2.5 text-left transition-all duration-200 lg:w-full lg:rounded-xl ${
                        selected
                          ? 'bg-white text-[#141414] shadow-lg'
                          : 'bg-white/10 text-white/90 hover:bg-white/20'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className={`font-mono text-[10px] ${
                            selected ? 'text-[#d9480f]' : 'text-[#ffbe76]'
                          }`}
                        >
                          {tab.index}
                        </span>
                        <span className="text-xs font-semibold tracking-wide sm:text-sm">
                          {tab.label}
                        </span>
                      </span>
                      <ArrowUpRight
                        className={`hidden h-3.5 w-3.5 transition-transform lg:inline-block ${
                          selected
                            ? 'text-[#d9480f]'
                            : 'text-white/50 group-hover:translate-x-0.5 group-hover:-translate-y-0.5'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </motion.div>

            {/* RIGHT 3D EDITORIAL BENTO SHEET (overflow-visible so zoomed cards appear directly from user's side) */}
            <div className="flex flex-col justify-between bg-transparent p-6 sm:p-10 lg:col-span-8 lg:p-12">
              <AnimatePresence mode="wait">
                {!selectedCategory ? (
                  <motion.div
                    key="all-disciplines"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    style={{ perspective: '1000px' }}
                    className="grid grid-cols-1 gap-4 md:grid-cols-2"
                  >
                    {SKILL_CATEGORIES.map((category, idx) => (
                      <Capability3DCard
                        key={category.key}
                        index={idx}
                        onClick={() => setActiveTab(category.key)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setActiveTab(category.key);
                          }
                        }}
                        className="group cursor-pointer rounded-[20px] border border-[#141414]/10 bg-[#faf8f5] p-5 hover:border-[#d9480f]/55 hover:bg-white hover:shadow-[0_24px_55px_-20px_rgba(217,72,15,0.28)] dark:border-white/10 dark:bg-[#1e1511] dark:hover:border-[#ff8a2b]/60 dark:hover:bg-[#261a15] sm:p-6"
                      >
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-[11px] font-semibold text-[#d9480f] dark:text-[#ff8a2b]">
                              0{idx + 1}
                            </span>
                            <ArrowUpRight className="h-4 w-4 text-[#706b64] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#d9480f] dark:text-white/50 dark:group-hover:text-[#ff8a2b]" />
                          </div>

                          <h3 className="mt-3 text-lg font-semibold tracking-tight text-[#141414] dark:text-[#f7f3ee] sm:text-xl">
                            {category.label}
                          </h3>
                          <p className="mt-1 text-xs leading-relaxed text-[#706b64] dark:text-white/65">
                            {category.summary}
                          </p>
                        </div>

                        <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[#141414]/8 pt-4 dark:border-white/10">
                          {category.items.map((tech) => (
                            <span
                              key={tech.name}
                              className="rounded-full border border-[#141414]/10 bg-white px-2.5 py-1 font-mono text-[10px] font-medium text-[#141414] dark:border-white/10 dark:bg-[#120c09] dark:text-white/85"
                            >
                              {tech.name}
                            </span>
                          ))}
                        </div>
                      </Capability3DCard>
                    ))}
                  </motion.div>
                ) : (
                  <motion.div
                    key={selectedCategory.key}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="flex h-full flex-col justify-between"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#141414]/10 pb-6 dark:border-white/10">
                        <div>
                          <span className="font-mono text-[11px] font-medium tracking-[0.18em] text-[#d9480f] uppercase dark:text-[#ff8a2b]">
                            Focused Discipline
                          </span>
                          <h3 className="mt-1.5 text-2xl font-semibold tracking-tight text-[#141414] dark:text-[#f7f3ee] sm:text-3xl">
                            {selectedCategory.label}
                          </h3>
                          <p className="mt-1.5 text-sm text-[#3d3a36] dark:text-white/75">
                            {selectedCategory.summary}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => setActiveTab('ALL')}
                          className="rounded-full border border-[#141414]/15 bg-[#faf8f5] px-4 py-2 font-mono text-[11px] font-medium tracking-[0.14em] text-[#141414] uppercase transition-colors hover:bg-[#141414] hover:text-white dark:border-white/15 dark:bg-[#1e1511] dark:text-white dark:hover:bg-[#d9480f] dark:hover:border-[#d9480f]"
                        >
                          View All
                        </button>
                      </div>

                      <div
                        style={{ perspective: '1000px' }}
                        className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2"
                      >
                        {selectedCategory.items.map((tech, idx) => (
                          <Capability3DCard
                            key={tech.name}
                            index={idx}
                            className="rounded-2xl border border-[#141414]/10 bg-[#faf8f5] p-5 hover:border-[#d9480f]/50 hover:bg-white dark:border-white/10 dark:bg-[#1e1511] dark:hover:border-[#ff8a2b]/60 dark:hover:bg-[#261a15]"
                          >
                            <div className="flex items-center justify-between gap-3">
                              <div>
                                <p className="text-base font-semibold text-[#141414] dark:text-[#f7f3ee]">
                                  {tech.name}
                                </p>
                                <p className="mt-0.5 font-mono text-[11px] text-[#706b64] dark:text-white/60">
                                  {tech.role}
                                </p>
                              </div>
                              <span className="font-mono text-xs font-semibold text-[#d9480f] dark:text-[#ff8a2b]">
                                0{idx + 1}
                              </span>
                            </div>
                          </Capability3DCard>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Bottom Dark Obsidian Marquee Strip */}
          <div className="overflow-hidden rounded-b-[26px] border-t border-[#141414]/10 bg-[#141414] py-4 text-white dark:border-white/10 dark:bg-[#090504] sm:rounded-b-[32px]">
            <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap">
              {marqueeDoubled.map((item, idx) => (
                <span key={`${item}-${idx}`} className="flex items-center gap-8">
                  <span className="font-display text-2xl tracking-wide text-white/90 sm:text-3xl">
                    {item.toUpperCase()}
                  </span>
                  <span className="h-2 w-2 rounded-full bg-[#f76707]" />
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
