import { useState } from 'react';
import { diffCalendarDays, isValidIsoDate } from '../../domain/dateCalc';
import type { Translations } from '../../i18n/types';
import type {
  CompanySize,
  ContractStatus,
  EmploymentStatus,
  IncapacityStage,
  Locale,
  Region,
  TimelineMilestone,
  TimelineResult,
  UserProfile,
  WorkerCategory,
} from '../../rules/types';
import { ExportBar } from './ExportBar';
import { ProgressiveTimeline } from './ProgressiveTimeline';
import { Reat2Notice } from './Reat2Notice';

interface ProfessionalWorkspaceProps {
  locale: Locale;
  dict: Translations;
  profile: UserProfile;
  result: TimelineResult;
  todayIso: string;
  discreetMode: boolean;
  disclaimerAccepted: boolean;
  onToggleDiscreet: (next: boolean) => void;
  onToggleDisclaimer: (next: boolean) => void;
  onOpenAbout: () => void;
  onUpdateProfile: (patch: Partial<UserProfile>) => void;
  onSelectMilestone: (m: TimelineMilestone) => void;
  onResetPatient: () => void;
}

const STATUSES: EmploymentStatus[] = [
  'private_employee',
  'self_employed',
  'civil_servant_medex',
  'unemployed_from_start',
  'work_accident_occupational_disease',
];
const STAGES: IncapacityStage[] = ['primary_year_1', 'invalidity_over_1y'];
const WORKER_CATEGORIES: WorkerCategory[] = ['blue_collar', 'white_collar'];
const CONTRACT_STATUSES: ContractStatus[] = ['active', 'ended'];
const COMPANY_SIZES: CompanySize[] = ['20_or_more', 'under_20', 'unknown'];
const REGIONS: Region[] = ['wallonia', 'brussels', 'flanders', 'german_community'];

export function ProfessionalWorkspace({
  locale,
  dict,
  profile,
  result,
  todayIso,
  discreetMode,
  disclaimerAccepted,
  onToggleDiscreet,
  onToggleDisclaimer,
  onOpenAbout,
  onUpdateProfile,
  onSelectMilestone,
  onResetPatient,
}: ProfessionalWorkspaceProps) {
  const [showProNotes, setShowProNotes] = useState(false);
  const pro = dict.ui.professional;
  const isPrivate = profile.status === 'private_employee';
  const stage = profile.stage ?? 'primary_year_1';
  const isPrimary = stage === 'primary_year_1';

  const showOverYearWarning =
    isPrivate &&
    isPrimary &&
    profile.incapacityStartDate &&
    isValidIsoDate(profile.incapacityStartDate) &&
    diffCalendarDays(profile.incapacityStartDate, todayIso) > 365;

  return (
    <div className="pro-workspace">
      <div className="pro-layout">
        <section className="card" aria-labelledby="pro-workspace-title">
          <p className="gdpr-pro-badge">{pro.gdprBadge}</p>
          <h2 id="pro-workspace-title" className="step-title">
            {pro.title}
          </h2>
          <p className="step-helper">{pro.subtitle}</p>

          <div className="btn-row no-print">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onResetPatient}
            >
              {pro.resetPatientButton}
            </button>
          </div>

          <h3 className="doc-group-heading">{pro.formSectionCore}</h3>

          <div className="field-group">
            <label htmlFor="pro-status" className="field-label">
              {pro.statusLabel}
            </label>
            <select
              id="pro-status"
              className="select-input pro-select"
              value={profile.status}
              onChange={(e) => {
                const status = e.target.value as EmploymentStatus;
                onUpdateProfile({
                  status,
                  stage: status === 'private_employee' ? (profile.stage ?? 'primary_year_1') : undefined,
                  contractStatus:
                    status === 'private_employee'
                      ? (profile.contractStatus ?? 'active')
                      : undefined,
                });
              }}
            >
              {STATUSES.map((st) => (
                <option key={st} value={st}>
                  {dict.labels.statuses[st]}
                </option>
              ))}
            </select>
          </div>

          {!isPrivate && result.redirectInfo && (
            <div className="out-of-scope-box">
              <p>
                <strong>{dict.ui.statusStep.outOfScopeHeading}</strong>
              </p>
              <p>{result.redirectInfo.reason}</p>
              {result.redirectInfo.sources.length > 0 && (
                <ul className="source-links-list">
                  {result.redirectInfo.sources.map((src) => {
                    const url = locale === 'nl' && src.urlNl ? src.urlNl : src.urlFr;
                    const label = locale === 'nl' ? src.labelNl : src.labelFr;
                    return (
                      <li key={url}>
                        <a href={url} target="_blank" rel="noopener noreferrer">
                          {label}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          )}

          {isPrivate && (
            <>
              <div className="field-group">
                <span className="field-label">{pro.stageLabel}</span>
                <div className="pro-radio-row" role="radiogroup" aria-label={pro.stageLabel}>
                  {STAGES.map((st) => (
                    <button
                      key={st}
                      type="button"
                      role="radio"
                      aria-checked={stage === st}
                      className={stage === st ? 'role-pill is-selected' : 'role-pill'}
                      onClick={() =>
                        onUpdateProfile(
                          st === 'invalidity_over_1y'
                            ? {
                                stage: st,
                                workerCategory: undefined,
                                incapacityStartDate: undefined,
                              }
                            : { stage: st, cmiPeriodEndDate: undefined },
                        )
                      }
                    >
                      {dict.labels.stages[st]}
                    </button>
                  ))}
                </div>
              </div>

              {isPrimary && (
                <div className="field-group">
                  <span className="field-label">{pro.workerCategoryLabel}</span>
                  <div
                    className="pro-radio-row"
                    role="radiogroup"
                    aria-label={pro.workerCategoryLabel}
                  >
                    {WORKER_CATEGORIES.map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        role="radio"
                        aria-checked={profile.workerCategory === cat}
                        className={
                          profile.workerCategory === cat
                            ? 'role-pill is-selected'
                            : 'role-pill'
                        }
                        onClick={() => onUpdateProfile({ workerCategory: cat })}
                      >
                        {dict.labels.workerCategories[cat]}
                      </button>
                    ))}
                  </div>
                  {!profile.workerCategory && (
                    <p className="inline-warning" role="status">
                      {pro.workerCategoryRequiredWarning}
                    </p>
                  )}
                </div>
              )}

              <div className="field-group">
                <span className="field-label">{pro.contractLabel}</span>
                <div className="pro-radio-row" role="radiogroup" aria-label={pro.contractLabel}>
                  {CONTRACT_STATUSES.map((cs) => (
                    <button
                      key={cs}
                      type="button"
                      role="radio"
                      aria-checked={(profile.contractStatus ?? 'active') === cs}
                      className={
                        (profile.contractStatus ?? 'active') === cs
                          ? 'role-pill is-selected'
                          : 'role-pill'
                      }
                      onClick={() =>
                        onUpdateProfile(
                          cs === 'ended'
                            ? { contractStatus: cs, companySize: undefined }
                            : { contractStatus: cs, regionalReferralDate: undefined },
                        )
                      }
                    >
                      {dict.labels.contractStatuses[cs]}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pro-form-grid">
                {(profile.contractStatus ?? 'active') === 'active' && isPrimary && (
                  <div className="field-group">
                    <label htmlFor="pro-company-size" className="field-label">
                      {pro.companySizeLabel}
                    </label>
                    <select
                      id="pro-company-size"
                      className="select-input pro-select"
                      value={profile.companySize ?? 'unknown'}
                      onChange={(e) =>
                        onUpdateProfile({ companySize: e.target.value as CompanySize })
                      }
                    >
                      {COMPANY_SIZES.map((sz) => (
                        <option key={sz} value={sz}>
                          {dict.labels.companySizes[sz]}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <div className="field-group">
                  <label htmlFor="pro-region" className="field-label">
                    {pro.regionLabel}
                  </label>
                  <select
                    id="pro-region"
                    className="select-input pro-select"
                    value={profile.region ?? ''}
                    onChange={(e) =>
                      onUpdateProfile({
                        region: e.target.value ? (e.target.value as Region) : undefined,
                      })
                    }
                  >
                    <option value="">{dict.ui.wizard.regionOptionalOption}</option>
                    {REGIONS.map((reg) => (
                      <option key={reg} value={reg}>
                        {dict.labels.regions[reg]}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="field-group">
                <label htmlFor="pro-key-date" className="field-label">
                  {isPrimary
                    ? dict.ui.wizard.datesPrimaryLabel
                    : dict.ui.wizard.datesInvalidityLabel}
                </label>
                <div className="date-row">
                  <input
                    id="pro-key-date"
                    type="date"
                    className="date-input"
                    value={
                      isPrimary
                        ? (profile.incapacityStartDate ?? '')
                        : (profile.cmiPeriodEndDate ?? '')
                    }
                    onChange={(e) => {
                      const val = e.target.value || undefined;
                      onUpdateProfile(
                        isPrimary ? { incapacityStartDate: val } : { cmiPeriodEndDate: val },
                      );
                    }}
                  />
                  {(isPrimary ? profile.incapacityStartDate : profile.cmiPeriodEndDate) && (
                    <button
                      type="button"
                      className="btn btn-ghost"
                      onClick={() =>
                        onUpdateProfile(
                          isPrimary
                            ? { incapacityStartDate: undefined }
                            : { cmiPeriodEndDate: undefined },
                        )
                      }
                    >
                      {dict.ui.summary.clearDateButton}
                    </button>
                  )}
                </div>
                {showOverYearWarning && (
                  <div className="inline-warning" role="status">
                    {dict.ui.wizard.datesPrimaryOverYearWarning}
                  </div>
                )}
              </div>

              <h3 className="doc-group-heading">{pro.formSectionOptional}</h3>
              <div className="pro-form-grid">
                <div className="field-group">
                  <label htmlFor="pro-cert-end" className="field-label">
                    {dict.ui.summary.currentCertEndLabel}
                  </label>
                  <input
                    id="pro-cert-end"
                    type="date"
                    className="date-input"
                    value={profile.currentCertEndDate ?? ''}
                    onChange={(e) =>
                      onUpdateProfile({ currentCertEndDate: e.target.value || undefined })
                    }
                  />
                </div>
                <div className="field-group">
                  <label htmlFor="pro-convoc" className="field-label">
                    {dict.ui.summary.convocationLabel}
                  </label>
                  <input
                    id="pro-convoc"
                    type="date"
                    className="date-input"
                    value={profile.convocationDate ?? ''}
                    onChange={(e) =>
                      onUpdateProfile({ convocationDate: e.target.value || undefined })
                    }
                  />
                </div>
                <div className="field-group">
                  <label htmlFor="pro-adapted" className="field-label">
                    {dict.ui.summary.adaptedWorkLabel}
                  </label>
                  <input
                    id="pro-adapted"
                    type="date"
                    className="date-input"
                    value={profile.adaptedWorkStartDate ?? ''}
                    onChange={(e) =>
                      onUpdateProfile({ adaptedWorkStartDate: e.target.value || undefined })
                    }
                  />
                </div>
                {profile.contractStatus === 'ended' && (
                  <div className="field-group">
                    <label htmlFor="pro-regional-ref" className="field-label">
                      {dict.ui.summary.regionalReferralLabel}
                    </label>
                    <input
                      id="pro-regional-ref"
                      type="date"
                      className="date-input"
                      value={profile.regionalReferralDate ?? ''}
                      onChange={(e) =>
                        onUpdateProfile({
                          regionalReferralDate: e.target.value || undefined,
                        })
                      }
                    />
                  </div>
                )}
              </div>
            </>
          )}

          <div className="doc-group no-print">
            <button
              type="button"
              className="btn btn-secondary"
              aria-expanded={showProNotes}
              onClick={() => setShowProNotes((prev) => !prev)}
            >
              {showProNotes ? pro.proNotesToggleHide : pro.proNotesToggleShow}
            </button>

            {showProNotes && (
              <div className="pro-notes-grid">
                <div className="pro-note-card">
                  <h4>{pro.gpNotesTitle}</h4>
                  <ul className="about-list">
                    {pro.gpNotes.map((n) => (
                      <li key={n}>{n}</li>
                    ))}
                  </ul>
                </div>
                <div className="pro-note-card">
                  <h4>{pro.socialNotesTitle}</h4>
                  <ul className="about-list">
                    {pro.socialNotes.map((n) => (
                      <li key={n}>{n}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </section>

        {isPrivate && (
          <div className="pro-results-col">
            <ExportBar
              dict={dict}
              profile={{
                ...profile,
                locale,
                stage,
                contractStatus: profile.contractStatus ?? 'active',
                role: 'professional',
              }}
              result={result}
              todayIso={todayIso}
              discreetMode={discreetMode}
              disclaimerAccepted={disclaimerAccepted}
              onToggleDiscreet={onToggleDiscreet}
              onToggleDisclaimer={onToggleDisclaimer}
              onOpenAbout={onOpenAbout}
              role="professional"
            />
            <ProgressiveTimeline
              locale={locale}
              dict={dict}
              milestones={result.milestones}
              todayIso={todayIso}
              mode="full"
              onSelectMilestone={onSelectMilestone}
            />
            <Reat2Notice
              locale={locale}
              dict={dict}
              items={result.reat2PendingItems}
            />
          </div>
        )}
      </div>
    </div>
  );
}
