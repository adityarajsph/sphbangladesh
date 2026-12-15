'use client';

import { useState } from 'react';
import { Calendar, Clock, MapPin } from 'lucide-react';
import { UPCOMING_EVENTS } from '@/data/events';
import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';
import LeadForm from '@/components/forms/LeadForm';

export default function EventsClient() {
  const [selectedEvent, setSelectedEvent] = useState(null);

  return (
    <>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {UPCOMING_EVENTS.map((evt) => (
          <article
            key={evt.id}
            className="flex flex-col justify-between rounded-panel border border-slate-200 bg-white p-6 shadow-card"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-brand-blue">
                  {evt.type}
                </span>
                <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800">
                  Staging Schedule
                </span>
              </div>

              <h2 className="mt-4 font-heading text-xl font-bold text-slate-900">{evt.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{evt.summary}</p>

              <dl className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-xs text-slate-700">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-brand-green" aria-hidden="true" />
                  <dd className="font-semibold">{evt.dateLabel}</dd>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-brand-blue" aria-hidden="true" />
                  <dd>{evt.timeLabel}</dd>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-navy-900" aria-hidden="true" />
                  <dd>{evt.venue}</dd>
                </div>
              </dl>
            </div>

            <div className="mt-6 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
              <span className="text-xs font-medium text-slate-500">
                {evt.seatsLeft} seats left (Placeholder)
              </span>
              <Button size="sm" onClick={() => setSelectedEvent(evt)}>
                Reserve Seat
              </Button>
            </div>
          </article>
        ))}
      </div>

      <Modal
        isOpen={Boolean(selectedEvent)}
        onClose={() => setSelectedEvent(null)}
        title={selectedEvent ? `Register: ${selectedEvent.title}` : 'Event Registration'}
      >
        {selectedEvent && (
          <div>
            <p className="mb-4 text-xs leading-relaxed text-slate-600">
              {selectedEvent.dateLabel} · {selectedEvent.timeLabel} · {selectedEvent.venue}
            </p>
            <LeadForm
              variant="modal"
              sourceTag={`event_${selectedEvent.id}`}
              submitLabel="Confirm Seat Reservation"
            />
          </div>
        )}
      </Modal>
    </>
  );
}
