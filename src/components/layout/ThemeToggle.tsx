interface ThemeToggleProps {
  currentTheme: 'light' | 'dark';
  onToggle: () => void;
}

export const ThemeToggle = ({ currentTheme, onToggle }: ThemeToggleProps) => (
  <button
    onClick={onToggle}
    className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 shadow-sm transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
  >
    {currentTheme === 'dark' ? '🌙 Dark' : '☀️ Light'}
  </button>
);
