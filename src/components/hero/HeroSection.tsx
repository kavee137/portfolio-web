import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu } from 'lucide-react';
import heroPortrait from '@/assets/hero-portrait.png';
import { GrainOverlay } from '@/components/animations/GrainOverlay';
import { MagneticButton } from '@/components/animations/MagneticButton';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { NAV_ITEMS, SITE_CONFIG } from '@/data/site';
import { scrollToSection } from '@/hooks/useLenis';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import type { ThemeMode } from '@/hooks/useTheme';
import { gsap, ScrollTrigger } from '@/lib/gsap';

interface HeroSectionProps {
  activeSection: string;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenDrawer: () => void;
}

export function HeroSection({
  activeSection,
  theme,
  onToggleTheme,
  onOpenDrawer,
}: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const rightCardRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return;

    const isDesktop = window.innerWidth >= 1024;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        '.hero-brand',
        { opacity: 0, y: -14 },
        { opacity: 1, y: 0, duration: 0.6 }
      )
        .fromTo(
          '.hero-char',
          { yPercent: 110, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.045,
            ease: 'power4.out',
          },
          '-=0.35'
        )
        .fromTo(
          '.hero-left-stagger',
          { opacity: 0, y: 22 },
          { opacity: 1, y: 0, duration: 0.7, stagger: 0.09 },
          '-=0.45'
        )
        .fromTo(
          rightCardRef.current,
          { opacity: 0, x: isDesktop ? 36 : 0, y: isDesktop ? 0 : 20 },
          { opacity: 1, x: 0, y: 0, duration: 0.85 },
          '-=0.65'
        )
        .fromTo(
          '.hero-nav-item',
          { opacity: 0, y: -10 },
          { opacity: 1, y: 0, duration: 0.5, stagger: 0.06 },
          '-=0.55'
        )
        .fromTo(
          '.hero-right-stagger',
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.65, stagger: 0.08 },
          '-=0.45'
        )
        .fromTo(
          portraitRef.current,
          { opacity: 0, scale: 0.96, y: 24 },
          { opacity: 1, scale: 1, y: 0, duration: 1.0, ease: 'power3.out' },
          0.2
        );

      if (isDesktop && portraitRef.current) {
        gsap.to(portraitRef.current, {
          yPercent: -6,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.3,
          },
        });
      }

      // Bidirectional staggered scroll animation for landing page components
      const tiers = [1, 2, 3, 4]
        .map((tier) =>
          gsap.utils.toArray<HTMLElement>(`[data-hero-tier="${tier}"]`, section)
        )
        .filter((group) => group.length > 0);

      let heroScrolledOut = false;

      const animateHeroOut = () => {
        if (heroScrolledOut) return;
        heroScrolledOut = true;
        tiers.forEach((group, idx) => {
          gsap.to(group, {
            y: -120,
            opacity: 0,
            duration: 0.62,
            delay: idx * 0.075,
            ease: 'power3.inOut',
            overwrite: 'auto',
          });
        });
      };

      const animateHeroBackInTopToBottom = () => {
        if (!heroScrolledOut) return;
        heroScrolledOut = false;
        tiers.forEach((group, idx) => {
          gsap.fromTo(
            group,
            { y: -110, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.72,
              delay: idx * 0.085,
              ease: 'power3.out',
              overwrite: 'auto',
            }
          );
        });
      };

      ScrollTrigger.create({
        trigger: section,
        start: 'top -4px',
        end: isDesktop ? 'bottom 60%' : 'bottom 45%',
        onEnter: animateHeroOut,
        onEnterBack: animateHeroBackInTopToBottom,
        onLeaveBack: animateHeroBackInTopToBottom,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const headlineChars = SITE_CONFIG.heroHeadline.split('');

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="hero-ember-gradient relative min-h-screen w-full overflow-hidden text-white lg:h-screen lg:min-h-[700px] lg:max-h-[960px]"
    >
      {/* Subtle tonal geometric curves matching editorial background depth */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-28 left-[22%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(255,138,43,0.24)_0%,transparent_70%)]" />
        <div className="absolute -bottom-32 left-[14%] h-[460px] w-[460px] rounded-full border border-white/[0.06] bg-[#7a1b06]/25" />
        <div className="absolute top-[18%] left-[26%] h-[360px] w-[360px] rounded-full bg-gradient-to-br from-[#ff922b]/20 to-transparent" />
      </div>

      <GrainOverlay opacity="opacity-[0.04]" />

      {/* DESKTOP & TABLET-LG SPLIT LAYOUT */}
      <div className="relative z-10 flex h-full w-full flex-col lg:block">
        {/* TOP BRAND BAR (Mobile + Desktop Left) */}
        <div
          data-hero-tier="1"
          className="flex items-center justify-between px-6 pt-6 sm:px-10 lg:absolute lg:top-8 lg:left-10 lg:z-30 lg:p-0 xl:left-14"
        >
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('hero');
            }}
            className="hero-brand group inline-flex items-center gap-2.5"
            aria-label="Kaveesha Rukshan Home"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/30 bg-white/10 backdrop-blur-sm transition-colors group-hover:border-white group-hover:bg-white group-hover:text-[#b8320a]">
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M6 4v16M14 4l-6 8 6 8M18 4v16" />
              </svg>
            </span>
            <span className="font-serif-editorial text-2xl tracking-tight text-white">
              {SITE_CONFIG.brandMark}
            </span>
          </a>

          {/* Mobile Menu & Theme Triggers */}
          <div className="flex items-center gap-2.5 lg:hidden">
            <span className="hidden items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 py-1 font-mono text-[10px] tracking-[0.16em] text-white/90 uppercase sm:inline-flex">
              <span className="h-1.5 w-1.5 rounded-full bg-[#ffbe76]" />
              Available
            </span>
            <ThemeToggle theme={theme} onToggle={onToggleTheme} variant="ember" />
            <button
              type="button"
              onClick={onOpenDrawer}
              aria-label="Open navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#141414] shadow-lg transition-transform active:scale-95"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* LEFT EDITORIAL COLUMN (Burnt Orange Canvas) */}
        <div className="relative z-10 flex flex-col justify-between px-6 pt-10 pb-8 sm:px-10 lg:absolute lg:inset-y-0 lg:left-0 lg:w-[50%] lg:px-10 lg:pt-28 lg:pb-10 xl:px-14">
          <div className="my-auto max-w-lg lg:pt-4">
            {/* Oversized Condensed Headline */}
            <div data-hero-tier="2">
              <h1
                aria-label={SITE_CONFIG.heroHeadline}
                className="font-display text-[clamp(4.8rem,17vw,7.5rem)] leading-[0.86] tracking-[0.01em] text-white select-none lg:text-[clamp(6.4rem,9.5vw,9.8rem)]"
              >
                <span className="inline-flex overflow-hidden py-1">
                  {headlineChars.map((char, idx) => (
                    <span key={`${char}-${idx}`} className="hero-char inline-block">
                      {char}
                    </span>
                  ))}
                </span>
              </h1>
            </div>

            <div data-hero-tier="3">
              <p className="hero-left-stagger mt-5 max-w-[330px] text-base leading-relaxed font-normal text-white/92 sm:text-lg lg:mt-6">
                {SITE_CONFIG.heroLeftCopy}
              </p>

              <div className="hero-left-stagger mt-7 lg:mt-8">
                <MagneticButton
                  onClick={() => scrollToSection('work')}
                  className="group inline-flex items-center gap-3 rounded-full bg-white px-7 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#141414] uppercase shadow-[0_18px_40px_-10px_rgba(30,8,2,0.5)] transition-all duration-300 hover:bg-[#141414] hover:text-white"
                >
                  <span>{SITE_CONFIG.heroLeftCta}</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </MagneticButton>
              </div>
            </div>
          </div>

          {/* Bottom Technology Indicators */}
          <div
            data-hero-tier="4"
            className="hero-left-stagger mt-8 hidden items-center gap-3 lg:flex"
          >
            <span className="inline-flex h-2 w-2 rounded-full bg-[#ffbe76] shadow-[0_0_12px_#ffbe76]" />
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              {SITE_CONFIG.heroTechIndicators.map((tech, idx) => (
                <span
                  key={tech}
                  className="flex items-center gap-3 font-mono text-[10px] tracking-[0.18em] text-white/80 uppercase"
                >
                  <span>{tech}</span>
                  {idx < SITE_CONFIG.heroTechIndicators.length - 1 && (
                    <span className="text-white/35">/</span>
                  )}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* CENTER OVERLAPPING EDITORIAL PORTRAIT (Outer flex wrapper handles centering independently of GSAP transforms) */}
        <div
          data-hero-tier="3"
          className="pointer-events-none relative z-20 -mb-10 flex w-full justify-center sm:-mb-14 md:-mb-16 lg:absolute lg:inset-x-0 lg:bottom-0 lg:mb-0 lg:h-[76%] lg:items-end xl:h-[81%] 2xl:h-[85%]"
        >
          <div
            ref={portraitRef}
            className="pointer-events-none relative flex w-[84%] max-w-[390px] items-end justify-center sm:w-[68%] sm:max-w-[470px] md:w-[60%] md:max-w-[520px] lg:h-full lg:w-auto lg:max-w-none"
          >
            {/* Subtle warm radial rim highlight behind shoulders */}
            <div
              aria-hidden="true"
              className="absolute bottom-[10%] left-[10%] h-[62%] w-[68%] rounded-full bg-[radial-gradient(circle,rgba(255,138,43,0.34)_0%,transparent_70%)]"
            />

            {!imgError ? (
              <img
                src={heroPortrait}
                alt="Kaveesha Rukshan — Frontend Developer and Mobile App Developer"
                onError={() => setImgError(true)}
                className="relative z-10 block h-auto w-full object-contain object-bottom lg:h-full lg:w-auto lg:max-w-none"
                loading="eager"
                decoding="async"
              />
            ) : (
              <div className="relative z-10 flex h-[380px] w-[280px] flex-col items-center justify-end rounded-t-full bg-[#1a1412] p-8 text-white shadow-2xl lg:h-[78%] lg:w-[340px]">
                <span className="font-display text-7xl text-[#f76707]">KR.</span>
                <span className="mt-2 font-mono text-xs tracking-widest text-white/60 uppercase">
                  {SITE_CONFIG.fullName}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT INSET WHITE / DARK EDITORIAL PANEL */}
        <div
          ref={rightCardRef}
          className="relative z-10 mx-4 mb-4 flex flex-col justify-between rounded-[22px] bg-white px-6 pt-14 pb-8 text-[#141414] shadow-[0_28px_80px_-20px_rgba(30,8,2,0.45)] transition-colors duration-300 dark:border dark:border-white/10 dark:bg-[#140e0b] dark:text-[#f7f3ee] sm:mx-8 sm:mb-8 sm:px-9 sm:pt-20 sm:pb-10 md:mx-10 md:pt-24 lg:absolute lg:top-4 lg:right-4 lg:bottom-4 lg:m-0 lg:w-[50%] lg:rounded-[26px] lg:px-10 lg:py-9 xl:w-[49%] xl:px-12 xl:py-10"
        >
          {/* Minimal Navigation (Desktop) */}
          <div
            data-hero-tier="1"
            className="hidden items-center justify-end gap-5 lg:flex xl:gap-7"
          >
            <nav aria-label="Hero navigation" className="flex items-center gap-6 xl:gap-8">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.sectionId;
                return (
                  <a
                    key={item.sectionId}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(item.sectionId);
                    }}
                    className={`hero-nav-item relative font-mono text-[11px] font-medium tracking-[0.2em] transition-colors ${
                      isActive
                        ? 'text-[#d9480f] dark:text-[#ff8a2b]'
                        : 'text-[#3d3a36] hover:text-[#d9480f] dark:text-white/75 dark:hover:text-[#ff8a2b]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>

            <div className="hero-nav-item flex items-center gap-2">
              <ThemeToggle theme={theme} onToggle={onToggleTheme} variant="surface" />
              <button
                type="button"
                onClick={onOpenDrawer}
                aria-label="Open full navigation index"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#f5f3ef] text-[#141414] transition-colors hover:bg-[#141414] hover:text-white dark:border dark:border-white/12 dark:bg-[#231914] dark:text-white dark:hover:bg-[#d9480f] dark:hover:border-[#d9480f]"
              >
                <Menu className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Right-Column Professional Identity (expanded toward left while staying clear of portrait) */}
          <div
            data-hero-tier="2"
            className="relative z-30 pt-2 lg:my-auto lg:ml-auto lg:w-[68%] lg:pt-0 xl:w-[66%] 2xl:w-[62%]"
          >
            <div className="hero-right-stagger inline-flex items-center gap-2.5">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#d9480f] opacity-75 dark:bg-[#ff8a2b]" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#d9480f] dark:bg-[#ff8a2b]" />
              </span>
              <span className="font-mono text-[10px] font-medium tracking-[0.2em] text-[#706b64] uppercase dark:text-white/60">
                {SITE_CONFIG.availability}
              </span>
            </div>

            <h2 className="hero-right-stagger mt-4 text-3xl leading-[1.06] font-semibold tracking-tight text-[#141414] dark:text-[#f7f3ee] sm:text-4xl xl:text-[2.5rem]">
              Frontend Developer
            </h2>

            <p className="hero-right-stagger mt-1 font-serif-editorial text-2xl italic text-[#d9480f] dark:text-[#ff8a2b] sm:text-[1.75rem]">
              &amp; Mobile App Developer
            </p>

            <p className="hero-right-stagger mt-3 font-mono text-[11px] tracking-[0.14em] text-[#706b64] uppercase dark:text-white/60">
              {SITE_CONFIG.roleSubtitle}
            </p>
          </div>

          {/* Bottom-Right Editorial Statement Box (matching reference visual card) */}
          <div
            data-hero-tier="4"
            className="hero-right-stagger relative z-30 mt-7 rounded-2xl border border-[#141414]/[0.07] bg-[#faf8f5] p-5 transition-colors dark:border-white/10 dark:bg-[#1e1511] sm:p-6 lg:mt-0 lg:ml-auto lg:w-[48%] xl:w-[46%]"
          >
            <span
              aria-hidden="true"
              className="block font-serif-editorial text-4xl leading-none text-[#d9480f] dark:text-[#ff8a2b]"
            >
              &ldquo;
            </span>
            <p className="-mt-1 text-sm leading-relaxed text-[#3d3a36] dark:text-white/80">
              {SITE_CONFIG.heroRightCopy}
            </p>
            <div className="mt-4 flex items-center justify-between border-t border-[#141414]/10 pt-3 dark:border-white/10">
              <div>
                <p className="text-[11px] font-bold tracking-[0.14em] text-[#141414] uppercase dark:text-white">
                  {SITE_CONFIG.fullName}
                </p>
                <p className="font-mono text-[10px] tracking-[0.12em] text-[#706b64] uppercase dark:text-white/55">
                  {SITE_CONFIG.location} • {SITE_CONFIG.currentRoleSummary.company}
                </p>
              </div>
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#141414] font-display text-sm tracking-wider text-white dark:bg-[#d9480f]">
                KR
              </span>
            </div>
          </div>

          {/* Mobile Tech Indicators Strip */}
          <div
            data-hero-tier="4"
            className="mt-5 flex flex-wrap gap-2 border-t border-[#141414]/10 pt-4 dark:border-white/10 lg:hidden"
          >
            {SITE_CONFIG.heroTechIndicators.map((tech) => (
              <span
                key={tech}
                className="rounded-full bg-[#f2ede6] px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] text-[#3d3a36] dark:bg-white/10 dark:text-white/80"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
