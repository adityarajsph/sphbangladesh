'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ChevronDown, ExternalLink, Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '@/data/navigation';
import { SITE_CONFIG } from '@/data/site';
import { cn } from '@/lib/utils';
import Button from '@/components/ui/Button';
import CountryFlag from '@/components/ui/CountryFlag';

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [loginOpen, setLoginOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const navRef = useRef(null);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 24);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpenDropdown(null);
    setLoginOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    function onClickOutside(e) {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenDropdown(null);
        setLoginOpen(false);
      }
    }
    function onKeyDown(e) {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setLoginOpen(false);
        setMobileOpen(false);
      }
    }
    document.addEventListener('mousedown', onClickOutside);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onClickOutside);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.classList.add('overflow-hidden');
    } else {
      document.body.classList.remove('overflow-hidden');
    }
    return () => document.body.classList.remove('overflow-hidden');
  }, [mobileOpen]);

  return (
    <header
      ref={navRef}
      className={cn(
        'sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/95 backdrop-blur-md transition-all duration-200',
        scrolled ? 'py-2 shadow-header' : 'py-3.5'
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="shrink-0 focus-visible:rounded-lg" aria-label="SPH Bangladesh Home">
          <Image
            src="/logo/sph-logo.png"
            alt="SPH Bangladesh - Study Palace Hub"
            width={220}
            height={44}
            className={cn('w-auto transition-all duration-200', scrolled ? 'h-9' : 'h-10 sm:h-11')}
            priority
          />
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const hasChildren = Boolean(item.children?.length);
            const isActive =
              item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
            const isOpen = openDropdown === item.label;

            if (!hasChildren) {
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={cn(
                    'rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-slate-100 text-brand-blue font-semibold'
                      : 'text-slate-700 hover:bg-slate-50 hover:text-navy-900'
                  )}
                >
                  {item.label}
                </Link>
              );
            }

            return (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setOpenDropdown(item.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-haspopup="true"
                  onClick={() => setOpenDropdown(isOpen ? null : item.label)}
                  className={cn(
                    'inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                    isActive || isOpen
                      ? 'bg-slate-100 text-brand-blue font-semibold'
                      : 'text-slate-700 hover:bg-slate-50 hover:text-navy-900'
                  )}
                >
                  <span>{item.label}</span>
                  <ChevronDown
                    className={cn(
                      'h-4 w-4 transition-transform duration-150',
                      isOpen && 'rotate-180'
                    )}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div
                    className={cn(
                      'absolute left-0 top-full z-50 pt-1.5',
                      item.isMegaCountries ? 'w-[420px]' : 'w-72'
                    )}
                  >
                    <div className="rounded-card border border-slate-200 bg-white p-2 shadow-xl">
                      {item.children.map((child) => {
                        const slugMatch = child.href.match(/\/countries\/([a-z]+)/);
                        return (
                          <Link
                            key={child.href}
                            href={child.href}
                            onClick={() => setOpenDropdown(null)}
                            className="flex items-start justify-between gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-slate-50"
                          >
                            <div className="flex items-start gap-2.5">
                              {slugMatch && (
                                <CountryFlag
                                  slug={slugMatch[1]}
                                  className="mt-0.5 h-4 w-6 shrink-0 rounded-[2px] border border-slate-200"
                                />
                              )}
                              <div>
                                <div className="text-sm font-semibold text-slate-900">
                                  {child.label}
                                </div>
                                {(child.description || child.note) && (
                                  <div className="mt-0.5 text-xs text-slate-500">
                                    {child.description || child.note}
                                  </div>
                                )}
                              </div>
                            </div>
                            {child.badge && (
                              <span
                                className={cn(
                                  'shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold',
                                  child.badge === 'Also available'
                                    ? 'bg-slate-100 text-slate-600'
                                    : child.badge === 'Overview'
                                    ? 'bg-blue-50 text-brand-blue'
                                    : 'bg-emerald-50 text-brand-green'
                                )}
                              >
                                {child.badge}
                              </span>
                            )}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Right actions */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <div className="relative">
            <button
              type="button"
              aria-expanded={loginOpen}
              aria-haspopup="true"
              onClick={() => setLoginOpen((prev) => !prev)}
              className="inline-flex items-center gap-1 rounded-full border border-slate-300 px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-navy-900 hover:text-navy-900"
            >
              <span>Login</span>
              <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            {loginOpen && (
              <div className="absolute right-0 top-full z-50 mt-1.5 w-52 rounded-card border border-slate-200 bg-white p-1.5 shadow-xl">
                <a
                  href={SITE_CONFIG.crmLinks.studentLogin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50"
                >
                  <span>Student CRM Login</span>
                  <ExternalLink className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                </a>
                <a
                  href={SITE_CONFIG.crmLinks.adminLogin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50"
                >
                  <span>Admin CRM Login</span>
                  <ExternalLink className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                </a>
              </div>
            )}
          </div>

          <Button href="/apply" size="sm">
            Apply Now
          </Button>
        </div>

        {/* Mobile burger button */}
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Open navigation menu"
          aria-expanded={mobileOpen}
          className="flex items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-800 hover:bg-slate-50 lg:hidden"
        >
          <Menu className="h-6 w-6" aria-hidden="true" />
        </button>
      </div>

      {/* Full-screen mobile drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex flex-col bg-white lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile menu"
        >
          <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3.5">
            <Link href="/" onClick={() => setMobileOpen(false)}>
              <Image
                src="/logo/sph-logo.png"
                alt="SPH Bangladesh"
                width={200}
                height={40}
                className="h-9 w-auto"
              />
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="rounded-lg border border-slate-200 p-2 text-slate-700"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-4 py-4">
            <nav aria-label="Mobile navigation" className="divide-y divide-slate-100">
              {NAV_ITEMS.map((item) => {
                const hasChildren = Boolean(item.children?.length);
                const isExpanded = mobileExpanded === item.label;

                if (!hasChildren) {
                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="block py-3.5 text-base font-semibold text-slate-900"
                    >
                      {item.label}
                    </Link>
                  );
                }

                return (
                  <div key={item.label} className="py-1">
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() => setMobileExpanded(isExpanded ? null : item.label)}
                      className="flex w-full items-center justify-between py-3 text-left text-base font-semibold text-slate-900"
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={cn(
                          'h-5 w-5 text-slate-500 transition-transform',
                          isExpanded && 'rotate-180'
                        )}
                        aria-hidden="true"
                      />
                    </button>
                    {isExpanded && (
                      <div className="mb-3 space-y-1 pl-3">
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            onClick={() => setMobileOpen(false)}
                            className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>

            <div className="mt-6 space-y-3 border-t border-slate-200 pt-5">
              <Button href="/apply" className="w-full" onClick={() => setMobileOpen(false)}>
                Apply Now
              </Button>
              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={SITE_CONFIG.crmLinks.studentLogin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-slate-300 px-4 py-2.5 text-xs font-semibold text-slate-800"
                >
                  <span>Student Login</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={SITE_CONFIG.crmLinks.adminLogin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-slate-300 px-4 py-2.5 text-xs font-semibold text-slate-800"
                >
                  <span>Admin Login</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
