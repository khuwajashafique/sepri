export enum PublicationType {
  ResearchReport = 'Research Report',
  PolicyBrief = 'Policy Brief',
  WorkingPaper = 'Working Paper',
  DataNote = 'Data Note',
}

export enum RegionFocus {
  PakistanNational = 'Pakistan National',
  SindhProvince = 'Sindh Province',
  KarachiMetro = 'Karachi Metro',
  InteriorSindh = 'Interior Sindh',
}

export enum PublicationStatus {
  Published = 'Published',
  InReview = 'In Review',
  Draft = 'Draft',
}

export enum PolicyHorizon {
  Immediate = '0–12 Months',
  Medium = '1–3 Years',
  Structural = '3–5 Years',
}

export enum PolicyStatus {
  Proposed = 'Proposed',
  UnderReview = 'Under Review',
  Enacted = 'Enacted',
}

export interface PolicyActionItem {
  action: string;
  agency: string;
  horizon: PolicyHorizon;
  expectedOutcome: string;
}

export interface Publication {
  id: string;
  refCode: string;
  title: string;
  subtitle: string;
  type: PublicationType;
  topic: string;
  region: RegionFocus;
  author: string;
  authorRole: string;
  publishedDate: string; // YYYY-MM-DD
  readTimeMinutes: number;
  status: PublicationStatus;
  featured?: boolean;
  coverImage?: string;
  coverCaption?: string;
  summary: string;
  keyTakeaways: string[];
  bodyMarkdown: string;
  recommendations: PolicyActionItem[];
  sources: string[];
  updatedAt: string;
}

export interface PolicyRecommendation {
  id: string;
  code: string;
  title: string;
  pillar: string;
  region: RegionFocus;
  horizon: PolicyHorizon;
  status: PolicyStatus;
  leadAgency: string;
  problemSummary: string;
  mechanism: string;
  kpiTarget: string;
  fiscalNote: string;
  linkedPublicationId?: string;
}

export interface ThinkTankEvent {
  id: string;
  title: string;
  format: 'Policy Roundtable' | 'Public Symposium' | 'Virtual Briefing' | 'Research Seminar';
  date: string; // YYYY-MM-DD
  timeLabel: string;
  location: string;
  summary: string;
  speakers: string[];
  isUpcoming: boolean;
  registeredCount: number;
}

export interface ScholarProfile {
  id: string;
  name: string;
  initials: string;
  role: string;
  program: string;
  bio: string;
  focusAreas: string[];
}

export interface MacroYearRecord {
  fy: string;
  gdpGrowth: number;
  cpiInflation: number;
  policyRateEnd: number;
  remittancesUsdB: number;
  goodsExportsUsdB: number;
  currentAccountUsdB: number;
  dataStatus: 'Revised' | 'Provisional' | 'Estimate';
}

export interface SindhFiscalRecord {
  fy: string;
  srbCollectionPkrB: number;
  yoyGrowthPct: number | null;
  note: string;
}

export interface SindhBudgetComponent {
  category: string;
  amountPkrB: number;
  sharePct: number;
}

export interface SindhSectorShare {
  sector: string;
  sindhNationalShareLow: number;
  sindhNationalShareHigh: number;
  midpointPct: number;
  context: string;
}

export interface SindhLiteracyMetric {
  segment: string;
  ratePct: number;
  sourceNote: string;
}

export type AppView = 'home' | 'research' | 'indicators' | 'policy' | 'events' | 'about' | 'editorial';

export interface InstituteStore {
  publications: Publication[];
  policies: PolicyRecommendation[];
  events: ThinkTankEvent[];
  macroSeries: MacroYearRecord[];
  srbSeries: SindhFiscalRecord[];
  rsvpedEventIds: string[];
  subscribedEmails: string[];
  lastUpdated: string;
}
