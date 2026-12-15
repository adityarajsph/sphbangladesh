'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Accordion({ items, defaultOpenIndex = 0, dark = false }) {
  const [openIndex, setOpenIndex] = useState(defaultOpenIndex);

  return (
    <div className={cn('divide-y rounded-panel border', dark ? 'divide-navy-700 border-navy-700 bg-navy-800' : 'divide-slate-200 border-slate-200 bg-white')}>
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const triggerId = `accordion-btn-${item.id || idx}`;
        const panelId = `accordion-panel-${item.id || idx}`;

        return (
          <div key={item.id || idx} className="group">
            <h3>
              <button
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                className={cn(
                  'flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-base font-semibold transition-colors sm:px-6 sm:py-5',
                  dark
                    ? 'text-white hover:bg-navy-700/60'
                    : 'text-slate-900 hover:bg-slate-50'
                )}
              >
                <span>{item.question || item.q}</span>
                <ChevronDown
                  className={cn(
                    'h-5 w-5 shrink-0 transition-transform duration-200',
                    dark ? 'text-brand-gold' : 'text-brand-blue',
                    isOpen && 'rotate-180'
                  )}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              hidden={!isOpen}
              className={cn(
                'px-5 pb-5 text-sm leading-relaxed sm:px-6 sm:text-[0.95rem]',
                dark ? 'text-slate-300' : 'text-slate-600'
              )}
            >
              {item.answer || item.a}
            </div>
          </div>
        );
      })}
    </div>
  );
}
