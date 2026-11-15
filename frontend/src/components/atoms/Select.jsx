import React from 'react';

export default function Select({
  label,
  id,
  options = [],
  value,
  onChange,
  required = false,
  className = '',
  ...props
}) {
  return (
    <div className="w-full">
      {label && (
        <label htmlFor={id} className="block text-xs text-slate-700 font-semibold mb-1.5">
          {label} {required && <span className="text-blue-600">*</span>}
        </label>
      )}
      <select
        id={id}
        value={value}
        onChange={onChange}
        required={required}
        className={`w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-sm transition-all focus:bg-white focus:border-primary focus:outline-none focus:ring-2 focus:ring-blue-100 ${className}`}
        {...props}
      >
        {options.map((opt, i) => (
          <option key={i} value={typeof opt === 'string' ? opt : opt.value}>
            {typeof opt === 'string' ? opt : opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}
