import { useEffect, useRef, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Award, Briefcase, GraduationCap, MapPin } from 'lucide-react';
import heroPortrait from '@/assets/hero-portrait.png';
import { GrainOverlay } from '@/components/animations/GrainOverlay';
import { RevealText } from '@/components/animations/RevealText';
import { SITE_CONFIG } from '@/data/site';
import { scrollToSection } from '@/hooks/useLenis';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { gsap } from '@/lib/gsap';
import { createBidirectionalStagger } from '@/lib/scrollStagger';

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const frame = frameRef.current;
    if (!section || !frame || reducedMotion) return;

    const ctx = gsap.context(() => {
      if (window.innerWidth >= 1024) {
        gsap.fromTo(
          frame.querySelector('.about-portrait-img'),
          { yPercent: -4, scale: 1.04 },
          {
            yPercent: 4,
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: frame,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }

      createBidirectionalStagger({
        trigger: section,
        targets: '.about-stagger-item',
        start: 'top 82%',
        end: 'bottom 16%',
        stagger: 0.09,
        distance: 32,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative bg-[#faf8f5] py-14 transition-colors duration-300 dark:bg-[#0c0807] sm:py-20 lg:py-24"
    >
      <div className="w-full px-3 sm:px-5 lg:px-6">
        {/* Hero-inspired Burnt-Orange Framed Split Sheet */}
        <div className="hero-ember-gradient relative overflow-hidden rounded-[26px] p-3 shadow-[0_32px_90px_-30px_rgba(40,12,4,0.38)] sm:rounded-[32px] sm:p-4 lg:p-5">
          <GrainOverlay opacity="opacity-[0.06]" />

          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute -top-24 -left-20 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(255,138,43,0.28)_0%,transparent_70%)]" />
            <div className="absolute bottom-0 left-[20%] h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(92,20,6,0.35)_0%,transparent_70%)]" />
          </div>

          <div className="relative z-10 grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12 lg:gap-6">
            {/* LEFT BURNT-ORANGE PORTRAIT & RECOGNITION PANEL (5 cols) */}
            <div
              ref={frameRef}
              className="about-stagger-item relative flex flex-col justify-between overflow-hidden rounded-[22px] px-4 pt-6 pb-4 text-white sm:px-6 sm:pt-8 lg:col-span-5"
            >
              <div className="relative z-10 flex items-center justify-between">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-3.5 py-1 font-mono text-[10px] tracking-[0.2em] uppercase">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#ffbe76]" />
                  01 / Profile
                </span>
                <span className="font-serif-editorial text-xl italic text-white/90">
                  {SITE_CONFIG.brandMark}
                </span>
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-14 left-1/2 -translate-x-1/2 font-display text-[11rem] leading-none text-white/[0.08] select-none sm:text-[14rem]"
              >
                KR.
              </div>

              <div className="relative z-10 mx-auto mt-4 flex w-full max-w-[360px] flex-1 items-end justify-center sm:max-w-[400px]">
                {!imgError ? (
                  <img
                    src={heroPortrait}
                    alt="Editorial portrait of Kaveesha Rukshan"
                    onError={() => setImgError(true)}
                    loading="lazy"
                    decoding="async"
                    className="about-portrait-img block h-auto w-full object-contain object-bottom"
                  />
                ) : (
                  <div className="flex h-72 w-full items-center justify-center rounded-2xl bg-[#1a0a05]/40">
                    <span className="font-display text-7xl text-white">KR.</span>
                  </div>
                )}
              </div>

              {/* Floating Award Plaque */}
              <div className="relative z-20 -mt-4 rounded-2xl bg-white p-5 text-[#141414] shadow-[0_20px_50px_-15px_rgba(20,5,0,0.45)] transition-colors dark:border dark:border-white/10 dark:bg-[#140e0b] dark:text-[#f7f3ee]">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-[#d9480f] dark:text-[#ff8a2b]">
                    <Award className="h-4 w-4" />
                    <span className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase">
                      {SITE_CONFIG.award.badge}
                    </span>
                  </div>
                  <span className="font-mono text-[10px] text-[#706b64] uppercase dark:text-white/55">
                    Award
                  </span>
                </div>
                <p className="mt-2 text-base font-semibold">
                  {SITE_CONFIG.award.title}
                </p>
                <p className="mt-0.5 text-xs text-[#3d3a36] dark:text-white/75">
                  {SITE_CONFIG.award.detail}
                </p>
              </div>
            </div>

            {/* RIGHT EDITORIAL SHEET — REDESIGNED CLEAN ARCHITECTURAL LAYOUT (7 cols) */}
            <div className="about-stagger-item flex flex-col justify-between rounded-[22px] bg-white p-7 text-[#141414] shadow-[0_24px_70px_-20px_rgba(20,5,0,0.35)] transition-colors duration-300 dark:border dark:border-white/10 dark:bg-[#140e0b] dark:text-[#f7f3ee] sm:p-10 lg:col-span-7 lg:p-12">
              {/* Top Meta & Narrative */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#141414]/10 pb-5 dark:border-white/10">
                  <div className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.16em] text-[#706b64] uppercase dark:text-white/60">
                    <MapPin className="h-3.5 w-3.5 text-[#d9480f] dark:text-[#ff8a2b]" />
                    <span>{SITE_CONFIG.location}</span>
                  </div>
                  <span className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-[#3d3a36] uppercase dark:text-white/75">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#d9480f] dark:bg-[#ff8a2b]" />
                    {SITE_CONFIG.availability}
                  </span>
                </div>

                <RevealText>
                  <h2 className="mt-7 font-display text-[clamp(2.8rem,5.8vw,4.9rem)] leading-[0.9] tracking-[0.01em] text-[#141414] dark:text-[#f7f3ee]">
                    {SITE_CONFIG.aboutHeading}
                  </h2>
                </RevealText>

                <p className="mt-2 font-serif-editorial text-2xl italic text-[#d9480f] dark:text-[#ff8a2b] sm:text-3xl">
                  Frontend Developer &amp; Mobile App Developer
                </p>

                <RevealText delay={0.08}>
                  <p className="mt-6 text-lg leading-[1.6] font-medium text-[#141414] dark:text-white/95 sm:text-xl">
                    {SITE_CONFIG.aboutIntro}
                  </p>
                </RevealText>

                <RevealText delay={0.14}>
                  <p className="mt-5 border-l-2 border-[#d9480f] pl-5 text-sm leading-relaxed text-[#3d3a36] dark:border-[#ff8a2b] dark:text-white/75 sm:text-base">
                    {SITE_CONFIG.aboutPhilosophy}
                  </p>
                </RevealText>
              </div>

              {/* SECOND SECTION OF ABOUT: Editorial Role & Education Ledger */}
              <div className="about-stagger-item mt-10 border-t border-[#141414]/12 pt-8 dark:border-white/12">
                {/* Current Role Highlight Strip */}
                <div className="flex flex-col justify-between gap-3 border-b border-[#141414]/10 pb-6 dark:border-white/10 sm:flex-row sm:items-center">
                  <div>
                    <span className="inline-flex items-center gap-2 font-mono text-[10px] font-semibold tracking-[0.2em] text-[#d9480f] uppercase dark:text-[#ff8a2b]">
                      <Briefcase className="h-3.5 w-3.5" />
                      Current Position
                    </span>
                    <h3 className="mt-1.5 text-xl font-semibold tracking-tight text-[#141414] dark:text-white">
                      {SITE_CONFIG.currentRoleSummary.title}
                    </h3>
                  </div>

                  <div className="sm:text-right">
                    <p className="font-serif-editorial text-2xl italic text-[#141414] dark:text-[#ffbe76]">
                      {SITE_CONFIG.currentRoleSummary.company}
                    </p>
                    <p className="font-mono text-[11px] text-[#706b64] dark:text-white/55">
                      {SITE_CONFIG.currentRoleSummary.period}
                    </p>
                  </div>
                </div>

                {/* Clean Hairline Education Ledger */}
                <div className="mt-6">
                  <div className="flex items-center gap-2 font-mono text-[10px] font-semibold tracking-[0.2em] text-[#706b64] uppercase dark:text-white/55">
                    <GraduationCap className="h-3.5 w-3.5 text-[#d9480f] dark:text-[#ff8a2b]" />
                    <span>Academic Background</span>
                  </div>

                  <div className="mt-3 divide-y divide-[#141414]/10 dark:divide-white/10">
                    {SITE_CONFIG.education.map((edu, idx) => (
                      <div
                        key={edu.degree}
                        className="group grid grid-cols-1 gap-2 py-4 sm:grid-cols-12 sm:items-baseline sm:gap-4"
                      >
                        <span className="font-mono text-xs font-semibold text-[#d9480f] dark:text-[#ff8a2b] sm:col-span-1">
                          0{idx + 1}
                        </span>
                        <div className="sm:col-span-7">
                          <h4 className="text-base font-semibold text-[#141414] dark:text-white">
                            {edu.degree}
                          </h4>
                          <p className="mt-0.5 text-xs text-[#3d3a36] dark:text-white/70 sm:text-sm">
                            {edu.institution}
                          </p>
                        </div>
                        <span className="font-mono text-[11px] text-[#706b64] dark:text-white/55 sm:col-span-4 sm:text-right">
                          {edu.period}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Editorial Action Footer */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#141414]/10 pt-6 dark:border-white/10">
                  <button
                    type="button"
                    onClick={() => scrollToSection('experience')}
                    className="group inline-flex items-center gap-2 rounded-full bg-[#141414] px-5 py-2.5 font-mono text-[11px] font-medium tracking-[0.15em] text-white uppercase transition-colors hover:bg-[#d9480f] dark:bg-white dark:text-[#141414] dark:hover:bg-[#d9480f] dark:hover:text-white"
                  >
                    <span>Full Experience</span>
                    <ArrowDownRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                  </button>

                  <a
                    href={SITE_CONFIG.contact.googlePlayUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 font-mono text-[11px] font-medium tracking-[0.14em] text-[#3d3a36] uppercase transition-colors hover:text-[#d9480f] dark:text-white/75 dark:hover:text-[#ff8a2b]"
                  >
                    <span>Google Play Profile</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
