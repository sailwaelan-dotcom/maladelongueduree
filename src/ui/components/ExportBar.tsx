import {
  downloadIcsFile,
  generateIcs,
  getExportableIcsMilestones,
} from '../../exports/ics';
import { downloadPdfReport, generatePdfReport } from '../../exports/pdf';
import type { Translations } from '../../i18n/types';
import { isRulesetHardExpired } from '../../rules/registry';
import type { TimelineResult, UserProfile, UserRole } from '../../rules/types';

interface ExportBarProps {
  dict: Translations;
  profile: UserProfile;
  result: TimelineResult;
  todayIso: string;
  discreetMode: boolean;
  disclaimerAccepted: boolean;
  role?: UserRole;
  onToggleDiscreet: (next: boolean) => void;
  onToggleDisclaimer: (next: boolean) => void;
  onOpenAbout: () => void;
}

export function ExportBar({
  dict,
  profile,
  result,
  todayIso,
  discreetMode,
  disclaimerAccepted,
  role = 'patient',
  onToggleDiscreet,
  onToggleDisclaimer,
  onOpenAbout,
}: ExportBarProps) {
  const exportableIcs = getExportableIcsMilestones(result.milestones, { todayIso });
  const gate = dict.ui.exportBar.consentGate;
  const isExpired = isRulesetHardExpired(todayIso);
  const canExport = disclaimerAccepted && !isExpired;
  const showMissingCategoryWarning =
    role === 'professional' &&
    profile.stage === 'primary_year_1' &&
    !profile.workerCategory;

  const handleDownloadPdf = () => {
    if (!canExport) return;
    const bytes = generatePdfReport(result, profile, todayIso, {
      disclaimerAccepted: true,
    });
    const filename = discreetMode
      ? dict.exports.pdf.discreetFilename
      : dict.exports.pdf.filename;
    downloadPdfReport(bytes, filename);
  };

  const handleDownloadIcs = () => {
    if (!canExport || exportableIcs.length === 0) return;
    const ics = generateIcs(result.milestones, {
      locale: profile.locale,
      discreetMode,
      todayIso,
      disclaimerAccepted: true,
    });
    const filename = discreetMode
      ? dict.exports.ics.discreetFilename
      : dict.exports.ics.filename;
    downloadIcsFile(ics, filename);
  };

  const handlePrint = () => {
    if (!canExport) return;
    window.print();
  };

  return (
    <section className="card export-bar-card" aria-labelledby="export-bar-title">
      <h2 id="export-bar-title" className="timeline-heading">
        {dict.ui.exportBar.title}
      </h2>
      <p className="step-helper">{dict.ui.exportBar.helper}</p>

      <div
        className={disclaimerAccepted ? 'consent-gate-box is-unlocked' : 'consent-gate-box'}
        role="region"
        aria-labelledby="consent-gate-title"
      >
        <div className="consent-gate-header">
          <h3 id="consent-gate-title" className="consent-gate-title">
            {gate.title}
          </h3>
          <span
            className={
              disclaimerAccepted
                ? 'status-pill-active'
                : 'status-pill-locked'
            }
          >
            {disclaimerAccepted ? gate.unlockedBadge : gate.lockedBadge}
          </span>
        </div>

        <ul className="about-list">
          {gate.summaryPoints.map((pt) => (
            <li key={pt}>{pt}</li>
          ))}
        </ul>

        <p className="consent-about-link">
          <button type="button" className="btn btn-ghost" onClick={onOpenAbout}>
            {gate.readFullClauseLink}
          </button>
        </p>

        <label className="checkbox-row consent-checkbox-row" htmlFor="disclaimer-consent-checkbox">
          <input
            id="disclaimer-consent-checkbox"
            type="checkbox"
            required
            disabled={isExpired}
            checked={disclaimerAccepted}
            onChange={(e) => onToggleDisclaimer(e.target.checked)}
          />
          <span>
            <strong>{gate.checkboxLabel}</strong>
          </span>
        </label>
      </div>

      {isExpired && (
        <p className="inline-warning" role="alert">
          {dict.ui.exportBar.expiredLockNotice}
        </p>
      )}

      {!isExpired && !disclaimerAccepted && (
        <p className="inline-warning" role="status">
          {gate.lockedActionHint}
        </p>
      )}

      {showMissingCategoryWarning && (
        <p className="inline-warning" role="status">
          {dict.ui.professional.workerCategoryRequiredWarning}
        </p>
      )}

      <div className="export-grid">
        <div className="export-option">
          <div>
            <button
              type="button"
              className="btn btn-primary"
              disabled={!canExport}
              onClick={handleDownloadPdf}
            >
              {role === 'professional'
                ? dict.ui.professional.pdfHandoutButton
                : role === 'caregiver'
                  ? dict.ui.caregiver.pdfButton
                  : dict.ui.exportBar.pdfButton}
            </button>
          </div>
          <p>{dict.ui.exportBar.pdfDescription}</p>
          <div>
            <button
              type="button"
              className="btn btn-secondary"
              disabled={!canExport}
              onClick={handlePrint}
            >
              {role === 'professional'
                ? dict.ui.professional.printHandoutButton
                : dict.ui.exportBar.printButton}
            </button>
          </div>
        </div>

        <div className="export-option">
          <div>
            <button
              type="button"
              className="btn btn-primary"
              disabled={!canExport || exportableIcs.length === 0}
              onClick={handleDownloadIcs}
            >
              {dict.ui.exportBar.icsButton.replace(
                '{count}',
                String(exportableIcs.length),
              )}
            </button>
          </div>
          {exportableIcs.length === 0 ? (
            <p>{dict.ui.exportBar.icsDisabledNote}</p>
          ) : (
            <p>{dict.ui.exportBar.icsDescription}</p>
          )}
        </div>
      </div>

      <label className="checkbox-row">
        <input
          type="checkbox"
          checked={discreetMode}
          onChange={(e) => onToggleDiscreet(e.target.checked)}
        />
        <span>
          <strong>{dict.ui.exportBar.discreetLabel}</strong>
          <span className="checkbox-helper">
            <br />
            {dict.ui.exportBar.discreetHelper}
          </span>
        </span>
      </label>
    </section>
  );
}
