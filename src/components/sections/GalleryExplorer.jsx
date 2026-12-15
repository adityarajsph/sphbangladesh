'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Play } from 'lucide-react';
import { PHOTO_GALLERY } from '@/data/gallery';
import { VIDEO_TESTIMONIALS } from '@/data/testimonials';
import Modal from '@/components/ui/Modal';
import { cn } from '@/lib/utils';

export default function GalleryExplorer() {
  const [tab, setTab] = useState('photos'); // photos | videos
  const [activePhoto, setActivePhoto] = useState(null);
  const [activeVideo, setActiveVideo] = useState(null);

  const isPlaceholderVideo =
    activeVideo && String(activeVideo.youtubeId || '').startsWith('PLACEHOLDER_');

  return (
    <div>
      {/* Tabs */}
      <div className="inline-flex rounded-full border border-slate-200 bg-slate-100 p-1" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'photos'}
          onClick={() => setTab('photos')}
          className={cn(
            'rounded-full px-5 py-2 text-sm font-semibold transition-colors',
            tab === 'photos' ? 'bg-navy-900 text-white' : 'text-slate-700 hover:text-navy-900'
          )}
        >
          Photo Plates ({PHOTO_GALLERY.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'videos'}
          onClick={() => setTab('videos')}
          className={cn(
            'rounded-full px-5 py-2 text-sm font-semibold transition-colors',
            tab === 'videos' ? 'bg-navy-900 text-white' : 'text-slate-700 hover:text-navy-900'
          )}
        >
          Video Stories ({VIDEO_TESTIMONIALS.length})
        </button>
      </div>

      {tab === 'photos' ? (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PHOTO_GALLERY.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActivePhoto(item)}
              className="group overflow-hidden rounded-panel border border-slate-200 bg-white text-left shadow-card transition-all hover:-translate-y-1 hover:shadow-card-hover"
            >
              <div className="relative aspect-[16/10] bg-navy-900">
                <Image
                  src={item.image}
                  alt={item.caption}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-5">
                <span className="text-xs font-bold uppercase tracking-wider text-brand-green">
                  {item.category}
                </span>
                <h2 className="mt-1 font-heading text-lg font-bold text-slate-900">{item.title}</h2>
                <p className="mt-1 text-xs font-medium text-slate-500">{item.location}</p>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">{item.caption}</p>
              </div>
            </button>
          ))}
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {VIDEO_TESTIMONIALS.map((vid) => (
            <button
              key={vid.id}
              type="button"
              onClick={() => setActiveVideo(vid)}
              className="group overflow-hidden rounded-panel border border-slate-200 bg-white text-left shadow-card transition-all hover:-translate-y-1"
            >
              <div className="relative aspect-video bg-navy-900">
                <Image
                  src={vid.thumbnail}
                  alt={vid.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-navy-950/30">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-gradient text-white shadow-lg">
                    <Play className="ml-0.5 h-5 w-5" aria-hidden="true" />
                  </span>
                </div>
                <span className="absolute bottom-2.5 right-2.5 rounded bg-navy-950/85 px-2 py-0.5 text-xs font-semibold text-white">
                  {vid.duration}
                </span>
              </div>
              <div className="p-5">
                <h2 className="font-heading text-base font-bold text-slate-900">{vid.title}</h2>
                <p className="mt-1 text-xs font-semibold text-brand-blue">{vid.student}</p>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">{vid.summary}</p>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Photo Lightbox Modal */}
      <Modal
        isOpen={Boolean(activePhoto)}
        onClose={() => setActivePhoto(null)}
        title={activePhoto?.title || 'Gallery Photo'}
        maxWidth="max-w-3xl"
      >
        {activePhoto && (
          <div className="space-y-4">
            <div className="relative aspect-[16/10] overflow-hidden rounded-card bg-navy-900">
              <Image
                src={activePhoto.image}
                alt={activePhoto.caption}
                fill
                sizes="(max-width: 768px) 100vw, 760px"
                className="object-cover"
              />
            </div>
            <p className="text-xs font-semibold text-brand-green">{activePhoto.location}</p>
            <p className="text-sm leading-relaxed text-slate-700">{activePhoto.caption}</p>
          </div>
        )}
      </Modal>

      {/* Video Modal */}
      <Modal
        isOpen={Boolean(activeVideo)}
        onClose={() => setActiveVideo(null)}
        title={activeVideo?.title || 'Video Story'}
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
              <div className="rounded-card border border-amber-200 bg-amber-50 p-4 text-xs text-amber-950">
                <strong>Staging Video Placeholder:</strong> Replace <code>{activeVideo.youtubeId}</code>{' '}
                in <code>src/data/testimonials.js</code> with your verified YouTube video ID.
              </div>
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
    </div>
  );
}
