'use client';

import { useEffect, useState } from 'react';
import { ArrowUp, MessageCircle, PhoneCall } from 'lucide-react';
import { SITE_CONFIG } from '@/data/site';
import { useLeadModal } from '@/components/layout/LeadModalProvider';

export default function FloatingCTA() {
  const { openLeadModal } = useLeadModal();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    function onScroll() {
      setShowTop(window.scrollY > 420);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2.5 sm:bottom-6 sm:right-6">
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-navy-900 shadow-md transition-transform duration-150 hover:-translate-y-0.5 hover:bg-slate-50"
        >
          <ArrowUp className="h-4 w-4" aria-hidden="true" />
        </button>
      )}

      <button
        type="button"
        onClick={() => openLeadModal()}
        className="inline-flex items-center gap-2 rounded-full bg-brand-gradient px-4 py-2.5 text-xs font-semibold text-white shadow-lg transition-transform duration-150 hover:-translate-y-0.5 sm:text-sm"
      >
        <PhoneCall className="h-4 w-4" aria-hidden="true" />
        <span>Free Counselling</span>
      </button>

      <a
        href={SITE_CONFIG.contact.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with SPH Bangladesh on WhatsApp"
        className="inline-flex items-center gap-2 rounded-full bg-brand-green px-4 py-2.5 text-xs font-semibold text-white shadow-lg transition-transform duration-150 hover:-translate-y-0.5 hover:bg-brand-green-dark sm:text-sm"
      >
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}
