import { useEffect, useMemo, useState } from 'react';
import { formatDateDisplay, getLocalTodayIso, isValidIsoDate } from '../domain/dateCalc';
import { fr } from '../i18n/fr';
import { nl } from '../i18n/nl';
import { computeTimeline } from '../rules/engine';
import { isRulesetHardExpired, RULES_VERIFIED_AT } from '../rules/registry';
import type {
  EmploymentStatus,
  Locale,
  TimelineMilestone,
  UserProfile,
  UserRole,
} from '../rules/types';
import { AboutSection } from './components/AboutSection';
import { CaregiverTipsBox } from './components/CaregiverTipsBox';
import { ExportBar } from './components/ExportBar';
import { MilestoneModal } from './components/MilestoneModal';
import { PrepChecklistNotice } from './components/PrepChecklistNotice';
import { ProfessionalWorkspace } from './components/ProfessionalWorkspace';
import { ProgressiveTimeline } from './components/ProgressiveTimeline';
import { QuestionWizard, type WizardStep } from './components/QuestionWizard';
import { Reat2Notice } from './components/Reat2Notice';
import { RoleSelector } from './components/RoleSelector';
import { StatusFilterStep } from './components/StatusFilterStep';
import { ValidationBanner } from './components/ValidationBanner';

export type AppView = 'tool' | 'about';

export interface AppProps {
  initialLocale: Locale;
  initialView?: AppView;
}

type AppStep = 'status' | WizardStep | 'summary';

function getRoutePath(locale: Locale, view: AppView): string {
  if (view === 'about') {
    return locale === 'nl' ? '/nl/over/' : '/fr/a-propos/';
  }
  return locale === 'nl' ? '/nl/' : '/fr/';
}

function getDocumentTitle(locale: Locale, view: AppView): string {
  const dict = locale === 'nl' ? nl : fr;
  return view === 'about' ? dict.seo.aboutTitle : dict.seo.title;
}

function createInitialProfile(locale: Locale): UserProfile {
  return {
    locale,
    role: 'patient',
    status: 'private_employee',
  };
}

export function App({ initialLocale, initialView = 'tool' }: AppProps) {
  const [locale, setLocale] = useState<Locale>(initialLocale);
  const [view, setView] = useState<AppView>(initialView);
  const [profile, setProfile] = useState<UserProfile>(() =>
    createInitialProfile(initialLocale),
  );
  const [hasChosenStatus, setHasChosenStatus] = useState(false);
  const [step, setStep] = useState<AppStep>('status');
  const [todayIso, setTodayIso] = useState<string>(RULES_VERIFIED_AT);
  const [discreetMode, setDiscreetMode] = useState(true);
  const [disclaimerAccepted, setDisclaimerAccepted] = useState(false);
  const [showOptionalDates, setShowOptionalDates] = useState(false);
  const [selectedMilestoneId, setSelectedMilestoneId] = useState<string | null>(
    null,
  );

  useEffect(() => {
    setTodayIso(getLocalTodayIso());
  }, []);

  const dict = locale === 'nl' ? nl : fr;

  const result = useMemo(
    () => computeTimeline({ ...profile, locale }, todayIso),
    [profile, locale, todayIso],
  );

  const selectedMilestone: TimelineMilestone | undefined = useMemo(
    () => result.milestones.find((m) => m.id === selectedMilestoneId),
    [result.milestones, selectedMilestoneId],
  );

  const syncBrowserRoute = (nextLocale: Locale, nextView: AppView) => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = nextLocale;
      document.title = getDocumentTitle(nextLocale, nextView);
    }
    if (
      typeof window !== 'undefined' &&
      window.location.protocol.startsWith('http')
    ) {
      window.history.replaceState(null, '', getRoutePath(nextLocale, nextView));
    }
  };

  const handleLocaleSwitch = (nextLocale: Locale) => {
    if (nextLocale === locale) return;
    setLocale(nextLocale);
    setProfile((prev) => ({ ...prev, locale: nextLocale }));
    syncBrowserRoute(nextLocale, view);
  };

  const handleViewSwitch = (nextView: AppView) => {
    setView(nextView);
    syncBrowserRoute(locale, nextView);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleReset = () => {
    setProfile(createInitialProfile(locale));
    setHasChosenStatus(false);
    setStep('status');
    setView('tool');
    setDisclaimerAccepted(false);
    setShowOptionalDates(false);
    setSelectedMilestoneId(null);
    syncBrowserRoute(locale, 'tool');
  };

  const handleUpdateProfile = (patch: Partial<UserProfile>) => {
    setProfile((prev) => ({ ...prev, ...patch }));
  };

  const role: UserRole = profile.role ?? 'patient';

  const handleSelectRole = (nextRole: UserRole) => {
    setProfile((prev) => {
      if (nextRole === 'professional' && prev.status === 'private_employee') {
        return {
          ...prev,
          role: nextRole,
          stage: prev.stage ?? 'primary_year_1',
          contractStatus: prev.contractStatus ?? 'active',
        };
      }
      return {
        ...prev,
        role: nextRole,
      };
    });
  };

  const handleResetProPatient = () => {
    setProfile({
      locale,
      role: 'professional',
      status: 'private_employee',
      stage: 'primary_year_1',
      contractStatus: 'active',
    });
    setDisclaimerAccepted(false);
    setSelectedMilestoneId(null);
  };

  const handleSelectStatus = (status: EmploymentStatus) => {
    setHasChosenStatus(true);
    setProfile((prev) => ({ locale, role: prev.role ?? 'patient', status }));
    if (status === 'private_employee') {
      setStep('stage');
    } else {
      setStep('status');
    }
  };

  const handleWizardBack = () => {
    if (step === 'stage') {
      setStep('status');
      return;
    }
    if (step === 'workerCategory') {
      setStep('stage');
      return;
    }
    if (step === 'contract') {
      setStep(
        profile.stage === 'invalidity_over_1y' ? 'stage' : 'workerCategory',
      );
      return;
    }
    if (step === 'dates') {
      setStep('contract');
    }
  };

  const profileChips: string[] = [];
  if (profile.stage) {
    profileChips.push(dict.labels.stages[profile.stage]);
  }
  if (profile.workerCategory) {
    profileChips.push(dict.labels.workerCategories[profile.workerCategory]);
  }
  if (profile.contractStatus) {
    profileChips.push(dict.labels.contractStatuses[profile.contractStatus]);
  }
  if (profile.companySize) {
    profileChips.push(dict.labels.companySizes[profile.companySize]);
  }
  if (profile.region) {
    profileChips.push(dict.labels.regions[profile.region]);
  }
  const colon = locale === 'fr' ? ' : ' : ': ';
  if (profile.incapacityStartDate && isValidIsoDate(profile.incapacityStartDate)) {
    profileChips.push(
      `${dict.exports.pdf.profileStartDateLabel}${colon}${formatDateDisplay(profile.incapacityStartDate, locale)}`,
    );
  }
  if (profile.cmiPeriodEndDate && isValidIsoDate(profile.cmiPeriodEndDate)) {
    profileChips.push(
      `${dict.exports.pdf.profileCmiEndDateLabel}${colon}${formatDateDisplay(profile.cmiPeriodEndDate, locale)}`,
    );
  }

  const isRulesetExpired = isRulesetHardExpired(todayIso);
  const rootClasses = ['app-shell'];
  if (isRulesetExpired) {
    rootClasses.push('is-ruleset-expired');
  } else if (view === 'tool' && !disclaimerAccepted) {
    rootClasses.push('is-disclaimer-locked');
  }

  return (
    <div className={rootClasses.join(' ')}>
      <a href="#main-content" className="skip-link">
        {dict.ui.skipToContent}
      </a>

      <header className="site-header">
        <div className="header-inner">
          <div className="brand-block">
            <h1 className="brand-title">{dict.meta.siteName}</h1>
            <p className="brand-tagline">{dict.meta.tagline}</p>
          </div>

          <div className="header-actions">
            <span className="privacy-pill">{dict.ui.privacyBadge}</span>

            <a
              href={getRoutePath(locale, 'about')}
              className={
                view === 'about'
                  ? 'header-link-btn is-active no-print'
                  : 'header-link-btn no-print'
              }
              aria-current={view === 'about' ? 'page' : undefined}
              onClick={(e) => {
                e.preventDefault();
                handleViewSwitch(view === 'about' ? 'tool' : 'about');
              }}
            >
              {dict.ui.about.navLabel}
            </a>

            {hasChosenStatus && (
              <button
                type="button"
                className="btn btn-secondary no-print"
                onClick={handleReset}
              >
                {dict.ui.resetButton}
              </button>
            )}

            <nav
              className="lang-switcher"
              aria-label={dict.ui.languageSwitcherLabel}
            >
              <button
                type="button"
                className={locale === 'fr' ? 'lang-btn is-active' : 'lang-btn'}
                aria-current={locale === 'fr' ? 'page' : undefined}
                onClick={() => handleLocaleSwitch('fr')}
              >
                FR
              </button>
              <button
                type="button"
                className={locale === 'nl' ? 'lang-btn is-active' : 'lang-btn'}
                aria-current={locale === 'nl' ? 'page' : undefined}
                onClick={() => handleLocaleSwitch('nl')}
              >
                NL
              </button>
            </nav>
          </div>
        </div>
      </header>

      <ValidationBanner locale={locale} dict={dict} todayIso={todayIso} />

      <main id="main-content" className="main-container">
        {view === 'about' ? (
          <AboutSection
            locale={locale}
            dict={dict}
            onBackToTool={() => handleViewSwitch('tool')}
          />
        ) : (
          <>
            <RoleSelector
              dict={dict}
              role={role}
              compact={step !== 'status' && role !== 'professional'}
              onSelectRole={handleSelectRole}
            />

            {role === 'professional' ? (
              <ProfessionalWorkspace
                locale={locale}
                dict={dict}
                profile={{ ...profile, locale }}
                result={result}
                todayIso={todayIso}
                discreetMode={discreetMode}
                disclaimerAccepted={disclaimerAccepted}
                onToggleDiscreet={setDiscreetMode}
                onToggleDisclaimer={setDisclaimerAccepted}
                onOpenAbout={() => handleViewSwitch('about')}
                onUpdateProfile={handleUpdateProfile}
                onSelectMilestone={(m) => setSelectedMilestoneId(m.id)}
                onResetPatient={handleResetProPatient}
              />
            ) : (
              <>
                {step === 'status' && (
                  <>
                    {!hasChosenStatus && (
                      <PrepChecklistNotice dict={dict} role={role} />
                    )}
                    <StatusFilterStep
                      locale={locale}
                      dict={dict}
                      role={role}
                      selectedStatus={profile.status}
                      hasChosenStatus={hasChosenStatus}
                      outOfScopeInfo={result.redirectInfo}
                      onSelectStatus={handleSelectStatus}
                      onResetOutOfScope={handleReset}
                    />
                  </>
                )}

                {step !== 'status' && step !== 'summary' && (
                  <div className="wizard-layout">
                    <QuestionWizard
                      dict={dict}
                      role={role}
                      profile={profile}
                      step={step}
                      todayIso={todayIso}
                      onUpdateProfile={handleUpdateProfile}
                      onBack={handleWizardBack}
                      onNext={(next) => setStep(next)}
                    />
                    <ProgressiveTimeline
                      locale={locale}
                      dict={dict}
                      milestones={result.milestones}
                      todayIso={todayIso}
                      mode="preview"
                      onSelectMilestone={(m) => setSelectedMilestoneId(m.id)}
                    />
                  </div>
                )}

                {step === 'summary' && (
                  <div className="summary-layout">
                    <section className="card" aria-labelledby="summary-title">
                      <h2 id="summary-title" className="step-title">
                        {role === 'caregiver'
                          ? dict.ui.caregiver.summaryTitle
                          : dict.ui.summary.title}
                      </h2>
                      <p className="step-helper">
                        {role === 'caregiver'
                          ? dict.ui.caregiver.summarySubtitle
                          : dict.ui.summary.subtitle}
                      </p>

              <p className="field-label">{dict.ui.summary.profileSummaryLabel}</p>
              <div className="profile-chips">
                {profileChips.map((chip) => (
                  <span key={chip} className="profile-chip">
                    {chip}
                  </span>
                ))}
              </div>

              <div className="btn-row no-print">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setStep('dates')}
                >
                  {dict.ui.editAnswersButton}
                </button>
                <button
                  type="button"
                  className="btn btn-ghost"
                  aria-expanded={showOptionalDates}
                  onClick={() => setShowOptionalDates((prev) => !prev)}
                >
                  {dict.ui.summary.optionalDatesToggle}
                </button>
              </div>

              {showOptionalDates && (
                <div className="optional-dates-panel no-print">
                  <div className="field-group">
                    <label htmlFor="opt-cert-end" className="field-label">
                      {dict.ui.summary.currentCertEndLabel}
                    </label>
                    <div className="date-row">
                      <input
                        id="opt-cert-end"
                        type="date"
                        className="date-input"
                        value={profile.currentCertEndDate ?? ''}
                        onChange={(e) =>
                          handleUpdateProfile({
                            currentCertEndDate: e.target.value || undefined,
                          })
                        }
                      />
                      {profile.currentCertEndDate && (
                        <button
                          type="button"
                          className="btn btn-ghost"
                          onClick={() =>
                            handleUpdateProfile({ currentCertEndDate: undefined })
                          }
                        >
                          {dict.ui.summary.clearDateButton}
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="field-group">
                    <label htmlFor="opt-convoc" className="field-label">
                      {dict.ui.summary.convocationLabel}
                    </label>
                    <div className="date-row">
                      <input
                        id="opt-convoc"
                        type="date"
                        className="date-input"
                        value={profile.convocationDate ?? ''}
                        onChange={(e) =>
                          handleUpdateProfile({
                            convocationDate: e.target.value || undefined,
                          })
                        }
                      />
                      {profile.convocationDate && (
                        <button
                          type="button"
                          className="btn btn-ghost"
                          onClick={() =>
                            handleUpdateProfile({ convocationDate: undefined })
                          }
                        >
                          {dict.ui.summary.clearDateButton}
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="field-group">
                    <label htmlFor="opt-adapted" className="field-label">
                      {dict.ui.summary.adaptedWorkLabel}
                    </label>
                    <div className="date-row">
                      <input
                        id="opt-adapted"
                        type="date"
                        className="date-input"
                        value={profile.adaptedWorkStartDate ?? ''}
                        onChange={(e) =>
                          handleUpdateProfile({
                            adaptedWorkStartDate: e.target.value || undefined,
                          })
                        }
                      />
                      {profile.adaptedWorkStartDate && (
                        <button
                          type="button"
                          className="btn btn-ghost"
                          onClick={() =>
                            handleUpdateProfile({
                              adaptedWorkStartDate: undefined,
                            })
                          }
                        >
                          {dict.ui.summary.clearDateButton}
                        </button>
                      )}
                    </div>
                  </div>

                  {profile.contractStatus === 'ended' && (
                    <div className="field-group">
                      <label htmlFor="opt-regional" className="field-label">
                        {dict.ui.summary.regionalReferralLabel}
                      </label>
                      <div className="date-row">
                        <input
                          id="opt-regional"
                          type="date"
                          className="date-input"
                          value={profile.regionalReferralDate ?? ''}
                          onChange={(e) =>
                            handleUpdateProfile({
                              regionalReferralDate: e.target.value || undefined,
                            })
                          }
                        />
                        {profile.regionalReferralDate && (
                          <button
                            type="button"
                            className="btn btn-ghost"
                            onClick={() =>
                              handleUpdateProfile({
                                regionalReferralDate: undefined,
                              })
                            }
                          >
                            {dict.ui.summary.clearDateButton}
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </section>

                    {role === 'caregiver' && <CaregiverTipsBox dict={dict} />}

                    <ExportBar
                      dict={dict}
                      profile={{ ...profile, locale }}
                      result={result}
                      todayIso={todayIso}
                      discreetMode={discreetMode}
                      disclaimerAccepted={disclaimerAccepted}
                      role={role}
                      onToggleDiscreet={setDiscreetMode}
                      onToggleDisclaimer={setDisclaimerAccepted}
                      onOpenAbout={() => handleViewSwitch('about')}
                    />

                    <ProgressiveTimeline
                      locale={locale}
                      dict={dict}
                      milestones={result.milestones}
                      todayIso={todayIso}
                      mode="full"
                      onSelectMilestone={(m) => setSelectedMilestoneId(m.id)}
                    />

                    <Reat2Notice
                      locale={locale}
                      dict={dict}
                      items={result.reat2PendingItems}
                    />
                  </div>
                )}
              </>
            )}
          </>
        )}
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <p>{dict.meta.disclaimer}</p>
          <p>
            {dict.ui.footer.privacyReminder} · {dict.meta.verifiedLabel} (
            <code>as_of: {RULES_VERIFIED_AT}</code>)
          </p>
          <p className="footer-link-row no-print">
            <a
              href={getRoutePath(locale, 'about')}
              onClick={(e) => {
                e.preventDefault();
                handleViewSwitch('about');
              }}
            >
              {dict.ui.about.footerLinkLabel}
            </a>
          </p>
        </div>
      </footer>

      <div className="print-locked-notice" aria-hidden="true">
        {dict.ui.exportBar.consentGate.printLockedMessage}
      </div>
      <div className="print-expired-notice" aria-hidden="true">
        {dict.ui.exportBar.consentGate.printExpiredMessage}
      </div>
      {disclaimerAccepted && !isRulesetExpired && (
        <div className="print-only print-consent-stamp">
          {dict.ui.exportBar.consentGate.printAcceptedStamp[role].replace(
            '{date}',
            formatDateDisplay(todayIso, locale),
          )}
        </div>
      )}

      {selectedMilestone && (
        <MilestoneModal
          locale={locale}
          dict={dict}
          milestone={selectedMilestone}
          todayIso={todayIso}
          discreetMode={discreetMode}
          disclaimerAccepted={disclaimerAccepted}
          onClose={() => setSelectedMilestoneId(null)}
        />
      )}
    </div>
  );
}
