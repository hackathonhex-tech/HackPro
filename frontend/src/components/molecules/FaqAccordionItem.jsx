import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function FaqAccordionItem({ question, answer }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="card-soft overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-4 text-left flex justify-between items-center text-slate-900 font-semibold text-sm sm:text-base focus:outline-none"
      >
        <span>{question}</span>
        <ChevronDown
          className={`w-5 h-5 text-primary transform transition-transform duration-200 shrink-0 ml-4 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>
      {isOpen && (
        <div className="px-6 pb-4 text-slate-600 text-xs sm:text-sm leading-relaxed border-t border-slate-100 pt-3">
          {answer}
        </div>
      )}
    </div>
  );
}
