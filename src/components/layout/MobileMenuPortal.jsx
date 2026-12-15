'use client';

import { createPortal } from 'react-dom';
import { useEffect, useState } from 'react';

export default function MobileMenuPortal({ open, children }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  if (!mounted || !open) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      style={{ position: 'fixed', inset: 0, zIndex: 2147483000 }}
      className="flex flex-col bg-white md:hidden h-[100dvh] overflow-y-auto"
    >
      {children}
    </div>,
    document.body
  );
}
