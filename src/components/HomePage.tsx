import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, Download } from 'lucide-react';
import { CURRICULUM_PDF_URL } from '../data/curriculum';
import { PROGRAMME_DAYS, SHARED_PROGRAMME_PHOTOS, getSharedDayPhotos } from '../data/programmeMedia';
import { SPONSOR_IDENTITY } from '../data/sponsorAssets';
import { OFFICIAL_STATE_LIST } from '../data/stateArchivesOfficial';
import { STATE_MAP_SLOT_IDS } from '../data/stateMaps';
import { REAL_PHOTOS } from '../data/uploadedPhotos';
import { PhotoRecord, StateId } from '../types/archive';
import { ArchiveImage } from './ArchiveImage';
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
  resolvePhotoSrc,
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
    <main className="bg-[#0B2246]">
      {/* 1. Official Hero — Programme Banner as Primary Visual Representation */}
      <section className="relative bg-gradient-to-b from-[#071936] via-[#0B2246] to-[#0E2B52] text-white overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#00843D]/18 to-transparent pointer-events-none"
        />

        <div className="relative max-w-[1200px] mx-auto px-4 sm:px-8 pt-8 pb-10 sm:pt-12 sm:pb-14">
          {/* Official Unaltered Programme Banner */}
          <div className="bg-white border border-white/20 shadow-2xl overflow-hidden">
            <img
              src={SPONSOR_IDENTITY.officialBanner.src}
              alt={SPONSOR_IDENTITY.officialBanner.alt}
              referrerPolicy="no-referrer"
              className="w-full h-auto block select-none"
            />
          </div>

          {/* Institutional Title & Actions beneath the Banner */}
          <div className="mt-8 sm:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
            <div className="lg:col-span-8">
              <p className="text-xs font-mono tracking-[0.12em] uppercase text-[#F2C200] mb-2">
                Official Digital Documentation Archive
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-[46px] font-medium leading-[1.1] tracking-[-0.01em] text-white [text-wrap:balance]">
                {SPONSOR_IDENTITY.programmeTitle}
              </h1>
              <p className="mt-3 text-sm sm:text-base text-white/85 leading-relaxed max-w-2xl">
                Official archive documenting vocational training for 500 beneficiaries across
                Sokoto, Kebbi and Zamfara States. Core training runs Monday 7 to Friday 11
                December 2026, with weekend days reserved subject to confirmation.
              </p>
              <p className="mt-2.5 text-xs sm:text-sm font-medium text-[#F2C200]/95">
                {SPONSOR_IDENTITY.sponsorshipStatement}
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-wrap lg:justify-end items-center gap-3">
              <a
                href="#states"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('states')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#00843D] text-white text-sm font-medium hover:bg-[#0FA050] transition-colors whitespace-nowrap"
              >
                <span>Explore States</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={CURRICULUM_PDF_URL}
                download="Regional_Vocational_Training_Curriculum.pdf"
                className="inline-flex items-center gap-2 px-5 py-3 border border-white/40 text-white text-sm font-medium hover:bg-white/10 transition-colors whitespace-nowrap"
              >
                <Download className="w-4 h-4" />
                <span>Curriculum PDF</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Dignified Sponsor Introduction Section (Supplied Original Portraits — Used Once Each) */}
      <section className="bg-white text-[#0B2246] border-b border-[#D9DFE7]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-8 py-12 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-2 mb-3" aria-hidden="true">
                <span className="w-8 h-0.5 bg-[#00843D]" />
                <span className="w-4 h-0.5 bg-[#F2C200]" />
              </div>
              <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#00843D]">
                Programme Sponsorship
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#0B2246] leading-snug mt-2 [text-wrap:balance]">
                {SPONSOR_IDENTITY.sponsorshipStatement}
              </h2>
              <p className="text-sm sm:text-[15px] text-[#424D5F] leading-relaxed mt-4 max-w-prose">
                Delivered under the{' '}
                <strong className="font-semibold text-[#0B2246]">
                  {SPONSOR_IDENTITY.chapterFull}
                </strong>
                , this digital archive preserves the curriculum, shared regional documentary
                photography, and state-by-state video records of the{' '}
                {SPONSOR_IDENTITY.programmeTitle} across Sokoto, Kebbi and Zamfara States.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
              <figure className="flex flex-col">
                <div className="aspect-[3/4] w-full overflow-hidden bg-[#0E2B52] border border-[#D9DFE7]">
                  <img
                    src={SPONSOR_IDENTITY.portraits.formal.src}
                    alt={SPONSOR_IDENTITY.portraits.formal.alt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <figcaption className="mt-2.5 text-xs font-serif italic text-[#596578]">
                  {SPONSOR_IDENTITY.portraits.formal.caption}
                </figcaption>
              </figure>

              <figure className="flex flex-col">
                <div className="aspect-[3/4] w-full overflow-hidden bg-[#F3F5F8] border border-[#D9DFE7]">
                  <img
                    src={SPONSOR_IDENTITY.portraits.desk.src}
                    alt={SPONSOR_IDENTITY.portraits.desk.alt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-[center_10%]"
                  />
                </div>
                <figcaption className="mt-2.5 text-xs font-serif italic text-[#596578]">
                  {SPONSOR_IDENTITY.portraits.desk.caption}
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Participating States Section — Deep Navy with Subtle Shared Event Photo Overlay */}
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
          <div className="absolute inset-0 bg-gradient-to-b from-[#0B2246]/95 via-[#142746]/82 to-[#0F203A]/95" />
        </div>

        <div className="relative max-w-[1200px] mx-auto px-4 sm:px-8 py-12 sm:py-16">
          <div className="mb-7 sm:mb-9">
            <div className="flex items-center gap-2 mb-3" aria-hidden="true">
              <span className="w-8 h-0.5 bg-[#00843D]" />
              <span className="w-4 h-0.5 bg-[#F2C200]" />
            </div>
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
                  className="group text-left bg-[#1B3359] border border-white/15 hover:border-[#F2C200]/80 hover:bg-[#203B66] transition-colors overflow-hidden cursor-pointer flex flex-col p-3.5 sm:p-4 focus-visible:outline-2 focus-visible:outline-[#F2C200]"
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
                    <ArrowUpRight className="w-5 h-5 text-[#F2C200] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Programme Statistics Strip */}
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
            <p className="font-serif text-3xl sm:text-5xl font-medium text-[#F2C200] tabular-nums">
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

      {/* 5. Shared Regional Programme Photographs Gallery */}
      <section className="relative bg-gradient-to-b from-[#0F203A] via-[#142746] to-[#0B2246] text-white overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-8 py-12 sm:py-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5 sm:mb-6">
            <div>
              <div className="flex items-center gap-2 mb-3" aria-hidden="true">
                <span className="w-8 h-0.5 bg-[#00843D]" />
                <span className="w-4 h-0.5 bg-[#F2C200]" />
              </div>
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
              className="text-xs sm:text-sm font-medium text-[#F2C200] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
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
                    ? 'bg-[#00843D] text-white'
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
                    ? 'bg-[#00843D] text-white'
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
                        ? 'bg-[#00843D] text-white'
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

      {/* 6. Sponsorship and Supporting Partners */}
      <PartnersStrip variant="showcase" />
    </main>
  );
};
