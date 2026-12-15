'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, MessageSquareQuote, Play, ArrowRight } from 'lucide-react';
import { MESSAGE_SNAPSHOTS, TESTIMONIALS, VIDEO_TESTIMONIALS } from '@/data/testimonials';
import SectionHeading from '@/components/ui/SectionHeading';
import Modal from '@/components/ui/Modal';

export default function TestimonialsSection({ showFullHeader = true }) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeVideo, setActiveVideo] = useState(null);

  const current = TESTIMONIALS[activeSlide];

  function prevSlide() {
    setActiveSlide((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  }

  function nextSlide() {
    setActiveSlide((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  }

  const isPlaceholderVideo =
    activeVideo && String(activeVideo.youtubeId || '').startsWith('PLACEHOLDER_');

  return (
    <section className="bg-navy-900 py-16 text-white md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {showFullHeader && (
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              dark
              eyebrow="Student & Parent Voices"
              title="Stories From Bogura, Sylhet, Cumilla & Chattogram"
              description="Staging student stories and message logs demonstrating the verification details families check before departure."
            />
            <Link
              href="/testimonials"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-brand-gold hover:underline"
            >
              <span>All student testimonials</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        )}

        {/* Featured Quote Carousel + WhatsApp/Facebook Snapshots */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="flex flex-col justify-between rounded-panel border border-navy-700 bg-navy-800 p-6 sm:p-8 lg:col-span-7">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-navy-900 px-3 py-1 text-xs font-semibold text-brand-gold">
                  <MessageSquareQuote className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{current.batch}</span>
                </span>
                <span className="text-xs text-slate-400">
                  {activeSlide + 1} / {TESTIMONIALS.length}
                </span>
              </div>

              <blockquote className="mt-5 text-lg leading-relaxed text-slate-100 sm:text-xl">
                “{current.quote}”
              </blockquote>
            </div>

            <div className="mt-8 flex flex-wrap items-end justify-between gap-4 border-t border-navy-700 pt-5">
              <div>
                <p className="font-heading text-base font-bold text-white">
                  {current.studentName}
                </p>
                <p className="text-xs text-brand-gold">
                  {current.district} · {current.university} ({current.country})
                </p>
                <p className="mt-1 text-xs text-slate-400">{current.detail}</p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={prevSlide}
                  aria-label="Previous testimonial"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-navy-600 bg-navy-900 text-white transition-colors hover:border-brand-gold hover:text-brand-gold"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label="Next testimonial"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-navy-600 bg-navy-900 text-white transition-colors hover:border-brand-gold hover:text-brand-gold"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Screenshot-style WhatsApp / Facebook message cards */}
          <div className="space-y-3.5 lg:col-span-5">
            {MESSAGE_SNAPSHOTS.map((snap) => (
              <div
                key={snap.id}
                className="rounded-card border border-navy-700 bg-navy-800 p-4 text-sm"
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span
                    className={`rounded px-2 py-0.5 font-semibold ${
                      snap.platform === 'WhatsApp'
                        ? 'bg-emerald-950 text-emerald-300'
                        : 'bg-blue-950 text-blue-300'
                    }`}
                  >
                    {snap.platform} · {snap.tag}
                  </span>
                  <span className="text-slate-400">{snap.timestamp}</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-200">{snap.message}</p>
                <p className="mt-2 text-[11px] font-semibold text-brand-gold">
                  {snap.sender} (Staging sample)
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Lazy-loaded Video Testimonial Facades */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {VIDEO_TESTIMONIALS.map((vid) => (
            <button
              key={vid.id}
              type="button"
              onClick={() => setActiveVideo(vid)}
              className="group overflow-hidden rounded-panel border border-navy-700 bg-navy-800 text-left transition-transform duration-200 hover:-translate-y-1"
            >
              <div className="relative aspect-video bg-navy-950">
                <Image
                  src={vid.thumbnail}
                  alt={vid.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover opacity-90 transition-opacity group-hover:opacity-100"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-navy-950/30">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-gradient text-white shadow-lg transition-transform group-hover:scale-105">
                    <Play className="ml-0.5 h-5 w-5" aria-hidden="true" />
                  </span>
                </div>
                <span className="absolute bottom-2.5 right-2.5 rounded bg-navy-950/85 px-2 py-0.5 text-[11px] font-semibold text-white">
                  {vid.duration}
                </span>
              </div>
              <div className="p-4">
                <h3 className="font-heading text-sm font-bold text-white group-hover:text-brand-gold">
                  {vid.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-brand-gold">{vid.student}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">{vid.summary}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      <Modal
        isOpen={Boolean(activeVideo)}
        onClose={() => setActiveVideo(null)}
        title={activeVideo?.title || 'Student Video Story'}
        maxWidth="max-w-2xl"
      >
        {activeVideo &&
          (isPlaceholderVideo ? (
            <div className="space-y-4">
              <div className="relative aspect-video overflow-hidden rounded-card bg-navy-900">
                <Image
                  src={activeVideo.thumbnail}
                  alt={activeVideo.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 640px"
                  className="object-cover"
                />
              </div>
              <div className="rounded-card border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-950">
                <strong>Staging Video Placeholder:</strong> Replace{' '}
                <code>{activeVideo.youtubeId}</code> in <code>src/data/testimonials.js</code> with
                the verified YouTube video ID to load the live YouTube player here on click.
              </div>
              <p className="text-sm text-slate-700">{activeVideo.summary}</p>
            </div>
          ) : (
            <div className="aspect-video overflow-hidden rounded-card bg-black">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${activeVideo.youtubeId}?autoplay=1`}
                title={activeVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>
          ))}
      </Modal>
    </section>
  );
}
