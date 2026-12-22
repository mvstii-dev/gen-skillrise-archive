import React, { useEffect, useState } from 'react';
import { DayPage } from './components/DayPage';
import { Footer } from './components/Footer';
import { Header, TopView } from './components/Header';
import { HomePage } from './components/HomePage';
import { PhotoLightbox, VideoSlotModal, VideoSlotPayload } from './components/Modals';
import { StateArchivePage } from './components/StateArchivePage';
import { PROGRAMME_DAYS } from './data/programmeMedia';
import { OFFICIAL_STATE_ARCHIVES } from './data/stateArchivesOfficial';
import { useUploadedPhotos } from './hooks/useUploadedPhotos';
import { PhotoRecord, StateId } from './types/archive';

type RouteState =
  | { view: 'home' }
  | { view: StateId; day: null }
  | { view: StateId; day: number };

function parseHashRoute(): RouteState {
  const raw = window.location.hash.replace(/^#\/?/, '');
  const [segment, sub] = raw.split('/').filter(Boolean);
  if (segment === 'sokoto' || segment === 'kebbi' || segment === 'zamfara') {
    const match = sub ? /^day-([1-7])$/.exec(sub) : null;
    if (match) {
      return { view: segment, day: Number(match[1]) };
    }
    return { view: segment, day: null };
  }
  return { view: 'home' };
}

export default function App() {
  const [route, setRoute] = useState<RouteState>(() => parseHashRoute());
  const [lightboxState, setLightboxState] = useState<{
    photos: PhotoRecord[];
    active: PhotoRecord;
  } | null>(null);
  const [activeVideoSlot, setActiveVideoSlot] = useState<VideoSlotPayload | null>(null);

  const { overrides, resolveSrc, setPhotoForSlot, clearPhotoForSlot } = useUploadedPhotos();

  useEffect(() => {
    const onHashChange = () => setRoute(parseHashRoute());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (next: RouteState) => {
    setRoute(next);
    const hashPath =
      next.view === 'home'
        ? '#/'
        : next.day !== null
        ? `#/${next.view}/day-${next.day}`
        : `#/${next.view}`;
    if (window.location.hash !== hashPath) {
      window.history.pushState(null, '', hashPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleTopNav = (view: TopView) => {
    if (view === 'home') {
      navigate({ view: 'home' });
    } else {
      navigate({ view, day: null });
    }
  };

  const handleOpenPhotoCollection = (photos: PhotoRecord[], active: PhotoRecord) => {
    setLightboxState({ photos, active });
  };

  const activeStateArchive = route.view === 'home' ? null : OFFICIAL_STATE_ARCHIVES[route.view];
  const activeDayDef =
    route.view !== 'home' && route.day !== null
      ? PROGRAMME_DAYS.find((d) => d.day === route.day) || null
      : null;

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F7F9] text-[#1E242E] overflow-x-clip">
      <Header activeView={route.view} onNavigate={handleTopNav} />

      <div className="flex-1">
        {route.view === 'home' && (
          <HomePage
            photoOverrides={overrides}
            resolvePhotoSrc={resolveSrc}
            onUploadPhoto={setPhotoForSlot}
            onClearPhoto={clearPhotoForSlot}
            onSelectState={(stateId: StateId) => navigate({ view: stateId, day: null })}
            onOpenPhotoCollection={handleOpenPhotoCollection}
          />
        )}

        {activeStateArchive && !activeDayDef && (
          <StateArchivePage
            archive={activeStateArchive}
            photoOverrides={overrides}
            resolvePhotoSrc={resolveSrc}
            onUploadPhoto={setPhotoForSlot}
            onClearPhoto={clearPhotoForSlot}
            onBackHome={() => navigate({ view: 'home' })}
            onSwitchState={(stateId) => navigate({ view: stateId, day: null })}
            onOpenDay={(day) => navigate({ view: activeStateArchive.id, day })}
            onOpenPhotoCollection={handleOpenPhotoCollection}
          />
        )}

        {activeStateArchive && activeDayDef && (
          <DayPage
            stateArchive={activeStateArchive}
            dayDef={activeDayDef}
            resolvePhotoSrc={resolveSrc}
            onBackToState={() => navigate({ view: activeStateArchive.id, day: null })}
            onSwitchDay={(day) => navigate({ view: activeStateArchive.id, day })}
            onOpenPhotoCollection={handleOpenPhotoCollection}
            onOpenVideoSlot={(slot) => setActiveVideoSlot(slot)}
          />
        )}
      </div>

      <Footer onNavigate={handleTopNav} />

      {lightboxState && (
        <PhotoLightbox
          photos={lightboxState.photos}
          activePhoto={lightboxState.active}
          resolveSrc={resolveSrc}
          onClose={() => setLightboxState(null)}
          onChange={(photo) => setLightboxState({ ...lightboxState, active: photo })}
        />
      )}

      {activeVideoSlot && (
        <VideoSlotModal slot={activeVideoSlot} onClose={() => setActiveVideoSlot(null)} />
      )}
    </div>
  );
}
