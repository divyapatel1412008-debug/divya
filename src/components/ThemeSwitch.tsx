import { Moon, Sun } from 'lucide-react';
import { motion } from 'motion/react';

export type ThemeMode = 'light' | 'dark';

interface ThemeSwitchProps {
  theme: ThemeMode;
  onChange: (theme: ThemeMode) => void;
  layoutPrefix: string;
}

export function ThemeSwitch({ theme, onChange, layoutPrefix }: ThemeSwitchProps) {
  return (
    <div
      role="group"
      aria-label="Color theme"
      className="inline-flex items-center gap-1 p-1 rounded-lg bg-slate-200/75 dark:bg-[#161A25] border border-slate-200 dark:border-slate-800 shrink-0"
    >
      <button
        type="button"
        onClick={() => onChange('light')}
        aria-pressed={theme === 'light'}
        className={`relative inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
          theme === 'light'
            ? 'text-slate-950'
            : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
        }`}
      >
        {theme === 'light' && (
          <motion.span
            layoutId={`${layoutPrefix}-theme-pill`}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 rounded-md bg-white shadow-xs"
            aria-hidden="true"
          />
        )}
        <Sun className="relative z-10 w-3.5 h-3.5" aria-hidden="true" />
        <span className="relative z-10">Light</span>
      </button>

      <button
        type="button"
        onClick={() => onChange('dark')}
        aria-pressed={theme === 'dark'}
        className={`relative inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
          theme === 'dark'
            ? 'text-white'
            : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
        }`}
      >
        {theme === 'dark' && (
          <motion.span
            layoutId={`${layoutPrefix}-theme-pill`}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 rounded-md bg-[#23293A] shadow-xs"
            aria-hidden="true"
          />
        )}
        <Moon className="relative z-10 w-3.5 h-3.5" aria-hidden="true" />
        <span className="relative z-10">Dark</span>
      </button>
    </div>
  );
}
