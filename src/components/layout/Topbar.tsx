import { ThemeToggle } from './ThemeToggle';

interface TopbarProps {
  toggleTheme: () => void;
  currentTheme: 'light' | 'dark';
}

export const Topbar = ({ toggleTheme, currentTheme }: TopbarProps) => (
  <header className="mb-8 flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-glow dark:border-slate-800 dark:bg-slate-900 xl:flex-row xl:items-center xl:justify-between">
    <div>
      <p className="text-sm uppercase tracking-[0.28em] text-sky-600">Overview</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950 dark:text-slate-100">Marketing performance dashboard</h1>
      <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">A responsive analytics UI with live summaries, charts, tables, and theme control.</p>
    </div>
    <ThemeToggle currentTheme={currentTheme} onToggle={toggleTheme} />
  </header>
);
