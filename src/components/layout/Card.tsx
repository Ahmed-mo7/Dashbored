import React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
}

export const Card: React.FC<CardProps> = ({ title, children, className = '', ...props }) => (
  <section className={`rounded-3xl border border-slate-200 bg-white p-6 shadow-glow transition dark:border-slate-800 dark:bg-slate-900 ${className}`} {...props}>
    {title && <h2 className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">{title}</h2>}
    {children}
  </section>
);
