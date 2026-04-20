import { ReactNode } from 'react';

const links = [
  { label: 'Dashboard', icon: '📊' },
  { label: 'Analytics', icon: '📈' },
  { label: 'Reports', icon: '📑' },
  { label: 'Settings', icon: '⚙️' },
];

interface SidebarProps {
  children?: ReactNode;
}

export const Sidebar = ({ children }: SidebarProps) => (
  <aside className="sticky top-0 hidden h-screen shrink-0 w-72 flex-col gap-8 border-r border-slate-200 bg-white px-6 py-8 text-slate-800 shadow-sm dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100 xl:flex">
    <div>
      <p className="mb-8 text-2xl font-semibold tracking-tight">Dashbored</p>
      <p className="text-sm text-slate-500 dark:text-slate-400">Analytics workspace for modern teams</p>
    </div>

    <nav className="flex flex-col gap-2">
      {links.map((link) => (
        <button
          key={link.label}
          className="flex items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
          type="button"
        >
          <span>{link.icon}</span>
          {link.label}
        </button>
      ))}
    </nav>

    <div className="mt-auto rounded-3xl bg-slate-50 p-5 text-sm text-slate-600 dark:bg-slate-900 dark:text-slate-300">
      <p className="font-semibold">Pro analytics</p>
      <p className="mt-2 text-xs leading-5">Keep visibility on your KPIs, revenue, and conversion rates with a polished dashboard layout.</p>
    </div>

    {children}
  </aside>
);
