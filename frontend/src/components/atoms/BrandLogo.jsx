import React from 'react';
import { Link } from 'react-router-dom';

export default function BrandLogo({ subtitle = true, scrolled = false }) {
  return (
    <Link to="/" className="flex items-center gap-3 shrink-0 select-none group">
      <img
        src="/logo.png"
        alt="HACKPRO Logo"
        className={`w-auto object-contain transition-all duration-300 group-hover:scale-105 ${
          scrolled ? 'h-8 sm:h-9' : 'h-9 sm:h-10'
        }`}
      />
      <div className="flex flex-col justify-center">
        <span className={`font-extrabold tracking-tight text-slate-900 leading-none transition-all duration-300 ${
          scrolled ? 'text-lg sm:text-xl' : 'text-xl'
        }`}>
          HACK<span className="text-primary">PRO</span>
        </span>
        {subtitle && (
          <span className={`text-[11px] font-medium text-slate-400 mt-1 leading-none tracking-normal transition-all duration-300 ${
            scrolled ? 'hidden' : 'hidden sm:block'
          }`}>
            Platform & Operations Engine
          </span>
        )}
      </div>
    </Link>
  );
}
