import { diffCalendarDays, isValidIsoDate } from '../../domain/dateCalc';
import type { Translations } from '../../i18n/types';
import type {
  CompanySize,
  ContractStatus,
  IncapacityStage,
  Region,
  UserProfile,
  UserRole,
  WorkerCategory,
} from '../../rules/types';

export type WizardStep = 'stage' | 'workerCategory' | 'contract' | 'dates';

interface QuestionWizardProps {
  dict: Translations;
  role: UserRole;
  profile: UserProfile;
  step: WizardStep;
  todayIso: string;
  onUpdateProfile: (patch: Partial<UserProfile>) => void;
  onBack: () => void;
  onNext: (nextStep: WizardStep | 'summary') => void;
}

const STAGES: IncapacityStage[] = ['primary_year_1', 'invalidity_over_1y'];
const WORKER_CATEGORIES: WorkerCategory[] = ['blue_collar', 'white_collar'];
const CONTRACT_STATUSES: ContractStatus[] = ['active', 'ended'];
const COMPANY_SIZES: CompanySize[] = ['20_or_more', 'under_20', 'unknown'];
const REGIONS: Region[] = ['wallonia', 'brussels', 'flanders', 'german_community'];

export function QuestionWizard({
  dict,
  role,
  profile,
  step,
  todayIso,
  onUpdateProfile,
  onBack,
  onNext,
}: QuestionWizardProps) {
  const totalSteps = profile.stage === 'invalidity_over_1y' ? 4 : 5;
  const currentStepNum = (() => {
    if (step === 'stage') return 2;
    if (step === 'workerCategory') return 3;
    if (step === 'contract') return profile.stage === 'invalidity_over_1y' ? 3 : 4;
    return totalSteps;
  })();

  const stepLabel = dict.ui.stepProgress
    .replace('{current}', String(currentStepNum))
    .replace('{total}', String(totalSteps));

  if (step === 'stage') {
    return (
      <section className="card" aria-labelledby="wizard-stage-title">
        <p className="step-kicker">{stepLabel}</p>
        <h2 id="wizard-stage-title" className="step-title">
          {role === 'caregiver' ? dict.ui.caregiver.stageTitle : dict.ui.wizard.stageTitle}
        </h2>
        <p className="step-helper">{dict.ui.wizard.stageHelper}</p>
        <div className="choice-list">
          {STAGES.map((stage) => (
            <button
              key={stage}
              type="button"
              className={profile.stage === stage ? 'choice-btn is-selected' : 'choice-btn'}
              onClick={() => {
                if (stage === 'invalidity_over_1y') {
                  onUpdateProfile({
                    stage,
                    workerCategory: undefined,
                    incapacityStartDate: undefined,
                  });
                  onNext('contract');
                } else {
                  onUpdateProfile({
                    stage,
                    cmiPeriodEndDate: undefined,
                  });
                  onNext('workerCategory');
                }
              }}
            >
              <span className="choice-title">{dict.labels.stages[stage]}</span>
              <span className="choice-desc">{dict.ui.wizard.stageDescriptions[stage]}</span>
            </button>
          ))}
        </div>
        <div className="btn-row">
          <button type="button" className="btn btn-secondary" onClick={onBack}>
            {dict.ui.backButton}
          </button>
        </div>
      </section>
    );
  }

  if (step === 'workerCategory') {
    return (
      <section className="card" aria-labelledby="wizard-cat-title">
        <p className="step-kicker">{stepLabel}</p>
        <h2 id="wizard-cat-title" className="step-title">
          {role === 'caregiver'
            ? dict.ui.caregiver.workerCategoryTitle
            : dict.ui.wizard.workerCategoryTitle}
        </h2>
        <p className="step-helper">{dict.ui.wizard.workerCategoryHelper}</p>
        <div className="choice-list">
          {WORKER_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={
                profile.workerCategory === cat ? 'choice-btn is-selected' : 'choice-btn'
              }
              onClick={() => {
                onUpdateProfile({ workerCategory: cat });
                onNext('contract');
              }}
            >
              <span className="choice-title">{dict.labels.workerCategories[cat]}</span>
              <span className="choice-desc">{dict.ui.wizard.workerCategoryDescriptions[cat]}</span>
            </button>
          ))}
        </div>
        <div className="btn-row">
          <button type="button" className="btn btn-secondary" onClick={onBack}>
            {dict.ui.backButton}
          </button>
        </div>
      </section>
    );
  }

  if (step === 'contract') {
    return (
      <section className="card" aria-labelledby="wizard-contract-title">
        <p className="step-kicker">{stepLabel}</p>
        <h2 id="wizard-contract-title" className="step-title">
          {role === 'caregiver' ? dict.ui.caregiver.contractTitle : dict.ui.wizard.contractTitle}
        </h2>
        <p className="step-helper">{dict.ui.wizard.contractHelper}</p>

        <div className="choice-list">
          {CONTRACT_STATUSES.map((cs) => (
            <button
              key={cs}
              type="button"
              className={profile.contractStatus === cs ? 'choice-btn is-selected' : 'choice-btn'}
              onClick={() => {
                if (cs === 'ended') {
                  onUpdateProfile({ contractStatus: cs, companySize: undefined });
                } else {
                  onUpdateProfile({ contractStatus: cs, regionalReferralDate: undefined });
                }
              }}
            >
              <span className="choice-title">{dict.labels.contractStatuses[cs]}</span>
              <span className="choice-desc">{dict.ui.wizard.contractDescriptions[cs]}</span>
            </button>
          ))}
        </div>

        {profile.contractStatus === 'active' && profile.stage === 'primary_year_1' && (
          <div className="modal-section">
            <h3 className="field-label">
              {role === 'caregiver'
                ? dict.ui.caregiver.companySizeTitle
                : dict.ui.wizard.companySizeTitle}
            </h3>
            <p className="step-helper">{dict.ui.wizard.companySizeHelper}</p>
            <div className="field-group">
              <select
                aria-label={dict.ui.wizard.companySizeTitle}
                className="select-input"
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
          </div>
        )}

        {profile.contractStatus === 'ended' && (
          <div className="modal-section">
            <h3 className="field-label">
              {role === 'caregiver' ? dict.ui.caregiver.regionTitle : dict.ui.wizard.regionTitle}
            </h3>
            <p className="step-helper">{dict.ui.wizard.regionHelper}</p>
            <div className="field-group">
              <select
                aria-label={dict.ui.wizard.regionTitle}
                className="select-input"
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
        )}

        <div className="btn-row">
          <button type="button" className="btn btn-secondary" onClick={onBack}>
            {dict.ui.backButton}
          </button>
          <button
            type="button"
            className="btn btn-primary"
            disabled={!profile.contractStatus}
            onClick={() => onNext('dates')}
          >
            {dict.ui.nextButton}
          </button>
        </div>
      </section>
    );
  }

  // step === 'dates'
  const isPrimary = profile.stage === 'primary_year_1';
  const showOverYearWarning =
    isPrimary &&
    profile.incapacityStartDate &&
    isValidIsoDate(profile.incapacityStartDate) &&
    diffCalendarDays(profile.incapacityStartDate, todayIso) > 365;

  return (
    <section className="card" aria-labelledby="wizard-dates-title">
      <p className="step-kicker">{stepLabel}</p>
      <h2 id="wizard-dates-title" className="step-title">
        {isPrimary
          ? role === 'caregiver'
            ? dict.ui.caregiver.datesPrimaryTitle
            : dict.ui.wizard.datesPrimaryTitle
          : role === 'caregiver'
            ? dict.ui.caregiver.datesInvalidityTitle
            : dict.ui.wizard.datesInvalidityTitle}
      </h2>
      <p className="step-helper">
        {isPrimary ? dict.ui.wizard.datesPrimaryHelper : dict.ui.wizard.datesInvalidityHelper}
      </p>

      <div className="field-group">
        <label htmlFor="key-date-input" className="field-label">
          {isPrimary ? dict.ui.wizard.datesPrimaryLabel : dict.ui.wizard.datesInvalidityLabel}
        </label>
        <div className="date-row">
          <input
            id="key-date-input"
            type="date"
            className="date-input"
            value={
              isPrimary
                ? (profile.incapacityStartDate ?? '')
                : (profile.cmiPeriodEndDate ?? '')
            }
            onChange={(e) => {
              const val = e.target.value || undefined;
              if (isPrimary) {
                onUpdateProfile({ incapacityStartDate: val });
              } else {
                onUpdateProfile({ cmiPeriodEndDate: val });
              }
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
      </div>

      {showOverYearWarning && (
        <div className="inline-warning" role="status">
          {dict.ui.wizard.datesPrimaryOverYearWarning}
        </div>
      )}

      <div className="btn-row">
        <button type="button" className="btn btn-secondary" onClick={onBack}>
          {dict.ui.backButton}
        </button>
        <button type="button" className="btn btn-primary" onClick={() => onNext('summary')}>
          {dict.ui.finishButton}
        </button>
        {!(isPrimary ? profile.incapacityStartDate : profile.cmiPeriodEndDate) && (
          <button type="button" className="btn btn-ghost" onClick={() => onNext('summary')}>
            {isPrimary ? dict.ui.wizard.datesPrimarySkip : dict.ui.wizard.datesInvaliditySkip}
          </button>
        )}
      </div>
    </section>
  );
}
