import React from 'react';

export default function Badge({
  children,
  variant = 'neutral', // 'neutral' | 'blue' | 'green' | 'amber' | 'accent'
  dot = true,
  className = '',
}) {
  const variants = {
    neutral: 'bg-white text-slate-700 border border-slate-200 shadow-sm',
    blue: 'bg-blue-50 text-primary border border-blue-200',
    green: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
    amber: 'bg-amber-50 text-amber-800 border border-amber-200',
    accent: 'bg-secondary text-slate-900 border border-lime-400 font-semibold',
  };

  const dotColors = {
    neutral: 'bg-slate-400',
    blue: 'bg-primary',
    green: 'bg-emerald-500',
    amber: 'bg-amber-500',
    accent: 'bg-slate-900',
  };

  return (
    <span className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-medium ${variants[variant]} ${className}`}>
      {dot && <span className={`w-2 h-2 rounded-full ${dotColors[variant]} shrink-0`} />}
      <span>{children}</span>
    </span>
  );
}
