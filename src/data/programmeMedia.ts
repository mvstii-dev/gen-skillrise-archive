import { PhotoRecord, StateId } from '../types/archive';
import { OFFICIAL_PROGRAMME } from './curriculum';
import { SOKOTO_REAL_PHOTOS } from './sokotoPhotos';
import { REAL_PHOTOS } from './uploadedPhotos';

export interface ProgrammeDayDefinition {
  day: number;
  slug: string;
  label: string;
  dayName: string;
  dateFull: string;
  dateShort: string;
  isReserve: boolean;
  statusLabel: string;
  title: string;
  shortDescription: string;
  coverPhoto: PhotoRecord;
}

const DAY_DATE_MAP: Record<number, string> = {
  1: 'Monday, 7 December 2026',
  2: 'Tuesday, 8 December 2026',
  3: 'Wednesday, 9 December 2026',
  4: 'Thursday, 10 December 2026',
  5: 'Friday, 11 December 2026',
  6: 'Saturday, 12 December 2026',
  7: 'Sunday, 13 December 2026',
};

const CONCISE_SHARED_COPY: Record<string, { title: string; caption: string }> = {
  'skt-r-01': {
    title: 'Opening Briefing',
    caption: 'Facilitator addressing trainees during programme orientation.',
  },
  'skt-r-02': {
    title: 'Orientation Session',
    caption: 'Instructor outlining session guidelines for participants.',
  },
  'skt-r-03': {
    title: 'Participant Assembly',
    caption: 'Trainees observing opening programme demonstrations.',
  },
  'skt-r-04': {
    title: 'Schedule Review',
    caption: 'Coordinators checking attendance and daily session timing.',
  },
  'skt-r-05': {
    title: 'Footwear Sole Demonstration',
    caption: 'Instructor demonstrating sole shaping to trainees.',
  },
  'skt-r-06': {
    title: 'Leather Pattern Cutting',
    caption: 'Trainees measuring and cutting hide sheets for bag making.',
  },
  'skt-r-07': {
    title: 'Leather Sample Review',
    caption: 'Coordinators inspecting leather component samples.',
  },
  'skt-r-08': {
    title: 'Quilted Handbag Review',
    caption: 'Coordinator inspecting completed quilted handbags.',
  },
  'skt-r-09': {
    title: 'Backpack Quality Check',
    caption: 'Reviewing stitching and zippers on a finished backpack.',
  },
  'skt-r-10': {
    title: 'Pattern Panel Review',
    caption: 'Comparing patterned leather cutouts before assembly.',
  },
  'skt-r-11': {
    title: 'Mini-Bag Prototype Review',
    caption: 'Participants examining finished orange mini-bags.',
  },
  'skt-r-12': {
    title: 'Leather Pouf Stitching',
    caption: 'Craftsman demonstrating panel alignment on a stitched pouf.',
  },
  'skt-r-13': {
    title: 'Handcrafted Leather Poufs',
    caption: 'Participants presenting completed stitched leather poufs.',
  },
  'skt-r-14': {
    title: 'Framed Hand Embroidery',
    caption: 'Trainee practicing metallic threadwork on a padded frame.',
  },
  'skt-r-15': {
    title: 'Embroidery Thread Practice',
    caption: 'Participant preparing thread during hand-stitching practice.',
  },
  'skt-r-16': {
    title: 'Textile Assembly Guidance',
    caption: 'Instructor guiding trainees through fabric preparation.',
  },
  'skt-r-17': {
    title: 'Beadwork Finishing Table',
    caption: 'Trainees attaching bead trims to embroidered pieces.',
  },
  'skt-r-18': {
    title: 'Sorting Stitched Garments',
    caption: 'Participants sorting finished fabrics before inspection.',
  },
  'skt-r-19': {
    title: 'Embellished Textile Review',
    caption: 'Coordinators inspecting studded fabric finishes.',
  },
  'skt-r-20': {
    title: 'Casting Compound Mixing',
    caption: 'Instructor weighing casting powder on a digital scale.',
  },
  'skt-r-21': {
    title: 'Mold Preparation Demo',
    caption: 'Instructors demonstrating silicone mold preparation.',
  },
  'skt-r-22': {
    title: 'Guided Casting Practice',
    caption: 'Trainee whisking casting mix during lab demonstration.',
  },
  'skt-r-23': {
    title: 'Sanding Decorative Trays',
    caption: 'Wet-sanding demolded white trays for a smooth finish.',
  },
  'skt-r-24': {
    title: 'Cast Homeware Display',
    caption: 'Completed vessels, jars and trays displayed on the bench.',
  },
  'skt-r-25': {
    title: 'Cohort Group Showcase',
    caption: 'Participants displaying completed bags outside the venue.',
  },
  'skt-r-26': {
    title: 'Facilitators Portrait',
    caption: 'Closing portrait of programme coordinators and instructors.',
  },
};

/**
 * All 26 uploaded event photographs presented neutrally as shared regional
 * programme-wide documentation (not assigned exclusively to any single state).
 */
export const SHARED_PROGRAMME_PHOTOS: PhotoRecord[] = SOKOTO_REAL_PHOTOS.map((photo, idx) => {
  const num = String(idx + 1).padStart(2, '0');
  const concise = CONCISE_SHARED_COPY[photo.id];

  return {
    ...photo,
    id: `shared-photo-${num}`,
    figureNumber: `Photo ${num}`,
    date: DAY_DATE_MAP[photo.day] || OFFICIAL_PROGRAMME.trainingPeriod,
    title: concise?.title || photo.title,
    caption: concise?.caption || '',
    location: 'Shared Regional Programme Archive',
  };
});

/**
 * Shared photographic hero/banner backgrounds for each state page.
 * All three use authentic uploaded programme photographs.
 */
export const STATE_BANNER_PHOTOS: Record<StateId, { src: string; objectPosition: string; alt: string }> = {
  sokoto: {
    src: REAL_PHOTOS.leatherPoufGroupShowcase,
    objectPosition: 'center 25%',
    alt: 'Participants displaying completed handcrafted works during the programme',
  },
  kebbi: {
    src: REAL_PHOTOS.bagInspectionCoordinator,
    objectPosition: 'center 22%',
    alt: 'Facilitator inspecting handcrafted bags during the programme',
  },
  zamfara: {
    src: REAL_PHOTOS.coloredVesselsDisplay,
    objectPosition: 'center 42%',
    alt: 'Exhibition table displaying finished homeware craft outputs',
  },
};

const pickShared = (index: number): PhotoRecord =>
  SHARED_PROGRAMME_PHOTOS[index] || SHARED_PROGRAMME_PHOTOS[0];

/**
 * Authoritative 7-day calendar for each state archive page.
 * Days 1–5 are core training days; Days 6–7 are reserve days subject to confirmation.
 */
export const PROGRAMME_DAYS: ProgrammeDayDefinition[] = [
  {
    day: 1,
    slug: 'day-1',
    label: 'Day 1 – Monday, 7 December 2026',
    dayName: 'Monday',
    dateFull: 'Monday, 7 December 2026',
    dateShort: 'Mon, 7 Dec',
    isReserve: false,
    statusLabel: 'Core training',
    title: 'Orientation, Materials, Tools & Safety',
    shortDescription:
      'Programme orientation introducing raw materials, tools, equipment, workshop safety and personal protective equipment.',
    coverPhoto: pickShared(0),
  },
  {
    day: 2,
    slug: 'day-2',
    label: 'Day 2 – Tuesday, 8 December 2026',
    dayName: 'Tuesday',
    dateFull: 'Tuesday, 8 December 2026',
    dateShort: 'Tue, 8 Dec',
    isReserve: false,
    statusLabel: 'Core training',
    title: 'Patterns, Formulations & Preparation',
    shortDescription:
      'Hands-on preparation covering pattern work, measurements, formulations, sorting and material cutting.',
    coverPhoto: pickShared(4),
  },
  {
    day: 3,
    slug: 'day-3',
    label: 'Day 3 – Wednesday, 9 December 2026',
    dayName: 'Wednesday',
    dateFull: 'Wednesday, 9 December 2026',
    dateShort: 'Wed, 9 Dec',
    isReserve: false,
    statusLabel: 'Core training',
    title: 'Guided Practical Production',
    shortDescription:
      'Core hands-on production, assembly, stitching and supervised practical demonstrations across workstations.',
    coverPhoto: pickShared(7),
  },
  {
    day: 4,
    slug: 'day-4',
    label: 'Day 4 – Thursday, 10 December 2026',
    dayName: 'Thursday',
    dateFull: 'Thursday, 10 December 2026',
    dateShort: 'Thu, 10 Dec',
    isReserve: false,
    statusLabel: 'Core training',
    title: 'Finishing, Quality Checks & Packaging',
    shortDescription:
      'Product finishing, quality inspection, labelling, packaging and basic costing exercises.',
    coverPhoto: pickShared(11),
  },
  {
    day: 5,
    slug: 'day-5',
    label: 'Day 5 – Friday, 11 December 2026',
    dayName: 'Friday',
    dateFull: 'Friday, 11 December 2026',
    dateShort: 'Fri, 11 Dec',
    isReserve: false,
    statusLabel: 'Core training',
    title: 'Final Production, Assessment & Presentation',
    shortDescription:
      'Final practical outputs, standardised practical assessment and participant product presentation.',
    coverPhoto: pickShared(16),
  },
  {
    day: 6,
    slug: 'day-6',
    label: 'Day 6 – Saturday, 12 December 2026',
    dayName: 'Saturday',
    dateFull: 'Saturday, 12 December 2026',
    dateShort: 'Sat, 12 Dec',
    isReserve: true,
    statusLabel: 'Reserve day · Subject to confirmation',
    title: 'Make-Up Sessions & Product Display',
    shortDescription:
      'Reserved in the curriculum calendar for make-up sessions, product display or exhibition activities, subject to confirmation by the programme owner.',
    coverPhoto: pickShared(19),
  },
  {
    day: 7,
    slug: 'day-7',
    label: 'Day 7 – Sunday, 13 December 2026',
    dayName: 'Sunday',
    dateFull: 'Sunday, 13 December 2026',
    dateShort: 'Sun, 13 Dec',
    isReserve: true,
    statusLabel: 'Reserve day · Subject to confirmation',
    title: 'Product Display & State Reporting',
    shortDescription:
      'Reserved for final product display and state-level reporting where confirmed by the programme owner.',
    coverPhoto: pickShared(24),
  },
];

export function getSharedDayPhotos(day: number): PhotoRecord[] {
  return SHARED_PROGRAMME_PHOTOS.filter((p) => p.day === day);
}

export interface ArchiveVideoEntry {
  id: string;
  stateId: StateId;
  day: number;
  code: string;
  title: string;
  dateLabel: string;
  driveFileId: string;
  embedUrl: string;
  viewUrl: string;
  thumbnail: string;
  thumbnailPosition: string;
  synopsis: string;
}

/**
 * Official real programme videos hosted on Google Drive.
 */
export const ARCHIVE_VIDEOS: ArchiveVideoEntry[] = [
  {
    id: 'sokoto-day-1-video',
    stateId: 'sokoto',
    day: 1,
    code: 'SKT-D1',
    title: 'Sokoto – Day 1',
    dateLabel: 'Monday, 7 December 2026',
    driveFileId: '1N1j9c4MikwrolaptwsMBw7M_KjwPNJyi',
    embedUrl: 'https://drive.google.com/file/d/1N1j9c4MikwrolaptwsMBw7M_KjwPNJyi/preview',
    viewUrl: 'https://drive.google.com/file/d/1N1j9c4MikwrolaptwsMBw7M_KjwPNJyi/view',
    thumbnail: REAL_PHOTOS.classroomBriefingWomen,
    thumbnailPosition: 'center 25%',
    synopsis: '',
  },
  {
    id: 'sokoto-day-2-video',
    stateId: 'sokoto',
    day: 2,
    code: 'SKT-D2',
    title: 'Sokoto – Day 2',
    dateLabel: 'Tuesday, 8 December 2026',
    driveFileId: '1BYdjc3KPQYe9ZUMVIa9hZREBCcLJHdKG',
    embedUrl: 'https://drive.google.com/file/d/1BYdjc3KPQYe9ZUMVIa9hZREBCcLJHdKG/preview',
    viewUrl: 'https://drive.google.com/file/d/1BYdjc3KPQYe9ZUMVIa9hZREBCcLJHdKG/view',
    thumbnail: REAL_PHOTOS.footwearSoleDemo,
    thumbnailPosition: 'center 20%',
    synopsis: '',
  },
  {
    id: 'sokoto-day-3-video',
    stateId: 'sokoto',
    day: 3,
    code: 'SKT-D3',
    title: 'Sokoto – Day 3',
    dateLabel: 'Wednesday, 9 December 2026',
    driveFileId: '1hZEarUZvYwmsPXeHkDENFyC6TWAlPNkU',
    embedUrl: 'https://drive.google.com/file/d/1hZEarUZvYwmsPXeHkDENFyC6TWAlPNkU/preview',
    viewUrl: 'https://drive.google.com/file/d/1hZEarUZvYwmsPXeHkDENFyC6TWAlPNkU/view',
    thumbnail: REAL_PHOTOS.floorLeatherCutting,
    thumbnailPosition: 'center 35%',
    synopsis: '',
  },
  {
    id: 'sokoto-day-4-video',
    stateId: 'sokoto',
    day: 4,
    code: 'SKT-D4',
    title: 'Sokoto – Day 4',
    dateLabel: 'Thursday, 10 December 2026',
    driveFileId: '18R7giereZtZoMy5bB1G-EyUb2jVPZ8zU',
    embedUrl: 'https://drive.google.com/file/d/18R7giereZtZoMy5bB1G-EyUb2jVPZ8zU/preview',
    viewUrl: 'https://drive.google.com/file/d/18R7giereZtZoMy5bB1G-EyUb2jVPZ8zU/view',
    thumbnail: REAL_PHOTOS.castingMixScaleDemo,
    thumbnailPosition: 'center 25%',
    synopsis: '',
  },
  {
    id: 'sokoto-day-5-video',
    stateId: 'sokoto',
    day: 5,
    code: 'SKT-D5',
    title: 'Sokoto – Day 5',
    dateLabel: 'Friday, 11 December 2026',
    driveFileId: '1ATb-qYquFkTqU4zXHrrMWZeoU5-Rvgt8',
    embedUrl: 'https://drive.google.com/file/d/1ATb-qYquFkTqU4zXHrrMWZeoU5-Rvgt8/preview',
    viewUrl: 'https://drive.google.com/file/d/1ATb-qYquFkTqU4zXHrrMWZeoU5-Rvgt8/view',
    thumbnail: REAL_PHOTOS.leatherPoufGroupShowcase,
    thumbnailPosition: 'center 25%',
    synopsis: '',
  },
  {
    id: 'sokoto-day-7-video',
    stateId: 'sokoto',
    day: 7,
    code: 'SKT-D7',
    title: 'Sokoto – Day 7',
    dateLabel: 'Sunday, 13 December 2026',
    driveFileId: '15P9FDqA-Zcc8fs75eAjMI0QiMUusBZbH',
    embedUrl: 'https://drive.google.com/file/d/15P9FDqA-Zcc8fs75eAjMI0QiMUusBZbH/preview',
    viewUrl: 'https://drive.google.com/file/d/15P9FDqA-Zcc8fs75eAjMI0QiMUusBZbH/view',
    thumbnail: REAL_PHOTOS.sokotoWomenGroupShowcase,
    thumbnailPosition: 'center 22%',
    synopsis: '',
  },
  {
    id: 'zamfara-day-1-video',
    stateId: 'zamfara',
    day: 1,
    code: 'ZMF-D1',
    title: 'Zamfara – Day 1',
    dateLabel: 'Monday, 7 December 2026',
    driveFileId: '1bjAzPnpK_pQYYbL7VKgROwn8rqd0qQPX',
    embedUrl: 'https://drive.google.com/file/d/1bjAzPnpK_pQYYbL7VKgROwn8rqd0qQPX/preview',
    viewUrl: 'https://drive.google.com/file/d/1bjAzPnpK_pQYYbL7VKgROwn8rqd0qQPX/view',
    thumbnail: REAL_PHOTOS.workshopSpeakerSession,
    thumbnailPosition: 'center 25%',
    synopsis: '',
  },
  {
    id: 'zamfara-day-2-video',
    stateId: 'zamfara',
    day: 2,
    code: 'ZMF-D2',
    title: 'Zamfara – Day 2',
    dateLabel: 'Tuesday, 8 December 2026',
    driveFileId: '1M1s7094KXWMNGmxevCRVShEb6x4ZqPsv',
    embedUrl: 'https://drive.google.com/file/d/1M1s7094KXWMNGmxevCRVShEb6x4ZqPsv/preview',
    viewUrl: 'https://drive.google.com/file/d/1M1s7094KXWMNGmxevCRVShEb6x4ZqPsv/view',
    thumbnail: REAL_PHOTOS.textileHandsOnGuidance,
    thumbnailPosition: 'center 25%',
    synopsis: '',
  },
  {
    id: 'zamfara-day-3-video',
    stateId: 'zamfara',
    day: 3,
    code: 'ZMF-D3',
    title: 'Zamfara – Day 3',
    dateLabel: 'Wednesday, 9 December 2026',
    driveFileId: '1V0qbZ3EVwt4ZNPH3vkyFyqjnpz4xehhD',
    embedUrl: 'https://drive.google.com/file/d/1V0qbZ3EVwt4ZNPH3vkyFyqjnpz4xehhD/preview',
    viewUrl: 'https://drive.google.com/file/d/1V0qbZ3EVwt4ZNPH3vkyFyqjnpz4xehhD/view',
    thumbnail: REAL_PHOTOS.mosaicPatternReview,
    thumbnailPosition: 'center 30%',
    synopsis: '',
  },
  {
    id: 'zamfara-day-4-video',
    stateId: 'zamfara',
    day: 4,
    code: 'ZMF-D4',
    title: 'Zamfara – Day 4',
    dateLabel: 'Thursday, 10 December 2026',
    driveFileId: '1rn2U_x6VK17AYqt1n52Y5VPy_Z-BoA2H',
    embedUrl: 'https://drive.google.com/file/d/1rn2U_x6VK17AYqt1n52Y5VPy_Z-BoA2H/preview',
    viewUrl: 'https://drive.google.com/file/d/1rn2U_x6VK17AYqt1n52Y5VPy_Z-BoA2H/view',
    thumbnail: REAL_PHOTOS.beadworkGroupTable,
    thumbnailPosition: 'center 25%',
    synopsis: '',
  },
  {
    id: 'zamfara-day-5-video',
    stateId: 'zamfara',
    day: 5,
    code: 'ZMF-D5',
    title: 'Zamfara – Day 5',
    dateLabel: 'Friday, 11 December 2026',
    driveFileId: '1rzWdPQMDc3gb_TKnTJGXEY6-D2jK7dpO',
    embedUrl: 'https://drive.google.com/file/d/1rzWdPQMDc3gb_TKnTJGXEY6-D2jK7dpO/preview',
    viewUrl: 'https://drive.google.com/file/d/1rzWdPQMDc3gb_TKnTJGXEY6-D2jK7dpO/view',
    thumbnail: REAL_PHOTOS.traySandingDemo,
    thumbnailPosition: 'center 30%',
    synopsis: '',
  },
  {
    id: 'zamfara-day-6-video',
    stateId: 'zamfara',
    day: 6,
    code: 'ZMF-D6',
    title: 'Zamfara – Day 6',
    dateLabel: 'Saturday, 12 December 2026',
    driveFileId: '1XRIB755dzET2cpQiiciRwjv6D_0nPBTk',
    embedUrl: 'https://drive.google.com/file/d/1XRIB755dzET2cpQiiciRwjv6D_0nPBTk/preview',
    viewUrl: 'https://drive.google.com/file/d/1XRIB755dzET2cpQiiciRwjv6D_0nPBTk/view',
    thumbnail: REAL_PHOTOS.coloredVesselsDisplay,
    thumbnailPosition: 'center 40%',
    synopsis: '',
  },
  {
    id: 'zamfara-day-7-video',
    stateId: 'zamfara',
    day: 7,
    code: 'ZMF-D7',
    title: 'Zamfara – Day 7',
    dateLabel: 'Sunday, 13 December 2026',
    driveFileId: '1eSbmEqcTUfLqQt7JNcvbg0CNpxM1PW2k',
    embedUrl: 'https://drive.google.com/file/d/1eSbmEqcTUfLqQt7JNcvbg0CNpxM1PW2k/preview',
    viewUrl: 'https://drive.google.com/file/d/1eSbmEqcTUfLqQt7JNcvbg0CNpxM1PW2k/view',
    thumbnail: REAL_PHOTOS.leadershipClosingPortrait,
    thumbnailPosition: 'center 20%',
    synopsis: '',
  },
  // KEBBI — Days 2–7 (Day 1 has no confirmed unique link; omitted)
  {
    id: 'kebbi-day-2-video',
    stateId: 'kebbi',
    day: 2,
    code: 'KBB-D2',
    title: 'Kebbi – Day 2',
    dateLabel: 'Tuesday, 8 December 2026',
    driveFileId: '1RdDUcboiQ5BLmgisaiEprbv53Yh688Eb',
    embedUrl: 'https://drive.google.com/file/d/1RdDUcboiQ5BLmgisaiEprbv53Yh688Eb/preview',
    viewUrl: 'https://drive.google.com/file/d/1RdDUcboiQ5BLmgisaiEprbv53Yh688Eb/view',
    thumbnail: REAL_PHOTOS.coordinatorsSampleReview,
    thumbnailPosition: 'center 22%',
    synopsis: '',
  },
  {
    id: 'kebbi-day-3-video',
    stateId: 'kebbi',
    day: 3,
    code: 'KBB-D3',
    title: 'Kebbi – Day 3',
    dateLabel: 'Wednesday, 9 December 2026',
    driveFileId: '1P0j_lt3utFTL3H345E1u3nMOCwiD4SD-',
    embedUrl: 'https://drive.google.com/file/d/1P0j_lt3utFTL3H345E1u3nMOCwiD4SD-/preview',
    viewUrl: 'https://drive.google.com/file/d/1P0j_lt3utFTL3H345E1u3nMOCwiD4SD-/view',
    thumbnail: REAL_PHOTOS.bagInspectionCoordinator,
    thumbnailPosition: 'center 20%',
    synopsis: '',
  },
  {
    id: 'kebbi-day-4-video',
    stateId: 'kebbi',
    day: 4,
    code: 'KBB-D4',
    title: 'Kebbi – Day 4',
    dateLabel: 'Thursday, 10 December 2026',
    driveFileId: '1wMkJUudS7nmmEhdqCWD7gdZfqQkbn_ZC',
    embedUrl: 'https://drive.google.com/file/d/1wMkJUudS7nmmEhdqCWD7gdZfqQkbn_ZC/preview',
    viewUrl: 'https://drive.google.com/file/d/1wMkJUudS7nmmEhdqCWD7gdZfqQkbn_ZC/view',
    thumbnail: REAL_PHOTOS.poufCraftReview,
    thumbnailPosition: 'center 20%',
    synopsis: '',
  },
  {
    id: 'kebbi-day-5-video',
    stateId: 'kebbi',
    day: 5,
    code: 'KBB-D5',
    title: 'Kebbi – Day 5',
    dateLabel: 'Friday, 11 December 2026',
    driveFileId: '1o-LHefzHzHcb2N8FkZiNSYQVMZS9ejZQ',
    embedUrl: 'https://drive.google.com/file/d/1o-LHefzHzHcb2N8FkZiNSYQVMZS9ejZQ/preview',
    viewUrl: 'https://drive.google.com/file/d/1o-LHefzHzHcb2N8FkZiNSYQVMZS9ejZQ/view',
    thumbnail: REAL_PHOTOS.embroideryPurpleFocus,
    thumbnailPosition: 'center 20%',
    synopsis: '',
  },
  {
    id: 'kebbi-day-6-video',
    stateId: 'kebbi',
    day: 6,
    code: 'KBB-D6',
    title: 'Kebbi – Day 6',
    dateLabel: 'Saturday, 12 December 2026',
    driveFileId: '1ITjMqloKXEjrsifWpuPjqlpXCt4loXvC',
    embedUrl: 'https://drive.google.com/file/d/1ITjMqloKXEjrsifWpuPjqlpXCt4loXvC/preview',
    viewUrl: 'https://drive.google.com/file/d/1ITjMqloKXEjrsifWpuPjqlpXCt4loXvC/view',
    thumbnail: REAL_PHOTOS.castingTableInstructors,
    thumbnailPosition: 'center 25%',
    synopsis: '',
  },
  {
    id: 'kebbi-day-7-video',
    stateId: 'kebbi',
    day: 7,
    code: 'KBB-D7',
    title: 'Kebbi – Day 7',
    dateLabel: 'Sunday, 13 December 2026',
    driveFileId: '1pZwnPnKL9odHyzaJWY2EPsZA5Wk3w4-1',
    embedUrl: 'https://drive.google.com/file/d/1pZwnPnKL9odHyzaJWY2EPsZA5Wk3w4-1/preview',
    viewUrl: 'https://drive.google.com/file/d/1pZwnPnKL9odHyzaJWY2EPsZA5Wk3w4-1/view',
    thumbnail: REAL_PHOTOS.fabricSortingTable,
    thumbnailPosition: 'center 22%',
    synopsis: '',
  },
];

export function getArchiveVideosForDay(stateId: StateId, day: number): ArchiveVideoEntry[] {
  return ARCHIVE_VIDEOS.filter((video) => video.stateId === stateId && video.day === day);
}
