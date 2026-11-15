import React from 'react';

export default function StatCard({ value, label, highlight = false }) {
  return (
    <div className="p-4 bg-white rounded-2xl border border-slate-200/80 shadow-sm text-center">
      <div className={`text-3xl font-bold ${highlight ? 'text-primary' : 'text-slate-900'}`}>
        {value}
      </div>
      <div className="text-xs text-slate-500 font-medium mt-1">
        {label}
      </div>
    </div>
  );
}
