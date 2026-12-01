import { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { GrainOverlay } from '@/components/animations/GrainOverlay';
import { RevealText } from '@/components/animations/RevealText';
import { ADDITIONAL_EXPERIENCES, EXPERIENCES } from '@/data/experience';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { gsap } from '@/lib/gsap';

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    const line = lineRef.current;
    if (!section || !line || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        line,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: section.querySelector('.timeline-container'),
            start: 'top 75%',
            end: 'bottom 70%',
            scrub: true,
          },
        }
      );

      gsap.utils.toArray<HTMLElement>('.experience-card').forEach((card, idx) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            delay: idx * 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative bg-[#faf8f5] py-14 transition-colors duration-300 dark:bg-[#0c0807] sm:py-20 lg:py-24"
    >
      <div className="w-full px-3 sm:px-5 lg:px-6">
        {/* Split Layout matching Hero: Burnt-Orange Left Panel + Floating Timeline Sheet */}
        <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12 lg:gap-6">
          {/* Left Sticky Burnt-Orange Gradient Panel */}
          <div className="hero-ember-gradient relative overflow-hidden rounded-[26px] p-7 text-white shadow-[0_28px_80px_-28px_rgba(40,12,4,0.35)] sm:rounded-[30px] sm:p-10 lg:col-span-5 lg:sticky lg:top-24 lg:self-start">
            <GrainOverlay opacity="opacity-[0.06]" />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-16 h-64 w-64 rounded-full bg-[#ff8a2b]/25 blur-3xl"
            />

            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1">
                <span className="h-1.5 w-1.5 rounded-full bg-[#ffbe76]" />
                <span className="font-mono text-[10px] tracking-[0.22em] text-white/90 uppercase">
                  04 / Career &amp; Practice
                </span>
              </div>

              <RevealText>
                <h2 className="mt-5 font-display text-[clamp(2.8rem,5.8vw,4.8rem)] leading-[0.9] tracking-[0.01em] text-white">
                  EXPERIENCE.
                </h2>
              </RevealText>

              <p className="mt-2 font-serif-editorial text-2xl italic text-[#ffbe76]">
                Frontend &amp; Mobile Engineering
              </p>

              <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/88 sm:text-base">
                Industry experience across Next.js &amp; React web applications and
                cross-platform React Native &amp; Expo mobile development.
              </p>

              {/* Additional Experience Cards */}
              <div className="mt-8 space-y-3 border-t border-white/15 pt-6">
                <p className="font-mono text-[10px] font-medium tracking-[0.2em] text-white/75 uppercase">
                  Additional Experience
                </p>
                {ADDITIONAL_EXPERIENCES.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl bg-white p-5 text-[#141414] shadow-lg transition-colors dark:border dark:border-white/10 dark:bg-[#140e0b] dark:text-[#f7f3ee]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-sm font-semibold">{item.title}</h3>
                      <span className="rounded-full bg-[#faf8f5] px-2.5 py-0.5 font-mono text-[10px] text-[#d9480f] dark:bg-[#1e1511] dark:text-[#ff8a2b]">
                        {item.period}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#3d3a36] dark:text-white/75">
                      {item.description}
                    </p>
                    {item.url && (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex items-center gap-1 font-mono text-[11px] font-medium tracking-[0.12em] text-[#d9480f] uppercase hover:text-[#141414] dark:text-[#ff8a2b] dark:hover:text-white"
                      >
                        <span>{item.urlLabel || 'View Profile'}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Floating Timeline Sheet */}
          <div className="rounded-[26px] border border-[#141414]/10 bg-white p-6 shadow-[0_24px_70px_-30px_rgba(20,10,5,0.14)] transition-colors duration-300 dark:border-white/10 dark:bg-[#140e0b] sm:rounded-[30px] sm:p-10 lg:col-span-7 lg:p-12">
            <div className="timeline-container relative pl-8 sm:pl-12">
              <div
                aria-hidden="true"
                className="absolute top-2 bottom-2 left-2.5 w-px bg-[#141414]/12 dark:bg-white/12 sm:left-3.5"
              />
              <div
                ref={lineRef}
                aria-hidden="true"
                className="absolute top-2 bottom-2 left-2.5 w-[2px] origin-top bg-gradient-to-b from-[#d9480f] to-[#f76707] sm:left-3.5"
              />

              <div className="space-y-8">
                {EXPERIENCES.map((exp, idx) => (
                  <div
                    key={exp.id}
                    className="experience-card relative rounded-2xl border border-[#141414]/10 bg-[#faf8f5] p-6 transition-colors duration-300 hover:border-[#d9480f]/55 dark:border-white/10 dark:bg-[#1e1511] dark:hover:border-[#ff8a2b]/60 sm:p-8"
                  >
                    {/* Timeline Node */}
                    <span
                      aria-hidden="true"
                      className={`absolute top-8 -left-[30px] flex h-4 w-4 items-center justify-center rounded-full border-2 sm:-left-[42px] ${
                        idx === 0
                          ? 'border-[#d9480f] bg-[#d9480f]'
                          : 'border-[#141414] bg-white dark:border-white/60 dark:bg-[#140e0b]'
                      }`}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-white" />
                    </span>

                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 font-mono text-[10px] font-medium tracking-[0.18em] text-[#d9480f] uppercase shadow-2xs dark:bg-[#140e0b] dark:text-[#ff8a2b]">
                        {idx === 0 && (
                          <span className="h-1.5 w-1.5 rounded-full bg-[#d9480f] dark:bg-[#ff8a2b]" />
                        )}
                        {exp.statusLabel}
                      </span>
                      <span className="font-mono text-xs text-[#706b64] dark:text-white/55">
                        {exp.period}
                      </span>
                    </div>

                    <h3 className="mt-5 text-2xl font-semibold tracking-tight text-[#141414] dark:text-[#f7f3ee] sm:text-3xl">
                      {exp.role}
                    </h3>

                    <div className="mt-1.5 flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-serif-editorial text-2xl italic text-[#d9480f] dark:text-[#ff8a2b]">
                        {exp.company}
                      </p>
                      <span className="font-mono text-[11px] text-[#706b64] dark:text-white/55">
                        {exp.location}
                      </span>
                    </div>

                    <ul className="mt-5 space-y-2">
                      {exp.responsibilities.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[#3d3a36] dark:text-white/80"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#d9480f] dark:bg-[#ff8a2b]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap gap-2 border-t border-[#141414]/10 pt-5 dark:border-white/10">
                      {exp.stack.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-[#141414]/10 bg-white px-3 py-1 font-mono text-[11px] text-[#3d3a36] dark:border-white/10 dark:bg-[#120c09] dark:text-white/80"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
