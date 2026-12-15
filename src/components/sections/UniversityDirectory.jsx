'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Award, ArrowRight, Search } from 'lucide-react';
import { formatBdtFromUsd, formatUsd } from '@/lib/utils';
import CountryFlag from '@/components/ui/CountryFlag';

const COUNTRY_FILTERS = [
  { slug: 'all', label: 'All 5 Countries' },
  { slug: 'russia', label: 'Russia' },
  { slug: 'kyrgyzstan', label: 'Kyrgyzstan' },
  { slug: 'kazakhstan', label: 'Kazakhstan' },
  { slug: 'uzbekistan', label: 'Uzbekistan' },
  { slug: 'georgia', label: 'Georgia (Also available)' },
];

const FEE_FILTERS = [
  { id: 'all', label: 'Any Annual Tuition' },
  { id: 'under-4000', label: 'Under $4,000 / yr (~BDT 4.8L)' },
  { id: '4000-5500', label: '$4,000 – $5,500 / yr' },
  { id: 'above-5500', label: 'Above $5,500 / yr' },
];

export default function UniversityDirectory({ universities, initialCountry = 'all' }) {
  const [country, setCountry] = useState(initialCountry);
  const [feeBand, setFeeBand] = useState('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    return universities.filter((u) => {
      if (country !== 'all' && u.countrySlug !== country) return false;
      if (feeBand === 'under-4000' && u.annualTuitionUsd >= 4000) return false;
      if (
        feeBand === '4000-5500' &&
        (u.annualTuitionUsd < 4000 || u.annualTuitionUsd > 5500)
      ) {
        return false;
      }
      if (feeBand === 'above-5500' && u.annualTuitionUsd <= 5500) return false;

      if (query.trim()) {
        const q = query.trim().toLowerCase();
        const haystack = `${u.name} ${u.shortName} ${u.city} ${u.countryName}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [universities, country, feeBand, query]);

  return (
    <div>
      {/* Filters Bar */}
      <div className="rounded-panel border border-slate-200 bg-slate-50 p-4 sm:p-5">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
          <div className="relative md:col-span-5">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <label htmlFor="uni-search" className="sr-only">
              Search university by name or city
            </label>
            <input
              id="uni-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search university name, city (e.g. Samara, Osh, Bukhara)..."
              className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-blue focus:outline-none"
            />
          </div>

          <div className="md:col-span-4">
            <label htmlFor="uni-country" className="sr-only">
              Filter by country
            </label>
            <select
              id="uni-country"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-800 focus:border-brand-blue focus:outline-none"
            >
              {COUNTRY_FILTERS.map((f) => (
                <option key={f.slug} value={f.slug}>
                  {f.label}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3">
            <label htmlFor="uni-fee" className="sr-only">
              Filter by tuition fee range
            </label>
            <select
              id="uni-fee"
              value={feeBand}
              onChange={(e) => setFeeBand(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-800 focus:border-brand-blue focus:outline-none"
            >
              {FEE_FILTERS.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
          <span>
            Showing <strong>{filtered.length}</strong> of {universities.length} partner universities
          </span>
          {(country !== 'all' || feeBand !== 'all' || query) && (
            <button
              type="button"
              onClick={() => {
                setCountry('all');
                setFeeBand('all');
                setQuery('');
              }}
              className="font-semibold text-brand-blue hover:underline"
            >
              Reset filters
            </button>
          )}
        </div>
      </div>

      {/* Results Grid */}
      {filtered.length === 0 ? (
        <div className="mt-8 rounded-panel border border-slate-200 bg-white p-10 text-center">
          <p className="font-heading text-lg font-bold text-slate-900">
            No universities matched your current filter
          </p>
          <p className="mt-1.5 text-sm text-slate-600">
            Clear your search or select “All 5 Countries” to view every partner university.
          </p>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((uni) => (
            <Link
              key={uni.slug}
              href={`/universities/${uni.slug}`}
              className="group flex flex-col justify-between overflow-hidden rounded-panel border border-slate-200 bg-white shadow-card transition-all duration-200 hover:-translate-y-1 hover:border-brand-blue/40 hover:shadow-card-hover"
            >
              <div>
                <div className="relative aspect-[3/2] bg-navy-900">
                  <Image
                    src={uni.image}
                    alt={uni.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-navy-900/90 px-2.5 py-1 text-[11px] font-semibold text-brand-gold">
                    <Award className="h-3 w-3" aria-hidden="true" />
                    <span>Official Contractor</span>
                  </div>
                  {uni.isPlaceholderData && (
                    <div className="absolute right-3 top-3 rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-bold text-amber-900">
                      Staging Placeholder
                    </div>
                  )}
                </div>

                <div className="p-5">
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                    <CountryFlag slug={uni.countrySlug} className="h-3.5 w-5 rounded-[2px]" />
                    <span>
                      {uni.city}, {uni.countryName} · Est. {uni.founded}
                    </span>
                  </div>
                  <h2 className="mt-2 font-heading text-lg font-bold text-slate-900 group-hover:text-brand-blue">
                    {uni.name}
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">{uni.summary}</p>
                </div>
              </div>

              <div className="border-t border-slate-100 px-5 py-4">
                <div className="flex items-center justify-between text-xs">
                  <div>
                    <span className="text-slate-500">Indicative Tuition</span>
                    <p className="font-bold text-navy-900">
                      {formatBdtFromUsd(uni.annualTuitionUsd)} / yr ({formatUsd(uni.annualTuitionUsd)})
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 font-semibold text-brand-blue">
                    <span>Details</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
