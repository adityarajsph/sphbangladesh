'use client';

import { Mail, MessageCircle, Phone } from 'lucide-react';
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube } from 'react-icons/fa';
import { SITE_CONFIG } from '@/data/site';
import { useLeadModal } from '@/components/layout/LeadModalProvider';

const SOCIAL_ICON_MAP = {
  Facebook: FaFacebookF,
  Instagram: FaInstagram,
  LinkedIn: FaLinkedinIn,
  YouTube: FaYoutube,
};

export default function TopBar() {
  const { openLeadModal } = useLeadModal();

  return (
    <div className="relative z-40 bg-navy-950 text-xs text-slate-300">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-4">
          <a
            href={SITE_CONFIG.contact.phoneHref}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
          >
            <Phone className="h-3.5 w-3.5 text-brand-gold" aria-hidden="true" />
            <span>{SITE_CONFIG.contact.phoneDisplay}</span>
          </a>
          <a
            href={`mailto:${SITE_CONFIG.contact.email}`}
            className="hidden items-center gap-1.5 transition-colors hover:text-white sm:inline-flex"
          >
            <Mail className="h-3.5 w-3.5 text-brand-gold" aria-hidden="true" />
            <span>{SITE_CONFIG.contact.email}</span>
          </a>
          <a
            href={SITE_CONFIG.contact.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-emerald-300 transition-colors hover:text-emerald-200"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>WhatsApp Desk</span>
          </a>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden items-center gap-2.5 md:flex">
            {SITE_CONFIG.socials.map((item) => {
              const Icon = SOCIAL_ICON_MAP[item.name];
              return (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Study Palace Hub on ${item.name}`}
                  className="rounded p-1 text-slate-300 transition-colors hover:text-brand-gold"
                >
                  {Icon ? <Icon className="h-3.5 w-3.5" aria-hidden="true" /> : null}
                </a>
              );
            })}
          </div>
          <button
            type="button"
            onClick={() => openLeadModal()}
            className="font-semibold text-brand-gold underline-offset-4 transition-colors hover:text-white hover:underline"
          >
            Free Counselling
          </button>
        </div>
      </div>
    </div>
  );
}
