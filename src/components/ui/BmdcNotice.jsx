import { ShieldAlert } from 'lucide-react';
import { SITE_CONFIG } from '@/data/site';

export default function BmdcNotice({ compact = false }) {
  return (
    <div
      className={`rounded-card border border-amber-200 bg-amber-50/80 text-slate-800 ${
        compact ? 'px-4 py-3 text-xs' : 'p-5 text-sm'
      }`}
    >
      <div className="flex items-start gap-3">
        <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" aria-hidden="true" />
        <div>
          <p className="font-semibold text-slate-900">
            Regulatory & Fee Verification Notice (BMDC & WDOMS)
          </p>
          <p className="mt-1 leading-relaxed text-slate-700">
            {SITE_CONFIG.medicalAuthorityNotice} Tuition and hostel amounts shown in BDT and USD are
            indicative estimates calculated at an assumed rate of BDT {SITE_CONFIG.exchangeRateUsdToBdt} per
            USD and are subject to official university invoices.
          </p>
        </div>
      </div>
    </div>
  );
}
