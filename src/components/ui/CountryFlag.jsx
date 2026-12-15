// Crisp geometric SVG country flags so we never rely on emoji flags across OS renderers.

export default function CountryFlag({ slug, className = 'h-5 w-7 rounded-[3px] border border-slate-200/80 shrink-0' }) {
  if (slug === 'russia') {
    return (
      <svg viewBox="0 0 30 20" className={className} aria-hidden="true">
        <rect width="30" height="6.67" y="0" fill="#FFFFFF" />
        <rect width="30" height="6.67" y="6.67" fill="#0039A6" />
        <rect width="30" height="6.67" y="13.33" fill="#D52B1E" />
      </svg>
    );
  }

  if (slug === 'kyrgyzstan') {
    return (
      <svg viewBox="0 0 30 20" className={className} aria-hidden="true">
        <rect width="30" height="20" fill="#E8112D" />
        <circle cx="15" cy="10" r="4.5" fill="#FFEF00" />
        <path d="M12.2 8.2c1.8 1.4 3.8 1.4 5.6 0M12.2 11.8c1.8-1.4 3.8-1.4 5.6 0" stroke="#E8112D" strokeWidth="0.9" fill="none" />
      </svg>
    );
  }

  if (slug === 'kazakhstan') {
    return (
      <svg viewBox="0 0 30 20" className={className} aria-hidden="true">
        <rect width="30" height="20" fill="#00AFCA" />
        <circle cx="15" cy="9.5" r="3.4" fill="#FEC50C" />
        <rect x="2.2" y="2" width="1.6" height="16" fill="#FEC50C" opacity="0.85" />
      </svg>
    );
  }

  if (slug === 'uzbekistan') {
    return (
      <svg viewBox="0 0 30 20" className={className} aria-hidden="true">
        <rect width="30" height="6.2" y="0" fill="#0099B5" />
        <rect width="30" height="0.8" y="6.2" fill="#CE1126" />
        <rect width="30" height="6" y="7" fill="#FFFFFF" />
        <rect width="30" height="0.8" y="13" fill="#CE1126" />
        <rect width="30" height="6.2" y="13.8" fill="#1EB53A" />
        <circle cx="5.2" cy="3.1" r="1.7" fill="#FFFFFF" />
        <circle cx="6.0" cy="3.1" r="1.4" fill="#0099B5" />
      </svg>
    );
  }

  // Georgia
  return (
    <svg viewBox="0 0 30 20" className={className} aria-hidden="true">
      <rect width="30" height="20" fill="#FFFFFF" />
      <rect x="13" y="0" width="4" height="20" fill="#FF0000" />
      <rect x="0" y="8" width="30" height="4" fill="#FF0000" />
      <path d="M6.5 2.5v3M5 4h3M23.5 2.5v3M22 4h3M6.5 14.5v3M5 16h3M23.5 14.5v3M22 16h3" stroke="#FF0000" strokeWidth="1.2" />
    </svg>
  );
}
