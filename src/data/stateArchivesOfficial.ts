import { PhotoRecord, StateId } from '../types/archive';
import { OFFICIAL_PROGRAMME, VOCATIONAL_CATEGORIES } from './curriculum';
import { SOKOTO_REAL_PHOTOS } from './sokotoPhotos';
import { makePlaceholderPhotos } from './statePlaceholders';
import { REAL_PHOTOS } from './uploadedPhotos';

export interface OfficialDaySlot {
  day: number;
  dayName: string;
  dateLabel: string;
  shortDate: string;
  status: 'Core Training' | 'Reserve Day (To Be Confirmed)';
  title: string;
  summary: string;
  galleryPhotos: PhotoRecord[];
  videoSlots: {
    id: string;
    code: string;
    title: string;
    durationLabel: string;
    thumbnail: string;
    thumbnailPosition?: string;
    synopsis: string;
  }[];
}

export interface OfficialStateArchive {
  id: StateId;
  name: string;
  chapterLabel: string;
  beneficiaries: number;
  share: string;
  heroImage: string;
  heroImagePosition: string;
  shortDescription: string;
  venueStatus: string;
  streamAllocations: {
    id: (typeof VOCATIONAL_CATEGORIES)[number]['id'];
    name: string;
    shortName: string;
    count: number;
  }[];
  featuredPhotos: PhotoRecord[];
  allPhotos: PhotoRecord[];
  days: OfficialDaySlot[];
  hasUploadedRealPhotos: boolean;
}

const CORE_DAY_HEADERS = [
  {
    day: 1,
    dayName: 'Monday',
    dateLabel: 'Monday 7 December 2026',
    shortDate: 'Mon 7 Dec',
    title: 'Day 1: Orientation, Materials, Tools & Safety',
    summary:
      'Programme orientation across all six vocational streams covering raw materials, tools, equipment identification, workshop safety, PPE, and starter project planning.',
  },
  {
    day: 2,
    dayName: 'Tuesday',
    dateLabel: 'Tuesday 8 December 2026',
    shortDate: 'Tue 8 Dec',
    title: 'Day 2: Patterns, Formulations & Preparation',
    summary:
      'Hands-on preparation day across streams: formulation practice, pattern drafting, foot measurement, material cutting, beadwork sizing, and reusable material preparation.',
  },
  {
    day: 3,
    dayName: 'Wednesday',
    dateLabel: 'Wednesday 9 December 2026',
    shortDate: 'Wed 9 Dec',
    title: 'Day 3: Guided Practical Production',
    summary:
      'Core production day focusing on assembly, stitching, upper preparation, bag construction, decorative craft production, bar-soap demonstrations, and upcycled product fabrication.',
  },
  {
    day: 4,
    dayName: 'Thursday',
    dateLabel: 'Thursday 10 December 2026',
    shortDate: 'Thu 10 Dec',
    title: 'Day 4: Finishing, Quality Checks, Packaging & Costing',
    summary:
      'Quality inspection, surface and edge finishing, labelling, low-waste packaging, basic production costing, pricing, and product photography across all six vocational streams.',
  },
  {
    day: 5,
    dayName: 'Friday',
    dateLabel: 'Friday 11 December 2026',
    shortDate: 'Fri 11 Dec',
    title: 'Day 5: Final Production, Practical Assessment & Presentation',
    summary:
      'Completion of final practical outputs, submission of batch/cost/safety records, standardised practical assessment, and participant product presentation.',
  },
] as const;

const RESERVE_DAYS = [
  {
    day: 6,
    dayName: 'Saturday',
    dateLabel: 'Saturday 12 December 2026',
    shortDate: 'Sat 12 Dec',
    title: 'Reserve Day 1: Make-Up Sessions & Product Display (To Be Confirmed)',
    summary:
      'Reserved in the official curriculum calendar for make-up sessions, product display or exhibition preparation, and ongoing state coordination—subject to confirmation by the programme owner.',
  },
  {
    day: 7,
    dayName: 'Sunday',
    dateLabel: 'Sunday 13 December 2026',
    shortDate: 'Sun 13 Dec',
    title: 'Reserve Day 2: Product Display & State Reporting (To Be Confirmed)',
    summary:
      'Reserved for final state-level reporting, product display, and compilation of enrolment, attendance, completion, and assessment summaries—subject to confirmation by the programme owner.',
  },
] as const;

function getSokotoDayRealPhotos(day: number): PhotoRecord[] {
  const dateMap: Record<number, string> = {
    1: 'Monday 7 December 2026',
    2: 'Tuesday 8 December 2026',
    3: 'Wednesday 9 December 2026',
    4: 'Thursday 10 December 2026',
    5: 'Friday 11 December 2026',
    6: 'Saturday 12 December 2026',
    7: 'Sunday 13 December 2026',
  };
  return SOKOTO_REAL_PHOTOS.filter((p) => p.day === day).map((p) => ({
    ...p,
    date: dateMap[day] || p.date,
  }));
}

function buildStateDays(stateId: StateId, stateCode: string, stateName: string): OfficialDaySlot[] {
  const isSokoto = stateId === 'sokoto';

  const coreDays: OfficialDaySlot[] = CORE_DAY_HEADERS.map((h) => {
    const galleryPhotos = isSokoto
      ? getSokotoDayRealPhotos(h.day)
      : makePlaceholderPhotos(stateCode, stateName, h.day, h.dateLabel, `${stateName} Training Venue`, [
          {
            title: `${h.dayName} Opening & Workshop Session`,
            caption: `Upload slot reserved for verified ${stateName} photograph from ${h.dateLabel}.`,
            category: 'Workshop',
          },
          {
            title: `Practical Production & Guided Activity`,
            caption: `Upload slot reserved for hands-on stream documentation (${stateName}).`,
            category: 'Fieldwork',
          },
          {
            title: `Trainee Output & Safety Check`,
            caption: `Upload slot reserved for documented practical output with participant consent.`,
            category: 'Showcase',
          },
        ]);

    const thumb = isSokoto
      ? galleryPhotos[0]?.src || REAL_PHOTOS.sokotoWomenGroupShowcase
      : '';

    return {
      day: h.day,
      dayName: h.dayName,
      dateLabel: h.dateLabel,
      shortDate: h.shortDate,
      status: 'Core Training',
      title: h.title,
      summary: h.summary,
      galleryPhotos,
      videoSlots: [
        {
          id: `${stateCode.toLowerCase()}-vid-d${h.day}`,
          code: `${stateCode}-VID-D${h.day}`,
          title: `${stateName} — ${h.dayName} Session Video`,
          durationLabel: 'Video Pending Upload',
          thumbnail: thumb,
          thumbnailPosition: isSokoto ? 'center 22%' : 'center 40%',
          synopsis: `Placeholder slot for the ${h.dateLabel} video clip documenting demonstrations and practical production in ${stateName}.`,
        },
      ],
    };
  });

  const reserveDays: OfficialDaySlot[] = RESERVE_DAYS.map((h) => {
    const galleryPhotos = isSokoto
      ? getSokotoDayRealPhotos(h.day)
      : makePlaceholderPhotos(stateCode, stateName, h.day, h.dateLabel, `${stateName} (Reserve Venue)`, [
          {
            title: `${h.dayName} Reserve Activity / Product Display`,
            caption: `Subject to confirmation by programme owner. Upload slot ready if ${h.shortDate} is activated.`,
            category: 'Showcase',
          },
          {
            title: `State Reporting & Documentation`,
            caption: `Upload slot reserved for state summary or exhibition photograph.`,
            category: 'Assembly',
          },
        ]);

    const thumb = isSokoto
      ? galleryPhotos[0]?.src || REAL_PHOTOS.coloredVesselsDisplay
      : '';

    return {
      day: h.day,
      dayName: h.dayName,
      dateLabel: h.dateLabel,
      shortDate: h.shortDate,
      status: 'Reserve Day (To Be Confirmed)',
      title: h.title,
      summary: h.summary,
      galleryPhotos,
      videoSlots: [
        {
          id: `${stateCode.toLowerCase()}-vid-d${h.day}`,
          code: `${stateCode}-VID-D${h.day}`,
          title: `${stateName} — ${h.dayName} Reserve Coverage`,
          durationLabel: 'Optional · TBC',
          thumbnail: thumb,
          thumbnailPosition: isSokoto ? 'center 25%' : 'center center',
          synopsis: `Optional reserve-day video slot for make-up sessions, product display, or state reporting if confirmed.`,
        },
      ],
    };
  });

  return [...coreDays, ...reserveDays];
}

function buildStreamAllocations(stateId: StateId) {
  return VOCATIONAL_CATEGORIES.map((cat) => ({
    id: cat.id,
    name: cat.name,
    shortName: cat.shortName,
    count: cat.allocation[stateId],
  }));
}

export const OFFICIAL_STATE_ARCHIVES: Record<StateId, OfficialStateArchive> = {
  sokoto: {
    id: 'sokoto',
    name: 'Sokoto State',
    chapterLabel: 'State Chapter I',
    beneficiaries: 167,
    share: '33.4%',
    heroImage: REAL_PHOTOS.sokotoWomenGroupShowcase,
    heroImagePosition: 'center 22%',
    shortDescription:
      '167 planned beneficiaries (33.4% share) across all six vocational streams: 28 each in Soap, Leather, Footwear, Bags, and Beadwork, and 27 in Eco-crafts. Includes 26 uploaded documentary photographs from Runjin Sambo, Sokoto.',
    venueStatus: OFFICIAL_PROGRAMME.contact.address,
    streamAllocations: buildStreamAllocations('sokoto'),
    featuredPhotos: [
      SOKOTO_REAL_PHOTOS[12],
      SOKOTO_REAL_PHOTOS[7],
      SOKOTO_REAL_PHOTOS[23],
    ],
    allPhotos: SOKOTO_REAL_PHOTOS.map((p) => ({
      ...p,
      date:
        p.day <= 5
          ? CORE_DAY_HEADERS[p.day - 1].dateLabel
          : RESERVE_DAYS[p.day - 6].dateLabel,
    })),
    days: buildStateDays('sokoto', 'SKT', 'Sokoto'),
    hasUploadedRealPhotos: true,
  },
  kebbi: {
    id: 'kebbi',
    name: 'Kebbi State',
    chapterLabel: 'State Chapter II',
    beneficiaries: 167,
    share: '33.4%',
    heroImage: '',
    heroImagePosition: 'center center',
    shortDescription:
      '167 planned beneficiaries (33.4% share) across all six vocational streams: 28 each in Soap, Leather, Footwear, Beadwork, and Eco-crafts, and 27 in Bags. Photo and video slots are prepared for actual Kebbi uploads.',
    venueStatus: 'Venue to be confirmed in state delivery plan',
    streamAllocations: buildStreamAllocations('kebbi'),
    featuredPhotos: makePlaceholderPhotos(
      'KBB',
      'Kebbi',
      1,
      'Monday 7 December 2026',
      'Kebbi State Training Venue',
      [
        {
          title: 'Featured Kebbi Opening Assembly Photo',
          caption: 'Reserved for official Kebbi State opening event photograph.',
          category: 'Assembly',
        },
        {
          title: 'Featured Practical Workshop Photo',
          caption: 'Reserved for hands-on skills production in Kebbi State.',
          category: 'Workshop',
        },
        {
          title: 'Featured Product Display Photo',
          caption: 'Reserved for completed trainee products exhibition in Kebbi.',
          category: 'Showcase',
        },
      ]
    ),
    allPhotos: buildStateDays('kebbi', 'KBB', 'Kebbi').flatMap((d) => d.galleryPhotos),
    days: buildStateDays('kebbi', 'KBB', 'Kebbi'),
    hasUploadedRealPhotos: false,
  },
  zamfara: {
    id: 'zamfara',
    name: 'Zamfara State',
    chapterLabel: 'State Chapter III',
    beneficiaries: 166,
    share: '33.2%',
    heroImage: '',
    heroImagePosition: 'center center',
    shortDescription:
      '166 planned beneficiaries (33.2% share) across all six vocational streams: 28 each in Soap, Leather, Bags, and Eco-crafts, and 27 each in Footwear and Beadwork. Photo and video slots are prepared for actual Zamfara uploads.',
    venueStatus: 'Venue to be confirmed in state delivery plan',
    streamAllocations: buildStreamAllocations('zamfara'),
    featuredPhotos: makePlaceholderPhotos(
      'ZMF',
      'Zamfara',
      1,
      'Monday 7 December 2026',
      'Zamfara State Training Venue',
      [
        {
          title: 'Featured Zamfara Opening Assembly Photo',
          caption: 'Reserved for official Zamfara State opening event photograph.',
          category: 'Assembly',
        },
        {
          title: 'Featured Practical Workshop Photo',
          caption: 'Reserved for hands-on skills production in Zamfara State.',
          category: 'Workshop',
        },
        {
          title: 'Featured Product Display Photo',
          caption: 'Reserved for completed trainee products exhibition in Zamfara.',
          category: 'Showcase',
        },
      ]
    ),
    allPhotos: buildStateDays('zamfara', 'ZMF', 'Zamfara').flatMap((d) => d.galleryPhotos),
    days: buildStateDays('zamfara', 'ZMF', 'Zamfara'),
    hasUploadedRealPhotos: false,
  },
};

export const OFFICIAL_STATE_LIST: OfficialStateArchive[] = [
  OFFICIAL_STATE_ARCHIVES.sokoto,
  OFFICIAL_STATE_ARCHIVES.kebbi,
  OFFICIAL_STATE_ARCHIVES.zamfara,
];
