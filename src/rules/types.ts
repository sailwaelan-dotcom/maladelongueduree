export type Locale = 'fr' | 'nl';

export type EmploymentStatus =
  | 'private_employee'
  | 'self_employed'
  | 'civil_servant_medex'
  | 'unemployed_from_start'
  | 'work_accident_occupational_disease';

export type UserRole = 'patient' | 'caregiver' | 'professional';
export type WorkerCategory = 'blue_collar' | 'white_collar';
export type IncapacityStage = 'primary_year_1' | 'invalidity_over_1y';
export type ContractStatus = 'active' | 'ended';
export type CompanySize = 'under_20' | '20_or_more' | 'unknown';
export type Region = 'wallonia' | 'brussels' | 'flanders' | 'german_community';

export interface UserProfile {
  locale: Locale;
  role?: UserRole;
  status: EmploymentStatus;
  workerCategory?: WorkerCategory;
  stage?: IncapacityStage;
  contractStatus?: ContractStatus;
  companySize?: CompanySize;
  region?: Region;
  incapacityStartDate?: string; // ISO YYYY-MM-DD (1re année)
  cmiPeriodEndDate?: string; // ISO YYYY-MM-DD (optionnel en invalidité)
  currentCertEndDate?: string; // ISO YYYY-MM-DD (optionnel)
  convocationDate?: string; // ISO YYYY-MM-DD (optionnel)
  adaptedWorkStartDate?: string; // ISO YYYY-MM-DD (optionnel)
  regionalReferralDate?: string; // ISO YYYY-MM-DD (optionnel si contrat rompu)
}

export type RuleStatus = 'in_force' | 'voted_pending_mb';
export type ValidationState = 'pending_review' | 'validated';
export type RulesFreshness = 'fresh' | 'soft_expired' | 'hard_expired';

export interface OfficialSource {
  labelFr: string;
  labelNl: string;
  urlFr: string;
  urlNl?: string;
  verifiedAt: string;
}

export type MilestoneDateType =
  | 'exact_deadline'
  | 'window_start'
  | 'window_end'
  | 'recurring_rule'
  | 'on_event';

export type UrgencyLevel = 'critical' | 'important' | 'info';

export interface TimelineMilestone {
  id: string;
  ruleId: string;
  dateType: MilestoneDateType;
  dueDate?: string;
  windowStart?: string;
  windowEnd?: string;
  isPast?: boolean;
  isDatePending?: boolean;
  urgency: UrgencyLevel;
  title: string;
  discreetTitle: string;
  summary: string;
  sanctionSummary: string;
  legalBasis: string;
  actionChecklist: string[];
  sources: OfficialSource[];
  greyZoneNote?: string;
  icsAlarmsDaysBefore?: number[];
}

export interface Reat2PendingItem {
  id: string;
  title: string;
  summary: string;
}

export interface TimelineResult {
  inScope: boolean;
  redirectInfo?: {
    reason: string;
    sources: OfficialSource[];
  };
  milestones: TimelineMilestone[];
  reat2PendingItems: Reat2PendingItem[];
  verifiedAt: string;
}
