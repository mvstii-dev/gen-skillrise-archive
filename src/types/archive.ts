export type StateId = 'sokoto' | 'kebbi' | 'zamfara';

export interface ProgrammeMetric {
  label: string;
  value: string;
  numericValue: number;
  unit?: string;
  note: string;
}

export interface ActivitySession {
  time: string;
  title: string;
  lead: string;
  location: string;
  outcome: string;
}

export interface DailyActivity {
  day: number;
  date: string;
  code: string;
  title: string;
  theme: string;
  venue: string;
  lga: string;
  participants: number;
  summary: string;
  objectives: string[];
  sessions: ActivitySession[];
  highlights: string[];
  image: string;
  imagePosition?: string;
  galleryPhotos: PhotoRecord[];
}

export interface VideoChapter {
  label: string;
  timeSec: number;
}

export interface VideoRecord {
  id: string;
  code: string;
  day: number;
  date: string;
  title: string;
  duration: string;
  durationSec: number;
  format: string;
  location: string;
  director: string;
  synopsis: string;
  thumbnail: string;
  thumbnailPosition?: string;
  reelImages: string[];
  chapters: VideoChapter[];
  transcriptExcerpt: string;
}

export interface PhotoRecord {
  id: string;
  figureNumber: string;
  day: number;
  date: string;
  title: string;
  caption: string;
  location: string;
  photographer: string;
  cameraSpec: string;
  category:
    | 'Assembly'
    | 'Fieldwork'
    | 'Workshop'
    | 'Consultation'
    | 'Architecture'
    | 'Leatherwork'
    | 'Textiles'
    | 'Casting'
    | 'Showcase'
    | 'Portrait';
  src: string;
  objectPosition?: string;
  isPlaceholder?: boolean;
  placeholderLabel?: string;
}

export interface ProgrammeDocument {
  id: string;
  reference: string;
  day: number;
  date: string;
  title: string;
  category: 'Concept Note' | 'Agenda' | 'Attendance Register' | 'Policy Brief' | 'Communiqué' | 'Technical Manual';
  author: string;
  pages: number;
  fileSize: string;
  format: string;
  summary: string;
  sections: { heading: string; body: string[] }[];
}

export interface DailyReport {
  id: string;
  reportNumber: string;
  day: number;
  date: string;
  title: string;
  author: string;
  reviewedBy: string;
  location: string;
  attendanceTotal: number;
  womenPercentage: number;
  youthPercentage: number;
  executiveSummary: string;
  keyObservations: string[];
  challengesAndMitigations: { challenge: string; mitigation: string }[];
  actionItems: { owner: string; task: string; due: string }[];
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  organization: string;
  location: string;
  day: number;
  outcome: string;
}

export interface FinalReport {
  reference: string;
  title: string;
  subtitle: string;
  issuedDate: string;
  preparedBy: string;
  verifiedBy: string;
  executiveSummary: string[];
  methodology: string;
  keyFindings: { heading: string; detail: string; indicator: string }[];
  challengesAndLessons: string[];
  recommendations: { priority: 'Immediate' | 'Medium-Term' | 'Institutional'; title: string; detail: string }[];
  signOff: { name: string; title: string; date: string }[];
}

export interface StateArchive {
  id: StateId;
  name: string;
  capital: string;
  regionLabel: string;
  tagline: string;
  shortDescription: string;
  heroImage: string;
  heroImagePosition?: string;
  dateRange: string;
  coordinator: string;
  coordinatorTitle: string;
  lgasCovered: string[];
  overviewLead: string;
  overviewParagraphs: string[];
  programmeFocus: string[];
  metrics: ProgrammeMetric[];
  dailyActivities: DailyActivity[];
  videos: VideoRecord[];
  photos: PhotoRecord[];
  documents: ProgrammeDocument[];
  dailyReports: DailyReport[];
  testimonials: Testimonial[];
  finalReport: FinalReport;
}

export type ArchiveSearchCategory =
  | 'Day Log'
  | 'Video'
  | 'Photograph'
  | 'Document'
  | 'Daily Report'
  | 'Testimonial'
  | 'Final Report';

export interface SearchResult {
  id: string;
  stateId: StateId;
  stateName: string;
  category: ArchiveSearchCategory;
  title: string;
  subtitle: string;
  sectionAnchor: string;
  day?: number;
  reference?: string;
}
