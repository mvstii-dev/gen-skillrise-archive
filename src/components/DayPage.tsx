import React, { useEffect, useState } from 'react';
import { ArrowLeft, Download, ExternalLink, Maximize2, Play } from 'lucide-react';
import { CURRICULUM_PDF_URL } from '../data/curriculum';
import {
  PROGRAMME_DAYS,
  ProgrammeDayDefinition,
  SHARED_PROGRAMME_PHOTOS,
  getArchiveVideosForDay,
  getSharedDayPhotos,
} from '../data/programmeMedia';
import { OfficialStateArchive } from '../data/stateArchivesOfficial';
import { PhotoRecord } from '../types/archive';
import { ArchiveImage } from './ArchiveImage';
import { DocumentaryPhotoGrid } from './DocumentaryPhotoGrid';
import { VideoSlotPayload } from './Modals';
import { PartnersStrip } from './PartnersStrip';

interface DayPageProps {
  stateArchive: OfficialStateArchive;
  dayDef: ProgrammeDayDefinition;
  resolvePhotoSrc: (slotId: string, fallbackSrc: string) => string;
  onBackToState: () => void;
  onSwitchDay: (day: number) => void;
  onOpenPhotoCollection: (photos: PhotoRecord[], active: PhotoRecord) => void;
  onOpenVideoSlot: (slot: VideoSlotPayload) => void;
}

export const DayPage: React.FC<DayPageProps> = ({
  stateArchive,
  dayDef,
  resolvePhotoSrc,
  onBackToState,
  onSwitchDay,
  onOpenPhotoCollection,
  onOpenVideoSlot,
}) => {
  const [playingVideoId, setPlayingVideoId] = useState<string | null>(null);
  const [showAllRegional, setShowAllRegional] = useState(false);

  useEffect(() => {
    setPlayingVideoId(null);
    setShowAllRegional(false);
  }, [stateArchive.id, dayDef.day]);

  const sharedDayPhotos = getSharedDayPhotos(dayDef.day);
  const displayedPhotos = showAllRegional ? SHARED_PROGRAMME_PHOTOS : sharedDayPhotos;
  const dayVideo = getArchiveVideosForDay(stateArchive.id, dayDef.day)[0] || null;

  return (
    <main className="bg-[#F6F7F9]">
      {/* 1. Clean Photographic Day Header */}
      <section className="relative bg-[#0C1A32] text-white overflow-hidden">
        <div className="absolute inset-0">
          <ArchiveImage
            src={dayDef.coverPhoto.src}
            alt={dayDef.title}
            objectPosition={dayDef.coverPhoto.objectPosition || 'center 25%'}
            className="w-full h-full object-cover opacity-35"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0C1A32]/95 via-[#132645]/80 to-[#0C1A32]/65"
          />
        </div>

        <div className="relative max-w-[1200px] mx-auto px-4 sm:px-8 pt-8 pb-7 sm:pt-12 sm:pb-9">
          <button
            onClick={onBackToState}
            className="inline-flex items-center gap-2 text-xs font-medium text-white/80 hover:text-white transition-colors cursor-pointer mb-6"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to {stateArchive.name}</span>
          </button>

          <p className="text-xs font-mono text-[#FF8F4C]">
            {stateArchive.name} · {dayDef.statusLabel}
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-medium mt-1.5 leading-[1.1] [text-wrap:balance]">
            {dayDef.label}
          </h1>
          <p className="text-sm sm:text-base text-white/85 leading-relaxed mt-3 max-w-2xl">
            {dayDef.shortDescription}
          </p>

          {/* Compact single-line day switcher */}
          <div className="mt-6 -mx-4 px-4 sm:mx-0 sm:px-0 overflow-x-auto no-scrollbar">
            <div className="inline-flex items-center gap-1.5 min-w-max">
              {PROGRAMME_DAYS.map((d) => {
                const active = d.day === dayDef.day;
                return (
                  <button
                    key={d.day}
                    onClick={() => onSwitchDay(d.day)}
                    className={`px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#F26513] text-white'
                        : 'bg-white/10 text-white/85 hover:bg-white/20'
                    }`}
                  >
                    Day {d.day}
                    {d.isReserve ? ' (TBC)' : ''}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Shared Regional Programme Photographs (Unified Collection) */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-8 py-9 sm:py-12 border-b border-[#D9DFE7]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 border-b border-[#D9DFE7] mb-6">
          <div>
            <span className="block w-10 h-0.5 bg-[#F26513] mb-2.5" aria-hidden="true" />
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#132645]">
              Shared Regional Programme Photographs
            </h2>
            <p className="text-xs sm:text-sm text-[#596578] mt-1">
              Collective programme documentation across Sokoto, Kebbi and Zamfara States ·{' '}
              {showAllRegional ? 'Full collection' : dayDef.dateFull}
            </p>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <span className="text-xs font-mono text-[#596578] tabular-nums">
              {displayedPhotos.length}{' '}
              {displayedPhotos.length === 1 ? 'photograph' : 'photographs'}
            </span>
            <button
              type="button"
              onClick={() => setShowAllRegional((v) => !v)}
              className="text-xs font-medium text-[#F26513] hover:text-[#132645] transition-colors cursor-pointer whitespace-nowrap"
            >
              {showAllRegional
                ? `Show Day ${dayDef.day} only`
                : `View all ${SHARED_PROGRAMME_PHOTOS.length} →`}
            </button>
          </div>
        </div>

        {displayedPhotos.length > 0 ? (
          <DocumentaryPhotoGrid
            photos={displayedPhotos}
            allPhotosForLightbox={SHARED_PROGRAMME_PHOTOS}
            resolveSrc={resolvePhotoSrc}
            onInspect={onOpenPhotoCollection}
            variant="light"
            showFigureLabel={true}
            showCaption={true}
            featuredLead={!showAllRegional}
          />
        ) : (
          <p className="text-sm font-serif italic text-[#596578]">
            Photographs for this day have not yet been added.
          </p>
        )}
      </section>

      {/* 3. Video Section — Strictly One Video Per Populated Day */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-8 py-9 sm:py-12 border-b border-[#D9DFE7]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 border-b border-[#D9DFE7] mb-6">
          <div>
            <span className="block w-10 h-0.5 bg-[#F26513] mb-2.5" aria-hidden="true" />
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#132645]">
              Video
            </h2>
          </div>
          <p className="text-xs font-mono text-[#596578] tabular-nums">
            {stateArchive.name} · {dayDef.dateFull}
          </p>
        </div>

        {dayVideo ? (
          <article className="max-w-4xl bg-white border border-[#D9DFE7] hover:border-[#132645] transition-colors overflow-hidden flex flex-col">
            <div className="bg-[#132645] text-white px-4 py-3 sm:px-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
              <p className="font-serif text-base sm:text-lg font-medium leading-snug">
                {dayVideo.title}
              </p>
              <p className="text-xs font-mono text-[#FF8F4C] tabular-nums">
                {dayVideo.dateLabel}
              </p>
            </div>

            <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0C1A32]">
              {playingVideoId === dayVideo.id ? (
                <iframe
                  src={dayVideo.embedUrl}
                  title={dayVideo.title}
                  allow="autoplay; fullscreen; picture-in-picture"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full border-0"
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setPlayingVideoId(dayVideo.id)}
                  className="group relative block w-full h-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-[#F26513]"
                  aria-label={`Play video: ${dayVideo.title}`}
                >
                  <ArchiveImage
                    src={dayVideo.thumbnail}
                    alt={dayVideo.title}
                    objectPosition={dayVideo.thumbnailPosition}
                    className="w-full h-full object-cover opacity-90 transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0C1A32]/85 via-[#0C1A32]/25 to-transparent"
                  />
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#F26513] text-white flex items-center justify-center shadow-lg transition-transform duration-200 group-hover:scale-110">
                      <Play className="w-6 h-6 sm:w-7 sm:h-7 ml-0.5" fill="currentColor" />
                    </span>
                  </span>
                  <span className="absolute bottom-3 left-4 right-4 text-xs font-mono text-white/95 truncate">
                    Tap to play · {dayVideo.title}
                  </span>
                </button>
              )}
            </div>

            <div className="px-4 py-3 sm:px-5 sm:py-3.5 flex flex-wrap items-center justify-between gap-3 bg-white border-t border-[#E7ECF2]">
              <button
                type="button"
                onClick={() =>
                  onOpenVideoSlot({
                    ...dayVideo,
                    durationLabel: 'Video recording · Google Drive',
                    stateName: stateArchive.name,
                    dateLabel: dayVideo.dateLabel,
                  })
                }
                className="inline-flex items-center gap-1.5 min-h-[36px] text-xs font-medium text-[#132645] hover:text-[#F26513] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Expand player</span>
              </button>

              <a
                href={dayVideo.viewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[36px] text-xs font-medium text-[#F26513] hover:text-[#132645] transition-colors whitespace-nowrap"
              >
                <span>Open in Google Drive</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </article>
        ) : (
          <div className="max-w-4xl py-3">
            <p className="font-serif text-base font-medium text-[#132645]">
              Video not yet available
            </p>
            <p className="text-xs text-[#596578] mt-1">
              No video link has been confirmed for {stateArchive.name} on {dayDef.dateFull}.
            </p>
          </div>
        )}
      </section>

      {/* 4. Official Curriculum Document & Partner Strip */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-8 py-7 sm:py-9">
        <div className="bg-white border border-[#D9DFE7] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-serif text-lg font-medium text-[#132645]">
              Programme Curriculum (18 Pages)
            </h2>
            <p className="text-xs text-[#596578] mt-0.5">
              Download schedules, allocations, safety rules and completion requirements.
            </p>
          </div>
          <a
            href={CURRICULUM_PDF_URL}
            download="GEN_SKILLRISE_Regional_Vocational_Training_Curriculum.pdf"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#132645] text-white text-xs font-medium hover:bg-[#F26513] transition-colors whitespace-nowrap shrink-0"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download PDF</span>
          </a>
        </div>
      </section>

      <PartnersStrip variant="compact" />
    </main>
  );
};
