'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { SERVICES } from '@/data/services';
import SectionHeading from '@/components/ui/SectionHeading';
import { cn } from '@/lib/utils';

export default function ServicesSection() {
  const [activeId, setActiveId] = useState(SERVICES[0].id);
  const activeService = SERVICES.find((s) => s.id === activeId) || SERVICES[0];

  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="End-to-End Services"
            title="Nine Practical Stages From Dhaka Counselling to Graduation"
            description="Select any stage below to see what SPH Bangladesh handles before departure and what our international coordinators manage after landing."
          />
          <Link
            href="/services"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-brand-blue hover:underline"
          >
            <span>See full services breakdown</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Interactive selector list */}
          <div
            role="tablist"
            aria-label="SPH Bangladesh 9 services"
            className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1"
          >
            {SERVICES.map((service) => {
              const isSelected = service.id === activeService.id;
              return (
                <button
                  key={service.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(service.id)}
                  className={cn(
                    'flex items-center gap-3.5 rounded-card border px-4 py-3 text-left transition-all duration-150',
                    isSelected
                      ? 'border-navy-900 bg-navy-900 text-white shadow-sm'
                      : 'border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50'
                  )}
                >
                  <span
                    className={cn(
                      'font-heading text-xs font-bold tabular-nums',
                      isSelected ? 'text-brand-gold' : 'text-brand-green'
                    )}
                  >
                    {service.stepNumber}
                  </span>
                  <span className="text-sm font-semibold">{service.title}</span>
                </button>
              );
            })}
          </div>

          {/* Detail panel */}
          <div
            role="tabpanel"
            aria-label={activeService.title}
            className="flex flex-col justify-between rounded-panel border border-slate-200 bg-slate-50 p-6 sm:p-8 lg:col-span-7"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-white px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-blue border border-slate-200">
                  Stage {activeService.stepNumber} of 09
                </span>
                <span className="text-xs font-medium text-slate-500">Included in SPH support</span>
              </div>

              <h3 className="mt-4 font-heading text-2xl font-bold text-slate-900">
                {activeService.title}
              </h3>
              <p className="mt-2.5 text-base leading-relaxed text-slate-700">
                {activeService.shortDesc}
              </p>

              <ul className="mt-6 space-y-3 border-t border-slate-200 pt-5">
                {activeService.details.map((bullet, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-green" aria-hidden="true" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 rounded-card border border-emerald-200 bg-white p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-brand-green">
                What your family receives
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-900">{activeService.outcome}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
