import React from 'react';

export default function FeatureCard({
  icon,
  number,
  title,
  description,
  badge = null,
  highlight = false,
  footer = null,
}) {
  return (
    <div
      className={`card-soft p-6 sm:p-7 relative overflow-hidden flex flex-col justify-between ${
        highlight ? 'border-2 border-primary/30 bg-blue-50/40' : ''
      }`}
    >
      <div>
        <div className="flex items-center justify-between mb-4">
          {number && (
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-primary font-bold text-base flex items-center justify-center border border-blue-100">
              {number}
            </div>
          )}
          {icon && (
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-primary flex items-center justify-center border border-blue-100">
              {icon}
            </div>
          )}
          {badge && (
            <span className="text-[11px] font-medium bg-emerald-50 text-emerald-700 px-2.5 py-0.5 rounded-full border border-emerald-200">
              {badge}
            </span>
          )}
        </div>

        <h3 className="text-lg font-bold text-slate-900 mt-2">{title}</h3>
        <p className="text-slate-600 text-sm mt-2 leading-relaxed">{description}</p>
      </div>

      {footer && <div className="mt-5 pt-4 border-t border-slate-100">{footer}</div>}
    </div>
  );
}
