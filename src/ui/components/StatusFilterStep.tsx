import type { Translations } from '../../i18n/types';
import type {
  EmploymentStatus,
  Locale,
  OfficialSource,
  UserRole,
} from '../../rules/types';

interface StatusFilterStepProps {
  locale: Locale;
  dict: Translations;
  role: UserRole;
  selectedStatus: EmploymentStatus;
  hasChosenStatus: boolean;
  outOfScopeInfo?: {
    reason: string;
    sources: OfficialSource[];
  };
  onSelectStatus: (status: EmploymentStatus) => void;
  onResetOutOfScope: () => void;
}

const STATUS_OPTIONS: EmploymentStatus[] = [
  'private_employee',
  'self_employed',
  'civil_servant_medex',
  'unemployed_from_start',
  'work_accident_occupational_disease',
];

export function StatusFilterStep({
  locale,
  dict,
  role,
  selectedStatus,
  hasChosenStatus,
  outOfScopeInfo,
  onSelectStatus,
  onResetOutOfScope,
}: StatusFilterStepProps) {
  if (hasChosenStatus && outOfScopeInfo) {
    return (
      <section className="card" aria-labelledby="out-of-scope-title">
        <p className="step-kicker">{dict.labels.statuses[selectedStatus]}</p>
        <h2 id="out-of-scope-title" className="step-title">
          {dict.ui.statusStep.outOfScopeHeading}
        </h2>
        <div className="out-of-scope-box">
          <p>{outOfScopeInfo.reason}</p>
          {outOfScopeInfo.sources.length > 0 && (
            <div>
              <strong>{dict.ui.statusStep.outOfScopeSourcesLabel}</strong>
              <ul className="source-links-list">
                {outOfScopeInfo.sources.map((src) => {
                  const url = locale === 'nl' && src.urlNl ? src.urlNl : src.urlFr;
                  const label = locale === 'nl' ? src.labelNl : src.labelFr;
                  return (
                    <li key={url}>
                      <a href={url} target="_blank" rel="noopener noreferrer">
                        {label}
                      </a>{' '}
                      <span className="choice-desc">({dict.ui.statusStep.externalLinkNote})</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>
        <div className="btn-row">
          <button type="button" className="btn btn-primary" onClick={onResetOutOfScope}>
            {dict.ui.statusStep.outOfScopeBackButton}
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="card" aria-labelledby="q1-title">
      <p className="step-kicker">
        {dict.ui.stepProgress.replace('{current}', '1').replace('{total}', '5')}
      </p>
      <h2 id="q1-title" className="step-title">
        {role === 'caregiver' ? dict.ui.caregiver.statusTitle : dict.ui.statusStep.title}
      </h2>
      <p className="step-helper">
        {role === 'caregiver' ? dict.ui.caregiver.statusHelper : dict.ui.statusStep.helper}
      </p>

      <div className="choice-list">
        {STATUS_OPTIONS.map((status) => (
          <button
            key={status}
            type="button"
            className={
              hasChosenStatus && selectedStatus === status
                ? 'choice-btn is-selected'
                : 'choice-btn'
            }
            onClick={() => onSelectStatus(status)}
          >
            <span className="choice-title">{dict.labels.statuses[status]}</span>
            <span className="choice-desc">{dict.ui.statusStep.descriptions[status]}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
