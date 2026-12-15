'use client';

import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import Modal from '@/components/ui/Modal';
import LeadForm from '@/components/forms/LeadForm';

const LeadModalContext = createContext({
  openLeadModal: () => {},
});

const SESSION_KEY = 'sph_bd_lead_popup_seen';

export function useLeadModal() {
  return useContext(LeadModalContext);
}

export default function LeadModalProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const [defaultCountry, setDefaultCountry] = useState('');

  const openLeadModal = useCallback((country = '') => {
    setDefaultCountry(country);
    setIsOpen(true);
    try {
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // Ignore storage access errors in restricted browsing modes
    }
  }, []);

  const closeLeadModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  useEffect(() => {
    let alreadySeen = false;
    try {
      alreadySeen = sessionStorage.getItem(SESSION_KEY) === '1';
    } catch {
      alreadySeen = false;
    }
    if (alreadySeen) return;

    const timer = setTimeout(() => {
      try {
        if (sessionStorage.getItem(SESSION_KEY) !== '1') {
          sessionStorage.setItem(SESSION_KEY, '1');
          setIsOpen(true);
        }
      } catch {
        setIsOpen(true);
      }
    }, 15000);

    function handleMouseLeave(e) {
      if (e.clientY <= 8) {
        try {
          if (sessionStorage.getItem(SESSION_KEY) !== '1') {
            sessionStorage.setItem(SESSION_KEY, '1');
            setIsOpen(true);
          }
        } catch {
          setIsOpen(true);
        }
      }
    }

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => {
      clearTimeout(timer);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <LeadModalContext.Provider value={{ openLeadModal }}>
      {children}
      <Modal
        isOpen={isOpen}
        onClose={closeLeadModal}
        title="Speak With an SPH Bangladesh Counsellor"
      >
        <p className="mb-4 text-sm leading-relaxed text-slate-600">
          Share your SSC/HSC GPA and preferred country. Receive an itemised 6-year fee breakdown in
          BDT and USD before making any admission decision.
        </p>
        <LeadForm
          variant="modal"
          defaultCountry={defaultCountry}
          sourceTag="lead_modal"
          submitLabel="Get Written Fee Sheet"
        />
      </Modal>
    </LeadModalContext.Provider>
  );
}
