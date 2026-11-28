import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

export default function FaqAccordion({ items }) {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <div className="space-y-3.5">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div
            key={index}
            className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
              isOpen
                ? 'bg-secondary/40 border-primary/30 shadow-soft'
                : 'bg-white border-slate-100 hover:border-slate-200 shadow-xs'
            }`}
          >
            <button
              type="button"
              onClick={() => toggle(index)}
              className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 focus:outline-none"
              aria-expanded={isOpen}
            >
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                  isOpen ? 'bg-primary text-white' : 'bg-slate-100 text-slate-500'
                }`}>
                  <HelpCircle className="w-4 h-4" />
                </div>
                <span className="font-heading font-semibold text-sm sm:text-base text-navy">
                  {item.question}
                </span>
              </div>
              <ChevronDown
                className={`w-5 h-5 text-primary shrink-0 transition-transform duration-300 ${
                  isOpen ? 'rotate-180 text-primary' : 'text-slate-400'
                }`}
              />
            </button>

            {isOpen && (
              <div className="px-5 sm:px-6 pb-6 pt-1 text-slate-600 text-sm leading-relaxed border-t border-primary/10">
                <p className="pl-11">{item.answer}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
