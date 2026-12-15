'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Mail, MapPin, Phone, Send } from 'lucide-react';
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube } from 'react-icons/fa';
import { FOOTER_COLUMNS } from '@/data/navigation';
import { SITE_CONFIG } from '@/data/site';
import { EMAIL_REGEX } from '@/lib/validators';

const SOCIAL_ICONS = {
  Facebook: FaFacebookF,
  Instagram: FaInstagram,
  LinkedIn: FaLinkedinIn,
  YouTube: FaYoutube,
};

export default function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterState, setNewsletterState] = useState('idle'); // idle | done | error

  function handleNewsletter(e) {
    e.preventDefault();
    if (!EMAIL_REGEX.test(newsletterEmail.trim())) {
      setNewsletterState('error');
      return;
    }
    setNewsletterState('done');
    setNewsletterEmail('');
  }

  return (
    <footer className="bg-navy-900 text-slate-300">
      <div className="h-1 w-full bg-brand-gradient" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand & Newsletter */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block">
              <Image
                src="/logo/sph-logo.png"
                alt="SPH Bangladesh - Study Palace Hub"
                width={230}
                height={46}
                className="h-11 w-auto"
              />
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              SPH Bangladesh is the dedicated Bangladesh desk of Study Palace Hub, assisting SSC and
              HSC Science students and their parents with transparent MBBS admissions across Russia,
              Kyrgyzstan, Kazakhstan, Uzbekistan, and Georgia.
            </p>

            <div className="mt-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-brand-gold">
                Intake Alerts & Fee Updates
              </p>
              <form onSubmit={handleNewsletter} noValidate className="mt-2.5 flex gap-2">
                <label htmlFor="footer-newsletter" className="sr-only">
                  Email address for admission updates
                </label>
                <input
                  id="footer-newsletter"
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => {
                    setNewsletterEmail(e.target.value);
                    if (newsletterState !== 'idle') setNewsletterState('idle');
                  }}
                  placeholder="Enter parent or student email"
                  className="w-full rounded-lg border border-navy-700 bg-navy-800 px-3.5 py-2 text-sm text-white placeholder:text-slate-400 focus:border-brand-blue focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to intake updates"
                  className="inline-flex shrink-0 items-center justify-center rounded-lg bg-brand-gradient px-3.5 py-2 text-white transition-opacity hover:opacity-95"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                </button>
              </form>
              {newsletterState === 'error' && (
                <p className="mt-1.5 text-xs text-rose-300">Please enter a valid email address.</p>
              )}
              {newsletterState === 'done' && (
                <p className="mt-1.5 text-xs text-emerald-300">
                  Subscribed. You will receive 2026-27 admission circular reminders.
                </p>
              )}
            </div>

            <div className="mt-6 flex items-center gap-3">
              {SITE_CONFIG.socials.map((item) => {
                const Icon = SOCIAL_ICONS[item.name];
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.name}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-navy-700 bg-navy-800 text-slate-200 transition-colors hover:border-brand-gold hover:text-brand-gold"
                  >
                    {Icon ? <Icon className="h-4 w-4" aria-hidden="true" /> : null}
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_COLUMNS.quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition-colors hover:text-brand-gold">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Destinations */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
              Destinations
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_COLUMNS.destinations.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition-colors hover:text-brand-gold">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <h3 className="mt-7 font-heading text-sm font-bold uppercase tracking-wider text-white">
              Resources
            </h3>
            <ul className="mt-3 grid grid-cols-1 gap-2 text-sm">
              {FOOTER_COLUMNS.resources.slice(0, 5).map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition-colors hover:text-brand-gold">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Offices & Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
              Offices & Helpline
            </h3>
            <div className="mt-4 space-y-4 text-sm">
              <div className="rounded-card border border-navy-700 bg-navy-800 p-3.5">
                <p className="text-xs font-bold uppercase tracking-wider text-brand-gold">
                  {SITE_CONFIG.contact.dhakaOffice.label}
                </p>
                <p className="mt-1 flex items-start gap-2 text-slate-200">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-gold" aria-hidden="true" />
                  <span>{SITE_CONFIG.contact.dhakaOffice.address}</span>
                </p>
                <p className="mt-2 flex items-center gap-2">
                  <Phone className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                  <a href={SITE_CONFIG.contact.phoneHref} className="hover:text-white">
                    {SITE_CONFIG.contact.phoneDisplay}
                  </a>
                </p>
                <p className="mt-1.5 flex items-center gap-2">
                  <Mail className="h-4 w-4 shrink-0 text-blue-300" aria-hidden="true" />
                  <a href={`mailto:${SITE_CONFIG.contact.email}`} className="hover:text-white">
                    {SITE_CONFIG.contact.email}
                  </a>
                </p>
              </div>

              <div className="space-y-2 text-xs leading-relaxed text-slate-400">
                <p>
                  <span className="font-semibold text-slate-200">Head Office (Delhi):</span>{' '}
                  {SITE_CONFIG.contact.headOffice.address}
                </p>
                <p>
                  <span className="font-semibold text-slate-200">International Office (Russia):</span>{' '}
                  {SITE_CONFIG.contact.internationalOffice.address}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-navy-800 pt-6 text-xs text-slate-400 md:flex-row md:items-center">
          <p>{SITE_CONFIG.copyright}</p>
          <div className="flex flex-wrap items-center gap-5">
            {FOOTER_COLUMNS.resources.slice(5).map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-white">
                {link.label}
              </Link>
            ))}
            {FOOTER_COLUMNS.legal.map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-white">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
