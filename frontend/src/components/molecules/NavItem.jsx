import React from 'react';
import { NavLink } from 'react-router-dom';

export default function NavItem({ to, children, badge = null, onClick }) {
  return (
    <NavLink
      to={to}
      onClick={onClick}
      className={({ isActive }) =>
        `h-10 px-3.5 rounded-xl flex items-center gap-1.5 text-sm transition-all duration-150 whitespace-nowrap ${
          isActive
            ? 'text-primary font-semibold bg-primary-50'
            : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50 font-medium'
        }`
      }
    >
      <span>{children}</span>
      {badge && (
        <span className="text-[10px] font-bold tracking-wide uppercase bg-secondary/30 text-slate-900 px-2 py-0.5 rounded-full border border-secondary/60 shadow-xs">
          {badge}
        </span>
      )}
    </NavLink>
  );
}
