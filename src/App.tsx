import { useEffect, useState } from 'react';
import { AboutSection } from '@/components/about/AboutSection';
import { ContactSection } from '@/components/contact/ContactSection';
import { ExperienceSection } from '@/components/experience/ExperienceSection';
import { HeroSection } from '@/components/hero/HeroSection';
import { NavigationDrawer } from '@/components/navigation/NavigationDrawer';
import { StickyNav } from '@/components/navigation/StickyNav';
import { ProjectsSection } from '@/components/projects/ProjectsSection';
import { ServicesSection } from '@/components/services/ServicesSection';
import { SkillsSection } from '@/components/skills/SkillsSection';
import { useLenis } from '@/hooks/useLenis';
import { useTheme } from '@/hooks/useTheme';
import { ScrollTrigger } from '@/lib/gsap';

const TRACKED_SECTIONS = ['hero', 'work', 'about', 'skills', 'experience', 'services', 'contact'];

export function App() {
  useLenis();
  const { theme, toggleTheme } = useTheme();

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [showStickyNav, setShowStickyNav] = useState(false);

  useEffect(() => {
    let active = true;
    document.fonts?.ready.then(() => {
      if (active) ScrollTrigger.refresh();
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setShowStickyNav(window.scrollY > window.innerHeight * 0.72);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      {
        rootMargin: '-38% 0px -45% 0px',
        threshold: 0.01,
      }
    );

    for (const id of TRACKED_SECTIONS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative min-h-screen bg-[#faf8f5] text-[#141414] transition-colors duration-300 dark:bg-[#0c0807] dark:text-[#f7f3ee]">
      <StickyNav
        visible={showStickyNav}
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenDrawer={() => setDrawerOpen(true)}
      />

      <NavigationDrawer
        open={drawerOpen}
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={toggleTheme}
        onClose={() => setDrawerOpen(false)}
      />

      <main>
        <HeroSection
          activeSection={activeSection}
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenDrawer={() => setDrawerOpen(true)}
        />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <ServicesSection />
      </main>

      <ContactSection />
    </div>
  );
}

export default App;
