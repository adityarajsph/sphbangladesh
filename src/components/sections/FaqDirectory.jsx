'use client';

import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { FAQ_CATEGORIES } from '@/data/faqs';
import Accordion from '@/components/ui/Accordion';
import { cn } from '@/lib/utils';

export default function FaqDirectory({ faqs }) {
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    return faqs.filter((item) => {
      if (category !== 'All' && item.category !== category) return false;
      if (query.trim()) {
        const q = query.trim().toLowerCase();
        if (!`${item.question} ${item.answer}`.toLowerCase().includes(q)) return false;
      }
      return true;
    });
  }, [faqs, category, query]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div className="flex flex-wrap gap-2">
          {FAQ_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={cn(
                'rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors',
                category === cat
                  ? 'border-navy-900 bg-navy-900 text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <label htmlFor="faq-search" className="sr-only">
            Search frequently asked questions
          </label>
          <input
            id="faq-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search e.g. BMDC, halal, bank..."
            className="w-full rounded-full border border-slate-300 bg-white py-2 pl-9 pr-4 text-sm focus:border-brand-blue focus:outline-none"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-panel border border-slate-200 bg-slate-50 p-10 text-center">
          <p className="font-heading text-lg font-bold text-slate-900">No matching questions</p>
          <p className="mt-1 text-sm text-slate-600">
            Try clearing your search or select “All” above.
          </p>
        </div>
      ) : (
        <Accordion items={filtered} defaultOpenIndex={0} />
      )}
    </div>
  );
}
