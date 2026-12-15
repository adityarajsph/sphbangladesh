'use client';

import { useState } from 'react';
import { CheckCircle2, Download, FileText, Lock } from 'lucide-react';
import { BROCHURES } from '@/data/events';
import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';
import LeadForm from '@/components/forms/LeadForm';

export default function BrochuresClient() {
  const [hasAccess, setHasAccess] = useState(false);
  const [modalBrochure, setModalBrochure] = useState(null);

  return (
    <>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {BROCHURES.map((br) => (
          <article
            key={br.id}
            className="flex flex-col justify-between rounded-panel border border-slate-200 bg-white p-6 shadow-card"
          >
            <div>
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="inline-flex items-center gap-1.5 font-semibold text-brand-green">
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>{br.country}</span>
                </span>
                <span className="text-slate-500">{br.pages}</span>
              </div>
              <h2 className="mt-3 font-heading text-xl font-bold text-slate-900">{br.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{br.summary}</p>
            </div>

            <div className="mt-6 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
              <span className="text-xs text-slate-500">{br.fileSize}</span>
              {hasAccess ? (
                <a
                  href="/downloads/sph-bangladesh-document-checklist.txt"
                  download={`${br.id}-staging.txt`}
                  className="inline-flex items-center gap-1.5 rounded-full bg-brand-gradient px-4 py-2 text-xs font-semibold text-white"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Download Booklet</span>
                </a>
              ) : (
                <Button size="sm" onClick={() => setModalBrochure(br)}>
                  <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Request Download</span>
                </Button>
              )}
            </div>
          </article>
        ))}
      </div>

      {hasAccess && (
        <div className="mt-8 flex items-center gap-2.5 rounded-card border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
          <CheckCircle2 className="h-5 w-5 shrink-0 text-brand-green" aria-hidden="true" />
          <span>
            All four staging brochure downloads are ready above (currently linked to our staging
            checklist file until final PDFs are uploaded).
          </span>
        </div>
      )}

      <Modal
        isOpen={Boolean(modalBrochure)}
        onClose={() => setModalBrochure(null)}
        title={modalBrochure ? `Download: ${modalBrochure.title}` : 'Access Booklets'}
      >
        <p className="mb-4 text-xs leading-relaxed text-slate-600">
          Complete this short form once to gain immediate download links for all four country and
          university booklets.
        </p>
        <LeadForm
          variant="modal"
          sourceTag={`brochure_${modalBrochure?.id || 'general'}`}
          submitLabel="Access & Download"
          onSuccess={() => {
            setHasAccess(true);
            setModalBrochure(null);
          }}
        />
      </Modal>
    </>
  );
}
