import Link from 'next/link';
import { ChevronRight, Home } from 'lucide-react';
import { buildBreadcrumbJsonLd } from '@/lib/seo';

export default function Breadcrumbs({ items = [], dark = false }) {
  const fullItems = [{ label: 'Home', href: '/' }, ...items];
  const jsonLd = buildBreadcrumbJsonLd(fullItems);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <nav aria-label="Breadcrumb" className="mb-4">
        <ol
          className={`flex flex-wrap items-center gap-1.5 text-xs sm:text-sm ${
            dark ? 'text-slate-300' : 'text-slate-600'
          }`}
        >
          {fullItems.map((item, idx) => {
            const isLast = idx === fullItems.length - 1;
            return (
              <li key={item.href} className="inline-flex items-center gap-1.5">
                {idx > 0 && (
                  <ChevronRight
                    className={`h-3.5 w-3.5 ${dark ? 'text-slate-500' : 'text-slate-400'}`}
                    aria-hidden="true"
                  />
                )}
                {isLast ? (
                  <span
                    aria-current="page"
                    className={`font-semibold ${dark ? 'text-brand-gold' : 'text-navy-900'}`}
                  >
                    {item.label}
                  </span>
                ) : (
                  <Link
                    href={item.href}
                    className={`inline-flex items-center gap-1 transition-colors ${
                      dark ? 'hover:text-white' : 'hover:text-brand-blue'
                    }`}
                  >
                    {idx === 0 && <Home className="h-3.5 w-3.5" aria-hidden="true" />}
                    <span>{item.label}</span>
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
