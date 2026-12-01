import { Menu } from 'lucide-react';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { NAV_ITEMS, SITE_CONFIG } from '@/data/site';
import { scrollToSection } from '@/hooks/useLenis';
import type { ThemeMode } from '@/hooks/useTheme';

interface StickyNavProps {
  visible: boolean;
  activeSection: string;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenDrawer: () => void;
}

export function StickyNav({
  visible,
  activeSection,
  theme,
  onToggleTheme,
  onOpenDrawer,
}: StickyNavProps) {
  return (
    <header
      className={`fixed top-4 left-1/2 z-40 w-[calc(100%-1.5rem)] -translate-x-1/2 transition-all duration-500 sm:w-[calc(100%-2.5rem)] ${
        visible
          ? 'pointer-events-auto translate-y-0 opacity-100'
          : 'pointer-events-none -translate-y-4 opacity-0'
      }`}
    >
      <div className="flex items-center justify-between rounded-full border border-[#141414]/10 bg-[#faf8f5]/92 px-4 py-2.5 shadow-[0_12px_36px_-12px_rgba(20,10,5,0.18)] backdrop-blur-md transition-colors dark:border-white/12 dark:bg-[#16100d]/92 sm:px-6">
        <button
          type="button"
          onClick={() => scrollToSection('hero')}
          className="flex items-center gap-2 font-display text-xl tracking-wide text-[#141414] transition-colors hover:text-[#d9480f] dark:text-[#f7f3ee] dark:hover:text-[#ff8a2b]"
          aria-label="Scroll to top"
        >
          <span>{SITE_CONFIG.brandMark}</span>
          <span className="hidden font-mono text-[10px] tracking-[0.2em] text-[#706b64] uppercase dark:text-white/55 sm:inline">
            KAVEESHA RUKSHAN
          </span>
        </button>

        <nav aria-label="Primary floating navigation" className="hidden items-center gap-7 md:flex">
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
                className={`relative font-mono text-[11px] font-medium tracking-[0.18em] transition-colors ${
                  isActive
                    ? 'text-[#d9480f] dark:text-[#ff8a2b]'
                    : 'text-[#3d3a36] hover:text-[#141414] dark:text-white/75 dark:hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute -bottom-1 left-0 h-[1.5px] w-full bg-[#d9480f] dark:bg-[#ff8a2b]" />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} variant="surface" />
          <button
            type="button"
            onClick={() => scrollToSection('contact')}
            className="hidden rounded-full bg-[#141414] px-4 py-2 font-mono text-[11px] tracking-[0.16em] text-white uppercase transition-colors hover:bg-[#d9480f] dark:bg-white dark:text-[#141414] dark:hover:bg-[#d9480f] dark:hover:text-white sm:inline-flex"
          >
            Hire / Connect
          </button>
          <button
            type="button"
            onClick={onOpenDrawer}
            aria-label="Open menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#141414]/15 bg-white text-[#141414] transition-colors hover:border-[#d9480f] hover:text-[#d9480f] dark:border-white/12 dark:bg-[#231914] dark:text-white dark:hover:border-[#ff8a2b] dark:hover:text-[#ff8a2b]"
          >
            <Menu className="h-4 w-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
