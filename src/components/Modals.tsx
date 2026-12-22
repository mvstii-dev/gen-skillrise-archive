import React, { useEffect } from 'react';
import { ChevronLeft, ChevronRight, Film, X } from 'lucide-react';
import { PhotoRecord } from '../types/archive';
import { ArchiveImage } from './ArchiveImage';

/* ---------------- 1. PHOTO LIGHTBOX INSPECTOR ---------------- */

interface PhotoLightboxProps {
  photos: PhotoRecord[];
  activePhoto: PhotoRecord;
  resolveSrc?: (slotId: string, fallbackSrc: string) => string;
  onClose: () => void;
  onChange: (photo: PhotoRecord) => void;
}

export const PhotoLightbox: React.FC<PhotoLightboxProps> = ({
  photos,
  activePhoto,
  resolveSrc,
  onClose,
  onChange,
}) => {
  const currentIndex = photos.findIndex((p) => p.id === activePhoto.id);

  const handlePrev = () => {
    const prev = photos[(currentIndex - 1 + photos.length) % photos.length];
    onChange(prev);
  };
  const handleNext = () => {
    const next = photos[(currentIndex + 1) % photos.length];
    onChange(next);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const displaySrc = resolveSrc
    ? resolveSrc(activePhoto.id, activePhoto.src)
    : activePhoto.src;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#071936]/95 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={activePhoto.title}
    >
      <div className="bg-white w-full max-w-5xl max-h-[90dvh] grid grid-cols-1 lg:grid-cols-12 overflow-y-auto lg:overflow-hidden">
        <div className="lg:col-span-8 bg-[#071936] relative flex items-center justify-center min-h-[240px] lg:min-h-[540px]">
          <ArchiveImage
            src={displaySrc}
            alt={activePhoto.title}
            objectPosition={activePhoto.objectPosition}
            className="w-full h-full max-h-[56dvh] lg:max-h-[82dvh] object-contain"
          />
          {photos.length > 1 && (
            <>
              <button
                onClick={handlePrev}
                aria-label="Previous photograph"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 text-[#0B2246] flex items-center justify-center hover:bg-[#00843D] hover:text-white transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNext}
                aria-label="Next photograph"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 text-[#0B2246] flex items-center justify-center hover:bg-[#00843D] hover:text-white transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
        </div>

        <div className="lg:col-span-4 p-6 flex flex-col overflow-y-auto">
          <div className="flex items-center justify-between border-b border-[#E7ECF2] pb-3">
            <span className="font-mono text-xs text-[#00843D] font-medium">
              {activePhoto.figureNumber}
            </span>
            <button
              onClick={onClose}
              aria-label="Close photograph viewer"
              className="w-10 h-10 border border-[#D9DFE7] flex items-center justify-center text-[#0B2246] hover:bg-[#F3F5F8] cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <h3 className="font-serif text-2xl font-medium text-[#0B2246] mt-5">
            {activePhoto.title}
          </h3>
          {activePhoto.caption && activePhoto.caption.trim().length > 0 && (
            <p className="text-sm text-[#424D5F] leading-relaxed mt-3 font-serif italic">
              {activePhoto.caption}
            </p>
          )}

          <dl className="mt-6 pt-4 border-t border-[#E7ECF2] divide-y divide-[#E7ECF2] text-xs">
            {activePhoto.date && (
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#596578]">Date</dt>
                <dd className="font-mono text-[#0B2246] text-right">{activePhoto.date}</dd>
              </div>
            )}
            {activePhoto.location && (
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#596578]">Location</dt>
                <dd className="text-[#0B2246] text-right">{activePhoto.location}</dd>
              </div>
            )}
            {activePhoto.photographer && (
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#596578]">Credit</dt>
                <dd className="text-[#0B2246] text-right">{activePhoto.photographer}</dd>
              </div>
            )}
            {activePhoto.category && (
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#596578]">Category</dt>
                <dd className="font-mono text-[#596578]">{activePhoto.category}</dd>
              </div>
            )}
          </dl>

          <div className="mt-auto pt-6 flex items-center justify-between text-xs font-mono text-[#596578]">
            <span className="tabular-nums">
              Plate {currentIndex + 1} of {photos.length}
            </span>
            <span>Use ← / → keys</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ---------------- 2. VIDEO SLOT PREVIEW MODAL (UPLOAD-READY) ---------------- */

export interface VideoSlotPayload {
  id: string;
  code: string;
  title: string;
  durationLabel: string;
  thumbnail: string;
  thumbnailPosition?: string;
  synopsis: string;
  stateName: string;
  dateLabel: string;
  embedUrl?: string;
  viewUrl?: string;
  driveFileId?: string;
}

interface VideoSlotModalProps {
  slot: VideoSlotPayload;
  onClose: () => void;
}

export const VideoSlotModal: React.FC<VideoSlotModalProps> = ({ slot, onClose }) => {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 bg-[#071936]/95 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={slot.title}
    >
      <div className="bg-white w-full max-w-3xl max-h-[90dvh] overflow-y-auto border border-[#0B2246]">
        <div className="bg-[#0B2246] text-white px-4 sm:px-5 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider min-w-0">
            <Film className="w-4 h-4 text-[#F2C200] shrink-0" />
            <span className="truncate">
              {slot.code} · {slot.stateName}
            </span>
          </div>
          <button
            onClick={onClose}
            aria-label="Close video player"
            className="w-10 h-10 border border-white/25 flex items-center justify-center hover:bg-[#00843D] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="relative aspect-[16/9] bg-[#071936] overflow-hidden">
          {slot.embedUrl ? (
            <iframe
              src={slot.embedUrl}
              title={slot.title}
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full border-0"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-white">
              <p className="font-serif text-xl font-medium">Video not yet available</p>
              <p className="text-xs text-white/75 mt-1.5 max-w-sm">
                No verified video link has been published for this session yet.
              </p>
            </div>
          )}
        </div>

        <div className="p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="font-mono text-xs text-[#596578]">{slot.dateLabel}</p>
            {slot.viewUrl && (
              <a
                href={slot.viewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-medium text-[#00843D] hover:text-[#0B2246] transition-colors"
              >
                Open in Google Drive →
              </a>
            )}
          </div>
          <h3 className="font-serif text-2xl font-medium text-[#0B2246] mt-1">{slot.title}</h3>
          {slot.synopsis && slot.synopsis.trim().length > 0 && (
            <p className="text-sm text-[#424D5F] leading-relaxed mt-2">{slot.synopsis}</p>
          )}
        </div>
      </div>
    </div>
  );
};
