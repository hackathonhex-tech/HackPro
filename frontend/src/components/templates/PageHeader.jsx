import React from 'react';
import Badge from '../atoms/Badge';

export default function PageHeader({ badge, title, subtitle, children }) {
  return (
    <section className="py-16 lg:py-24 relative overflow-hidden bg-gradient-to-b from-white via-slate-50 to-slate-100/60 w-full">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-14 xl:px-16 relative z-10">
        <div className="max-w-3xl">
          {badge && (
            <div className="mb-6">
              <Badge variant="blue">{badge}</Badge>
            </div>
          )}
          <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 tracking-tight leading-tight">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
              {subtitle}
            </p>
          )}
          {children && <div className="mt-8">{children}</div>}
        </div>
      </div>
    </section>
  );
}
