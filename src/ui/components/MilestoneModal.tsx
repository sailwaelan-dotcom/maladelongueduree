import { useEffect, useRef } from 'react';
import { formatDateDisplay } from '../../domain/dateCalc';
import {
  downloadIcsFile,
  generateIcs,
  resolveIcsEventDate,
} from '../../exports/ics';
import type { Translations } from '../../i18n/types';
import { isRulesetHardExpired } from '../../rules/registry';
import type { Locale, TimelineMilestone } from '../../rules/types';

interface MilestoneModalProps {
  locale: Locale;
  dict: Translations;
  milestone: TimelineMilestone;
  todayIso: string;
  discreetMode: boolean;
  disclaimerAccepted: boolean;
  onClose: () => void;
}

export function MilestoneModal({
  locale,
  dict,
  milestone,
  todayIso,
  discreetMode,
  disclaimerAccepted,
  onClose,
}: MilestoneModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      previouslyFocused?.focus();
    };
  }, [onClose]);

  const exportableDate = resolveIcsEventDate(milestone, todayIso);
  const isExpired = isRulesetHardExpired(todayIso);

  const handleSingleIcs = () => {
    if (!exportableDate || !disclaimerAccepted || isExpired) return;
    const ics = generateIcs([milestone], {
      locale,
      discreetMode,
      todayIso,
      disclaimerAccepted: true,
      singleMilestoneId: milestone.id,
    });
    const baseName = discreetMode
      ? dict.exports.ics.discreetFilename
      : `${milestone.ruleId.toLowerCase()}-${dict.exports.ics.filename}`;
    downloadIcsFile(ics, baseName);
  };

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className="modal-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="milestone-modal-title"
      >
        <div className="modal-header">
          <div>
            <div className="milestone-badges">
              <span className={`badge badge-${milestone.urgency}`}>
                {dict.labels.urgencies[milestone.urgency]}
              </span>
              <span className="badge badge-date">{milestone.ruleId}</span>
              {milestone.dueDate && (
                <span className="badge badge-date">
                  {formatDateDisplay(milestone.dueDate, locale)}
                </span>
              )}
              {!milestone.dueDate && milestone.windowStart && milestone.windowEnd && (
                <span className="badge badge-date">
                  {dict.ui.timeline.windowRange
                    .replace('{start}', formatDateDisplay(milestone.windowStart, locale))
                    .replace('{end}', formatDateDisplay(milestone.windowEnd, locale))}
                </span>
              )}
              {!milestone.dueDate && milestone.windowStart && !milestone.windowEnd && (
                <span className="badge badge-date">
                  {dict.ui.timeline.windowFrom.replace(
                    '{start}',
                    formatDateDisplay(milestone.windowStart, locale),
                  )}
                </span>
              )}
            </div>
            <h3 id="milestone-modal-title" className="modal-title">
              {milestone.title}
            </h3>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            className="btn btn-secondary"
            onClick={onClose}
          >
            {dict.ui.modal.closeButton}
          </button>
        </div>

        <p>{milestone.summary}</p>

        {milestone.actionChecklist.length > 0 && (
          <div className="modal-section">
            <h4>{dict.ui.modal.checklistTitle}</h4>
            <ul className="source-links-list">
              {milestone.actionChecklist.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="modal-section sanction-callout">
          <h4>{dict.ui.modal.sanctionTitle}</h4>
          <p>{milestone.sanctionSummary}</p>
        </div>

        {milestone.greyZoneNote && (
          <div className="modal-section greyzone-callout">
            <h4>{dict.ui.modal.greyZoneTitle}</h4>
            <p>{milestone.greyZoneNote}</p>
          </div>
        )}

        <div className="modal-section">
          <h4>{dict.ui.modal.legalBasisTitle}</h4>
          <p>{milestone.legalBasis}</p>
        </div>

        {milestone.sources.length > 0 && (
          <div className="modal-section">
            <h4>{dict.ui.modal.sourcesTitle}</h4>
            <ul className="source-links-list">
              {milestone.sources.map((src) => {
                const url = locale === 'nl' && src.urlNl ? src.urlNl : src.urlFr;
                const label = locale === 'nl' ? src.labelNl : src.labelFr;
                return (
                  <li key={`${src.labelFr}-${url}`}>
                    <a href={url} target="_blank" rel="noopener noreferrer">
                      {label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        )}

        <div className="btn-row">
          {exportableDate ? (
            <>
              <button
                type="button"
                className="btn btn-primary"
                disabled={!disclaimerAccepted || isExpired}
                onClick={handleSingleIcs}
              >
                {dict.ui.modal.addSingleIcsButton}
              </button>
              {isExpired ? (
                <p className="choice-desc">{dict.ui.modal.singleIcsExpiredNote}</p>
              ) : (
                !disclaimerAccepted && (
                  <p className="choice-desc">{dict.ui.modal.singleIcsConsentLockedNote}</p>
                )
              )}
            </>
          ) : (
            milestone.isPast && (
              <p className="choice-desc">{dict.ui.modal.singleIcsPastNote}</p>
            )
          )}
        </div>
      </div>
    </div>
  );
}
