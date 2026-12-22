import React from 'react';
import { PhotoRecord } from '../types/archive';
import { ArchiveImage } from './ArchiveImage';

interface DocumentaryPhotoGridProps {
  photos: PhotoRecord[];
  allPhotosForLightbox?: PhotoRecord[];
  resolveSrc?: (slotId: string, fallbackSrc: string) => string;
  onInspect: (collection: PhotoRecord[], active: PhotoRecord) => void;
  variant?: 'light' | 'dark';
  showFigureLabel?: boolean;
  showCaption?: boolean;
  featuredLead?: boolean;
}

/**
 * Institutional documentary photograph gallery.
 * Displays only authentic uploaded photographs with restrained archival framing,
 * responsive desktop/mobile columns, and subtle captions only when real text exists.
 */
export const DocumentaryPhotoGrid: React.FC<DocumentaryPhotoGridProps> = ({
  photos,
  allPhotosForLightbox,
  resolveSrc,
  onInspect,
  variant = 'light',
  showFigureLabel = false,
  showCaption = true,
  featuredLead = false,
}) => {
  if (photos.length === 0) return null;

  const isDark = variant === 'dark';
  const count = photos.length;
  const lightboxCollection = allPhotosForLightbox || photos;

  const gridClass =
    count === 1
      ? 'grid grid-cols-1 max-w-3xl gap-5'
      : count === 2
      ? 'grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6'
      : count === 4
      ? 'grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6'
      : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6';

  const shouldSpanLead = featuredLead && count === 5;

  return (
    <div className={gridClass}>
      {photos.map((photo, index) => {
        const isLead = shouldSpanLead && index === 0;
        const src = resolveSrc ? resolveSrc(photo.id, photo.src) : photo.src;
        const hasTitle = Boolean(photo.title && photo.title.trim().length > 0);
        const hasCaption = Boolean(photo.caption && photo.caption.trim().length > 0);
        const hasMeta = showFigureLabel && Boolean(photo.figureNumber && photo.figureNumber.trim());

        return (
          <figure
            key={photo.id}
            className={`group flex flex-col min-w-0 ${isLead ? 'sm:col-span-2 lg:col-span-2' : ''}`}
          >
            <button
              type="button"
              onClick={() => onInspect(lightboxCollection, photo)}
              className={`block w-full overflow-hidden text-left cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-[#00843D] focus-visible:outline-offset-2 ${
                isLead ? 'aspect-[16/10] sm:aspect-[16/9]' : 'aspect-[4/3]'
              } ${
                isDark
                  ? 'bg-[#071936] border border-white/12 group-hover:border-[#00843D]/80'
                  : 'bg-[#0B2246] border border-[#D9DFE7] group-hover:border-[#0B2246]'
              }`}
              aria-label={hasTitle ? `View photograph: ${photo.title}` : 'View photograph'}
            >
              <ArchiveImage
                src={src}
                alt={hasTitle ? photo.title : 'Programme documentary photograph'}
                objectPosition={photo.objectPosition || 'center 25%'}
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                fallbackLabel={photo.title}
              />
            </button>

            {showCaption && (hasMeta || hasTitle || hasCaption) && (
              <figcaption className="mt-2.5 flex flex-col gap-0.5 min-w-0">
                {hasMeta && (
                  <span
                    className={`text-[11px] font-mono tabular-nums tracking-[0.04em] ${
                      isDark ? 'text-white/55' : 'text-[#596578]'
                    }`}
                  >
                    {photo.figureNumber}
                  </span>
                )}
                {hasTitle && (
                  <p
                    className={`font-serif font-medium leading-snug ${
                      isLead ? 'text-base sm:text-lg' : 'text-[15px]'
                    } ${isDark ? 'text-white/95' : 'text-[#0B2246]'}`}
                  >
                    {photo.title}
                  </p>
                )}
                {hasCaption && (
                  <p
                    className={`font-serif italic text-xs leading-relaxed mt-0.5 ${
                      isDark ? 'text-white/70' : 'text-[#596578]'
                    }`}
                  >
                    {photo.caption}
                  </p>
                )}
              </figcaption>
            )}
          </figure>
        );
      })}
    </div>
  );
};
