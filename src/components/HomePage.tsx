import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, Download } from 'lucide-react';
import { CURRICULUM_PDF_URL, OFFICIAL_PROGRAMME } from '../data/curriculum';
import { PROGRAMME_DAYS, SHARED_PROGRAMME_PHOTOS, getSharedDayPhotos } from '../data/programmeMedia';
import { OFFICIAL_STATE_LIST } from '../data/stateArchivesOfficial';
import { STATE_MAP_SLOT_IDS } from '../data/stateMaps';
import { REAL_PHOTOS } from '../data/uploadedPhotos';
import { PhotoRecord, StateId } from '../types/archive';
import { ArchiveImage } from './ArchiveImage';
import { BrandMark } from './BrandMark';
import { DocumentaryPhotoGrid } from './DocumentaryPhotoGrid';
import { PartnersStrip } from './PartnersStrip';
import { StateMapAsset } from './StateMapAsset';

interface HomePageProps {
  photoOverrides: Record<string, string>;
  resolvePhotoSrc: (slotId: string, fallbackSrc: string) => string;
  onUploadPhoto: (slotId: string, file: File) => void;
  onClearPhoto: (slotId: string) => void;
  onSelectState: (stateId: StateId) => void;
  onOpenPhotoCollection: (photos: PhotoRecord[], active: PhotoRecord) => void;
}

const FEATURED_INDICES = [12, 7, 4, 13, 19, 23];

export const HomePage: React.FC<HomePageProps> = ({
  photoOverrides,
  resolvePhotoSrc,
  onUploadPhoto,
  onClearPhoto,
  onSelectState,
  onOpenPhotoCollection,
}) => {
  const [galleryMode, setGalleryMode] = useState<'featured' | 'all' | number>('featured');

  const featuredPhotos = FEATURED_INDICES.map((i) => SHARED_PROGRAMME_PHOTOS[i]).filter(Boolean);
  const selectedDayDef =
    typeof galleryMode === 'number'
      ? PROGRAMME_DAYS.find((d) => d.day === galleryMode) || null
      : null;
  const selectedDayPhotos =
    typeof galleryMode === 'number' ? getSharedDayPhotos(galleryMode) : [];

  return (
    <main className="bg-[#0C1A32]">
      {/* 1. Large Photographic Hero Banner */}
      <section className="relative bg-[#0C1A32] text-white overflow-hidden">
        <div className="absolute inset-0">
          <ArchiveImage
            src={REAL_PHOTOS.sokotoWomenGroupShowcase}
            alt="Programme participants and facilitators gathered outdoors"
            objectPosition="center 22%"
            className="w-full h-full object-cover opacity-55"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#142746] via-[#132645]/55 to-[#0C1A32]/40"
          />
        </div>

        <div className="relative max-w-[1200px] mx-auto px-4 sm:px-8 min-h-[60svh] sm:min-h-[70svh] flex flex-col justify-end py-10 sm:py-16">
          <div className="flex items-center gap-3 mb-5">
            <BrandMark variant="crest" className="w-10 h-9 shrink-0" />
            <span className="font-sans text-xs sm:text-sm font-bold tracking-[0.08em] uppercase text-white/95">
              {OFFICIAL_PROGRAMME.organisation}
            </span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-[64px] font-medium leading-[1.06] tracking-[-0.015em] max-w-3xl [text-wrap:balance]">
            {OFFICIAL_PROGRAMME.title}
          </h1>

          <p className="mt-4 text-base sm:text-lg text-white/85 leading-relaxed max-w-xl">
            A practical one-week vocational training programme for 500 beneficiaries across Sokoto,
            Kebbi and Zamfara States. Core training runs Monday 7 to Friday 11 December 2026, with
            weekend days reserved subject to confirmation.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#states"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('states')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#F26513] text-white text-sm font-medium hover:bg-[#FF7828] transition-colors whitespace-nowrap"
            >
              <span>Explore States</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href={CURRICULUM_PDF_URL}
              download="GEN_SKILLRISE_Regional_Vocational_Training_Curriculum.pdf"
              className="inline-flex items-center gap-2 px-5 py-3 border border-white/40 text-white text-sm font-medium hover:bg-white/10 transition-colors whitespace-nowrap"
            >
              <Download className="w-4 h-4" />
              <span>Curriculum PDF</span>
            </a>
          </div>
        </div>
      </section>

      {/* 2. Participating States Section — Deep Navy (#142746) with Subtle Event Photo Texture */}
      <section
        id="states"
        className="relative bg-[#142746] text-white overflow-hidden"
      >
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none select-none">
          <div className="w-full h-full grid grid-cols-1 md:grid-cols-3 gap-0">
            {[SHARED_PROGRAMME_PHOTOS[8], SHARED_PROGRAMME_PHOTOS[10], SHARED_PROGRAMME_PHOTOS[17]]
              .filter(Boolean)
              .map((photo) => (
                <div key={photo.id} className="w-full h-full overflow-hidden">
                  <ArchiveImage
                    src={photo.src}
                    alt=""
                    objectPosition={photo.objectPosition || 'center 30%'}
                    className="w-full h-full object-cover opacity-[0.14]"
                  />
                </div>
              ))}
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-[#142746]/95 via-[#142746]/82 to-[#0F203A]/95" />
        </div>

        <div className="relative max-w-[1200px] mx-auto px-4 sm:px-8 py-12 sm:py-16">
          <div className="mb-7 sm:mb-9">
            <span className="block w-10 h-0.5 bg-[#F26513] mb-3" aria-hidden="true" />
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-white">
              Participating States
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {OFFICIAL_STATE_LIST.map((state) => {
              const slotId = STATE_MAP_SLOT_IDS[state.id];
              return (
                <div
                  key={state.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => onSelectState(state.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectState(state.id);
                    }
                  }}
                  aria-label={`Open ${state.name} archive`}
                  className="group text-left bg-[#1B3359] border border-white/15 hover:border-[#F26513]/80 hover:bg-[#203B66] transition-colors overflow-hidden cursor-pointer flex flex-col p-3.5 sm:p-4 focus-visible:outline-2 focus-visible:outline-[#F26513]"
                >
                  <div className="bg-white border border-white/10 overflow-hidden">
                    <StateMapAsset
                      stateId={state.id}
                      stateName={state.name}
                      resolvedSrc={resolvePhotoSrc(slotId, '')}
                      hasOverride={false}
                      isAdmin={false}
                      aspectClass="aspect-square"
                      paddingClass="p-2 sm:p-3"
                    />
                  </div>
                  <div className="pt-4 px-1 pb-1 flex items-center justify-between gap-4">
                    <div>
                      <h3 className="font-serif text-xl font-medium text-white group-hover:text-white transition-colors">
                        {state.name}
                      </h3>
                      <p className="text-xs text-white/75 mt-1 tabular-nums">
                        {state.beneficiaries} beneficiaries · {state.share}
                      </p>
                    </div>
                    <ArrowUpRight className="w-5 h-5 text-[#F26513] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Small Programme Statistics Strip — Seamless Deep Navy Bridge */}
      <section className="relative bg-[#0F203A] border-y border-white/12 overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none select-none">
          <ArchiveImage
            src={SHARED_PROGRAMME_PHOTOS[1]?.src || REAL_PHOTOS.sokotoWomenGroupShowcase}
            alt=""
            objectPosition="center 28%"
            className="w-full h-full object-cover opacity-[0.12]"
          />
          <div className="absolute inset-0 bg-[#0F203A]/85" />
        </div>
        <div className="relative max-w-[1200px] mx-auto px-4 sm:px-8 py-9 sm:py-12 grid grid-cols-3 gap-3 sm:gap-8 text-center">
          <div>
            <p className="font-serif text-3xl sm:text-5xl font-medium text-white tabular-nums">
              500
            </p>
            <p className="text-xs sm:text-sm text-white/75 mt-1.5">Beneficiaries</p>
          </div>
          <div className="border-x border-white/15 px-2">
            <p className="font-serif text-3xl sm:text-5xl font-medium text-[#F26513] tabular-nums">
              3
            </p>
            <p className="text-xs sm:text-sm text-white/75 mt-1.5">States</p>
          </div>
          <div>
            <p className="font-serif text-3xl sm:text-5xl font-medium text-white tabular-nums">
              6
            </p>
            <p className="text-xs sm:text-sm text-white/75 mt-1.5">Vocational Areas</p>
          </div>
        </div>
      </section>

      {/* 4. Shared Programme Documentary Photography Gallery — Grouped by Day */}
      <section className="relative bg-gradient-to-b from-[#0F203A] via-[#142746] to-[#132645] text-white overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-8 py-12 sm:py-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5 sm:mb-6">
            <div>
              <span className="block w-10 h-0.5 bg-[#F26513] mb-3" aria-hidden="true" />
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-white">
                Shared Regional Programme Photographs
              </h2>
              <p className="text-xs sm:text-sm text-white/70 mt-1">
                Collective documentation across Sokoto, Kebbi and Zamfara States ·{' '}
                <span className="font-mono tabular-nums">
                  {SHARED_PROGRAMME_PHOTOS.length} photographs
                </span>
              </p>
            </div>
            <button
              type="button"
              onClick={() => setGalleryMode(galleryMode === 'all' ? 'featured' : 'all')}
              className="text-xs sm:text-sm font-medium text-[#FF8F4C] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
            >
              {galleryMode === 'all'
                ? 'Show highlights'
                : `Browse all ${SHARED_PROGRAMME_PHOTOS.length} by day →`}
            </button>
          </div>

          {/* Clean single-line interactive day filter bar */}
          <div className="mb-6 sm:mb-8 -mx-4 px-4 sm:mx-0 sm:px-0 overflow-x-auto no-scrollbar border-b border-white/12 pb-3.5">
            <div
              role="tablist"
              aria-label="Filter photographs by programme day"
              className="inline-flex items-center gap-1.5 min-w-max"
            >
              <button
                type="button"
                role="tab"
                aria-selected={galleryMode === 'featured'}
                onClick={() => setGalleryMode('featured')}
                className={`px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  galleryMode === 'featured'
                    ? 'bg-[#F26513] text-white'
                    : 'bg-white/8 text-white/80 hover:bg-white/15 hover:text-white'
                }`}
              >
                Highlights
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={galleryMode === 'all'}
                onClick={() => setGalleryMode('all')}
                className={`px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  galleryMode === 'all'
                    ? 'bg-[#F26513] text-white'
                    : 'bg-white/8 text-white/80 hover:bg-white/15 hover:text-white'
                }`}
              >
                All Days
              </button>
              {PROGRAMME_DAYS.map((day) => {
                const count = getSharedDayPhotos(day.day).length;
                const active = galleryMode === day.day;
                return (
                  <button
                    key={day.day}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setGalleryMode(day.day)}
                    className={`px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap tabular-nums ${
                      active
                        ? 'bg-[#F26513] text-white'
                        : 'bg-white/8 text-white/80 hover:bg-white/15 hover:text-white'
                    }`}
                  >
                    Day {day.day}
                    {count > 0 ? ` (${count})` : ''}
                  </button>
                );
              })}
            </div>
          </div>

          {galleryMode === 'featured' && (
            <DocumentaryPhotoGrid
              photos={featuredPhotos}
              allPhotosForLightbox={SHARED_PROGRAMME_PHOTOS}
              onInspect={onOpenPhotoCollection}
              variant="dark"
              showFigureLabel={false}
              showCaption={true}
            />
          )}

          {galleryMode === 'all' && (
            <div className="space-y-12">
              {PROGRAMME_DAYS.map((day) => {
                const dayPhotos = getSharedDayPhotos(day.day);
                return (
                  <div
                    key={day.day}
                    className="pt-8 first:pt-0 border-t first:border-t-0 border-white/12"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-5">
                      <h3 className="font-serif text-xl sm:text-2xl font-medium text-white">
                        {day.label}
                      </h3>
                      <span className="text-xs font-mono text-white/60 tabular-nums">
                        {dayPhotos.length}{' '}
                        {dayPhotos.length === 1 ? 'photograph' : 'photographs'}
                      </span>
                    </div>
                    {dayPhotos.length > 0 ? (
                      <DocumentaryPhotoGrid
                        photos={dayPhotos}
                        allPhotosForLightbox={SHARED_PROGRAMME_PHOTOS}
                        onInspect={onOpenPhotoCollection}
                        variant="dark"
                        showFigureLabel={true}
                        showCaption={true}
                        featuredLead={true}
                      />
                    ) : (
                      <p className="text-sm font-serif italic text-white/65">
                        Photographs for this day have not yet been added.
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {selectedDayDef && (
            <div>
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-5">
                <h3 className="font-serif text-xl sm:text-2xl font-medium text-white">
                  {selectedDayDef.label}
                </h3>
                <span className="text-xs font-mono text-white/60 tabular-nums">
                  {selectedDayPhotos.length}{' '}
                  {selectedDayPhotos.length === 1 ? 'photograph' : 'photographs'}
                </span>
              </div>
              {selectedDayPhotos.length > 0 ? (
                <DocumentaryPhotoGrid
                  photos={selectedDayPhotos}
                  allPhotosForLightbox={SHARED_PROGRAMME_PHOTOS}
                  onInspect={onOpenPhotoCollection}
                  variant="dark"
                  showFigureLabel={true}
                  showCaption={true}
                  featuredLead={true}
                />
              ) : (
                <p className="text-sm font-serif italic text-white/65">
                  Photographs for this day have not yet been added.
                </p>
              )}
            </div>
          )}
        </div>
      </section>

      {/* 5. Partners and Sponsors */}
      <PartnersStrip variant="showcase" />
    </main>
  );
};
