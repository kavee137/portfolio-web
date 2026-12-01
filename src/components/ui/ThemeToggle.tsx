import { Moon, Sun } from 'lucide-react';
import type { ThemeMode } from '@/hooks/useTheme';

interface ThemeToggleProps {
  theme: ThemeMode;
  onToggle: () => void;
  variant?: 'surface' | 'ember' | 'dark';
}

export function ThemeToggle({
  theme,
  onToggle,
  variant = 'surface',
}: ThemeToggleProps) {
  const isDark = theme === 'dark';

  const variantClasses =
    variant === 'ember'
      ? 'border border-white/25 bg-white/15 text-white hover:bg-white hover:text-[#141414]'
      : variant === 'dark'
      ? 'border border-white/20 bg-white/10 text-white hover:border-[#f76707] hover:bg-[#d9480f]'
      : 'bg-[#f5f3ef] text-[#141414] hover:bg-[#141414] hover:text-white dark:border dark:border-white/12 dark:bg-[#231914] dark:text-[#f7f3ee] dark:hover:bg-[#d9480f] dark:hover:border-[#d9480f]';

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className={`inline-flex h-10 w-10 items-center justify-center rounded-full transition-colors duration-200 active:scale-95 ${variantClasses}`}
    >
      {isDark ? <Sun className="h-4 w-4 text-[#ffbe76]" /> : <Moon className="h-4 w-4" />}
    </button>
  );
}
