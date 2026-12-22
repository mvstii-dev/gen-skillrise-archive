import React, { useState } from 'react';
import { ArrowLeft, ArrowUpRight, Download } from 'lucide-react';
import { CURRICULUM_PDF_URL } from '../data/curriculum';
import {
  PROGRAMME_DAYS,
  SHARED_PROGRAMME_PHOTOS,
  STATE_BANNER_PHOTOS,
  getArchiveVideosForDay,
  getSharedDayPhotos,
} from '../data/programmeMedia';
import { OFFICIAL_STATE_LIST, OfficialStateArchive } from '../data/stateArchivesOfficial';
import { STATE_MAP_SLOT_IDS } from '../data/stateMaps';
import { PhotoRecord, StateId } from '../types/archive';
import { ArchiveImage } from './ArchiveImage';
import { DocumentaryPhotoGrid } from './DocumentaryPhotoGrid';
import { PartnersStrip } from './PartnersStrip';
import { StateMapAsset } from './StateMapAsset';

interface StateArchivePageProps {
  archive: OfficialStateArchive;
  photoOverrides: Record<string, string>;
  resolvePhotoSrc: (slotId: string, fallbackSrc: string) => string;
  onUploadPhoto: (slotId: string, file: File) => void;
  onClearPhoto: (slotId: string) => void;
  onBackHome: () => void;
  onSwitchState: (stateId: StateId) => void;
  onOpenDay: (day: number) => void;
  onOpenPhotoCollection: (photos: PhotoRecord[], active: PhotoRecord) => void;
}

export const StateArchivePage: React.FC<StateArchivePageProps> = ({
  archive,
  resolvePhotoSrc,
  onBackHome,
  onSwitchState,
  onOpenDay,
  onOpenPhotoCollection,
}) => {
  const [showAllPhotos, setShowAllPhotos] = useState(false);
  const banner = STATE_BANNER_PHOTOS[archive.id];
  const mapSlotId = STATE_MAP_SLOT_IDS[archive.id];
  const displayedSharedPhotos = showAllPhotos
    ? SHARED_PROGRAMME_PHOTOS
    : SHARED_PROGRAMME_PHOTOS.slice(0, 6);

  return (
    <main className="bg-[#F6F7F9]">
      {/* 1. Shared Photographic State Banner + Original State Map Silhouette */}
      <section className="relative bg-[#0C1A32] text-white overflow-hidden">
        <div className="absolute inset-0">
          <ArchiveImage
            src={banner.src}
            alt={banner.alt}
            objectPosition={banner.objectPosition}
            className="w-full h-full object-cover opacity-35"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0C1A32]/95 via-[#132645]/85 to-[#0C1A32]/75"
          />
        </div>

        <div className="relative max-w-[1200px] mx-auto px-4 sm:px-8 py-8 sm:py-12">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6 sm:mb-8">
            <button
              onClick={onBackHome}
              className="inline-flex items-center gap-2 text-xs font-medium text-white/80 hover:text-white transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>All States</span>
            </button>

            <div className="flex items-center gap-1 bg-white/10 p-1">
              {OFFICIAL_STATE_LIST.map((st) => {
                const active = st.id === archive.id;
                return (
                  <button
                    key={st.id}
                    onClick={() => onSwitchState(st.id)}
                    className={`px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      active ? 'bg-[#F26513] text-white' : 'text-white/80 hover:text-white'
                    }`}
                  >
                    {st.name.replace(' State', '')}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-7">
              <p className="text-xs font-mono text-[#FF8F4C] tabular-nums">
                {archive.beneficiaries} beneficiaries · {archive.share} share
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl font-medium leading-[1.08] mt-2">
                {archive.name}
              </h1>
              <p className="text-sm sm:text-base text-white/85 leading-relaxed mt-3 max-w-lg">
                Seven-day programme archive: Monday 7 to Friday 11 December 2026 core training,
                with Saturday 12 and Sunday 13 December reserved subject to confirmation.
              </p>
            </div>

            <div className="md:col-span-5 flex justify-center md:justify-end">
              <div className="w-full max-w-[280px] sm:max-w-[320px] border border-white/20 bg-white overflow-hidden">
                <StateMapAsset
                  stateId={archive.id}
                  stateName={archive.name}
                  resolvedSrc={resolvePhotoSrc(mapSlotId, '')}
                  hasOverride={false}
                  isAdmin={false}
                  aspectClass="aspect-square"
                  paddingClass="p-2 sm:p-3"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Clean Horizontal Sponsor & Organiser Strip */}
      <PartnersStrip variant="strip" />

      {/* 3. ONLY Seven Simple, Clickable Daily Sections */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-8 py-10 sm:py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {PROGRAMME_DAYS.map((day) => {
            const hasVideo = getArchiveVideosForDay(archive.id, day.day).length > 0;
            const sharedCount = getSharedDayPhotos(day.day).length;
            return (
              <button
                key={day.day}
                onClick={() => onOpenDay(day.day)}
                className={`group text-left bg-white border transition-colors overflow-hidden flex flex-col cursor-pointer min-w-0 ${
                  day.isReserve
                    ? 'border-[#F26513]/35 hover:border-[#F26513]'
                    : 'border-[#D9DFE7] hover:border-[#132645]'
                }`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#132645]">
                  <ArchiveImage
                    src={day.coverPhoto.src}
                    alt={day.title}
                    objectPosition={day.coverPhoto.objectPosition || 'center 25%'}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>

                <div className="p-4 sm:p-5 flex items-start justify-between gap-3 flex-1">
                  <div className="min-w-0">
                    <p
                      className={`text-[11px] font-mono ${
                        day.isReserve ? 'text-[#D9540B]' : 'text-[#596578]'
                      }`}
                    >
                      {day.statusLabel}
                    </p>
                    <h2 className="font-serif text-lg sm:text-xl font-medium text-[#132645] leading-snug mt-1">
                      {day.label}
                    </h2>
                    <p className="text-xs text-[#596578] mt-1.5 leading-snug">{day.title}</p>
                    <p className="text-[11px] font-mono text-[#596578] mt-2.5 tabular-nums">
                      {hasVideo ? 'Video available' : 'Video not yet available'}
                      {sharedCount > 0 ? ` · ${sharedCount} shared photos` : ''}
                    </p>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#F26513] shrink-0 mt-1 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </button>
            );
          })}
        </div>

        {/* Quiet Curriculum PDF Link */}
        <div className="mt-8 pt-6 border-t border-[#D9DFE7] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-xs text-[#596578]">
            Official 18-page Regional Vocational Skills Development curriculum
          </p>
          <a
            href={CURRICULUM_PDF_URL}
            download="GEN_SKILLRISE_Regional_Vocational_Training_Curriculum.pdf"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#132645] text-white text-xs font-medium hover:bg-[#F26513] transition-colors whitespace-nowrap shrink-0"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download Curriculum PDF</span>
          </a>
        </div>
      </section>

      {/* 4. Shared Regional Programme Photographs (Same Unified Collection Across All 3 States) */}
      <section className="bg-white border-t border-[#D9DFE7]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-8 py-10 sm:py-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 border-b border-[#D9DFE7] mb-6">
            <div>
              <span className="block w-10 h-0.5 bg-[#F26513] mb-2.5" aria-hidden="true" />
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#132645]">
                Shared Regional Programme Photographs
              </h2>
              <p className="text-xs sm:text-sm text-[#596578] mt-1">
                Collective documentation across Sokoto, Kebbi and Zamfara States · Not assigned
                exclusively to {archive.name}.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowAllPhotos((v) => !v)}
              className="text-xs sm:text-sm font-medium text-[#F26513] hover:text-[#132645] transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
            >
              {showAllPhotos
                ? 'Show fewer'
                : `View all ${SHARED_PROGRAMME_PHOTOS.length} photographs →`}
            </button>
          </div>

          <DocumentaryPhotoGrid
            photos={displayedSharedPhotos}
            allPhotosForLightbox={SHARED_PROGRAMME_PHOTOS}
            resolveSrc={resolvePhotoSrc}
            onInspect={onOpenPhotoCollection}
            variant="light"
            showFigureLabel={true}
            showCaption={true}
          />
        </div>
      </section>
    </main>
  );
};
