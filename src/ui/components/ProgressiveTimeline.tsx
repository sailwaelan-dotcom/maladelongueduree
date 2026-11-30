import { useState } from 'react';
import { formatDateDisplay } from '../../domain/dateCalc';
import type { Translations } from '../../i18n/types';
import type { Locale, TimelineMilestone } from '../../rules/types';

interface ProgressiveTimelineProps {
  locale: Locale;
  dict: Translations;
  milestones: TimelineMilestone[];
  todayIso: string;
  mode: 'preview' | 'full';
  onSelectMilestone: (milestone: TimelineMilestone) => void;
}

function formatDateBadge(
  m: TimelineMilestone,
  locale: Locale,
  dict: Translations,
): string | undefined {
  if (m.dueDate) {
    return formatDateDisplay(m.dueDate, locale);
  }
  if (m.windowStart && m.windowEnd) {
    return dict.ui.timeline.windowRange
      .replace('{start}', formatDateDisplay(m.windowStart, locale))
      .replace('{end}', formatDateDisplay(m.windowEnd, locale));
  }
  if (m.windowStart) {
    return dict.ui.timeline.windowFrom.replace(
      '{start}',
      formatDateDisplay(m.windowStart, locale),
    );
  }
  if (m.isDatePending) {
    return dict.ui.timeline.pendingBadge;
  }
  return undefined;
}

export function ProgressiveTimeline({
  locale,
  dict,
  milestones,
  todayIso,
  mode,
  onSelectMilestone,
}: ProgressiveTimelineProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const dated = milestones.filter((m) => Boolean(m.dueDate ?? m.windowStart));
  const pending = milestones.filter(
    (m) => !m.dueDate && !m.windowStart && m.isDatePending,
  );
  const permanent = milestones.filter(
    (m) => !m.dueDate && !m.windowStart && !m.isDatePending,
  );

  const renderGroup = (title: string, items: TimelineMilestone[]) => {
    if (items.length === 0) return null;
    return (
      <div className="timeline-group">
        <h3 className="timeline-group-title">{title}</h3>
        <div className="milestone-list">
          {items.map((m) => {
            const dateBadge = formatDateBadge(m, locale, dict);
            const isOngoing =
              !m.isPast &&
              Boolean(m.windowStart && m.windowEnd && m.windowStart < todayIso && m.windowEnd >= todayIso);

            return (
              <button
                key={m.id}
                type="button"
                className={`milestone-card urgency-${m.urgency}${m.isPast ? ' is-past' : ''}`}
                onClick={() => onSelectMilestone(m)}
              >
                <div className="milestone-badges">
                  <span className={`badge badge-${m.urgency}`}>
                    {dict.labels.urgencies[m.urgency]}
                  </span>
                  {dateBadge && <span className="badge badge-date">{dateBadge}</span>}
                  {m.isPast ? (
                    <span className="badge badge-past">{dict.labels.pastBadge}</span>
                  ) : isOngoing ? (
                    <span className="badge badge-info">{dict.ui.timeline.ongoingBadge}</span>
                  ) : !m.dueDate && !m.windowStart && !m.isDatePending ? (
                    <span className="badge badge-date">{dict.labels.onEventBadge}</span>
                  ) : null}
                </div>
                <span className="milestone-title">{m.title}</span>
                <span className="milestone-preview">{m.summary}</span>

                <div className="print-only">
                  <p>
                    <strong>{dict.ui.modal.checklistTitle}:</strong>{' '}
                    {m.actionChecklist.join(' • ')}
                  </p>
                  <p>
                    <strong>{dict.ui.modal.sanctionTitle}:</strong> {m.sanctionSummary}
                  </p>
                  <p>
                    <strong>{dict.ui.modal.legalBasisTitle}:</strong> {m.legalBasis}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  const content =
    milestones.length === 0 ? (
      <p className="timeline-hint">{dict.ui.timeline.emptyBeforeStage}</p>
    ) : (
      <>
        <p className="timeline-hint no-print">{dict.ui.timeline.clickHint}</p>
        {renderGroup(dict.ui.timeline.datedSection, dated)}
        {renderGroup(dict.ui.timeline.pendingSection, pending)}
        {renderGroup(dict.ui.timeline.permanentSection, permanent)}
      </>
    );

  return (
    <aside
      className={mode === 'preview' ? 'timeline-panel is-preview' : 'timeline-panel'}
      aria-label={mode === 'preview' ? dict.ui.timeline.previewTitle : dict.ui.timeline.fullTitle}
    >
      {mode === 'preview' && (
        <button
          type="button"
          className="btn btn-secondary mobile-drawer-toggle"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen
            ? dict.ui.timeline.mobileDrawerHide
            : dict.ui.timeline.mobileDrawerShow.replace('{count}', String(milestones.length))}
        </button>
      )}

      <div
        className={
          mode === 'preview' && !mobileOpen
            ? 'timeline-drawer-content is-collapsed-mobile'
            : 'timeline-drawer-content'
        }
      >
        <h2 className="timeline-heading">
          {mode === 'preview' ? dict.ui.timeline.previewTitle : dict.ui.timeline.fullTitle}
        </h2>
        {content}
      </div>
    </aside>
  );
}
