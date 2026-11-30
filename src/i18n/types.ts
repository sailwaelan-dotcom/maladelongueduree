import type {
  CompanySize,
  ContractStatus,
  EmploymentStatus,
  IncapacityStage,
  Region,
  UrgencyLevel,
  UserRole,
  WorkerCategory,
} from '../rules/types';

export interface MilestoneCopy {
  title: string;
  discreetTitle: string;
  summary: string;
  sanctionSummary: string;
  legalBasis: string;
  actionChecklist: string[];
  greyZoneNote?: string;
}

export interface Translations {
  meta: {
    siteName: string;
    tagline: string;
    verifiedLabel: string;
    disclaimer: string;
    preValidationBanner: string;
    softExpiryBanner: string;
    hardExpiryBanner: string;
  };
  labels: {
    statuses: Record<EmploymentStatus, string>;
    workerCategories: Record<WorkerCategory, string>;
    stages: Record<IncapacityStage, string>;
    contractStatuses: Record<ContractStatus, string>;
    companySizes: Record<CompanySize, string>;
    regions: Record<Region, string>;
    urgencies: Record<UrgencyLevel, string>;
    pastBadge: string;
    upcomingBadge: string;
    onEventBadge: string;
  };
  outOfScope: {
    self_employed: { reason: string };
    civil_servant_medex: { reason: string };
    work_accident_occupational_disease: { reason: string };
    unemployed_from_start: { reason: string };
  };
  milestones: {
    'M-R01-DECL': MilestoneCopy;
    'M-G08-INFO-SHEET': MilestoneCopy;
    'M-R04-CERT-CAP': MilestoneCopy;
    'M-R04-CERT-RENEW': MilestoneCopy;
    'M-R02-RELAPSE': MilestoneCopy;
    'M-R12-W8-POTENTIAL': MilestoneCopy;
    'M-R06-W10-QUEST': MilestoneCopy;
    'M-R07-M4-EVAL': MilestoneCopy;
    'M-R08-M6-COORD': MilestoneCopy;
    'M-R12-M6-REINT': MilestoneCopy;
    'M-R12-M6-FMM': MilestoneCopy;
    'M-R07-M7-EVAL': MilestoneCopy;
    'M-R07-M11-INV-PREP': MilestoneCopy;
    'M-R11-M12-INV-START': MilestoneCopy;
    'M-G05-INV-CERT': MilestoneCopy;
    'M-R11-CMI-RENEW': MilestoneCopy;
    'M-R11-CMI-END': MilestoneCopy;
    'M-R11-CMI-GENERAL': MilestoneCopy;
    'M-R10-CMI-CONTROL': MilestoneCopy;
    'M-R10-CONVOC': MilestoneCopy;
    'M-R09-REGIONAL': MilestoneCopy;
    'M-R13-ADAPTED-DEADLINE': MilestoneCopy;
    'M-R13-ADAPTED-INFO': MilestoneCopy;
    'M-R14-RETURN-APPEAL': MilestoneCopy;
    'M-R15-TRAVEL': MilestoneCopy;
    'M-R05-DMG': MilestoneCopy;
    'M-R16-FONDS-REAT': MilestoneCopy;
  };
  reat2: {
    sectionTitle: string;
    sectionNotice: string;
    items: Array<{
      id: string;
      title: string;
      summary: string;
    }>;
  };
  exports: {
    ics: {
      calendarName: string;
      discreetCalendarName: string;
      filename: string;
      discreetFilename: string;
      discreetDescription: string;
      sanctionLabel: string;
      legalBasisLabel: string;
      actionsLabel: string;
      sourcesLabel: string;
      alarmDescription: string;
      discreetAlarmDescription: string;
    };
    pdf: {
      title: string;
      subtitle: string;
      roleNoteCaregiver: string;
      roleNoteProfessional: string;
      caregiverBoxTitle: string;
      caregiverBoxItems: string[];
      filename: string;
      discreetFilename: string;
      preValidationWarning: string;
      softExpiryWarning: string;
      missingWorkerCategoryWarning: string;
      disclaimerBox: string;
      consentAttestationStamp: Record<UserRole, string>;
      profileSectionTitle: string;
      profileStatusLabel: string;
      profileCategoryLabel: string;
      profileStageLabel: string;
      profileContractLabel: string;
      profileCompanySizeLabel: string;
      profileRegionLabel: string;
      profileStartDateLabel: string;
      profileCmiEndDateLabel: string;
      profileCertEndLabel: string;
      profileConvocationLabel: string;
      profileAdaptedWorkLabel: string;
      profileRegionalReferralLabel: string;
      datedSectionTitle: string;
      pendingSectionTitle: string;
      permanentSectionTitle: string;
      reat2SectionTitle: string;
      noDatedMilestones: string;
      dateLabel: string;
      windowLabel: string;
      actionsLabel: string;
      sanctionLabel: string;
      legalBasisLabel: string;
      sourcesLabel: string;
      footerBrand: string;
      generatedOnLabel: string;
      verifiedOnLabel: string;
      pageLabel: string;
    };
  };
  seo: {
    title: string;
    description: string;
    aboutTitle: string;
    aboutDescription: string;
    ogLocale: string;
  };
  ui: {
    skipToContent: string;
    privacyBadge: string;
    languageSwitcherLabel: string;
    resetButton: string;
    stepProgress: string;
    backButton: string;
    nextButton: string;
    finishButton: string;
    editAnswersButton: string;
    statusStep: {
      title: string;
      helper: string;
      descriptions: Record<EmploymentStatus, string>;
      outOfScopeHeading: string;
      outOfScopeSourcesLabel: string;
      outOfScopeBackButton: string;
      externalLinkNote: string;
    };
    wizard: {
      stageTitle: string;
      stageHelper: string;
      stageDescriptions: Record<IncapacityStage, string>;
      workerCategoryTitle: string;
      workerCategoryHelper: string;
      workerCategoryDescriptions: Record<WorkerCategory, string>;
      contractTitle: string;
      contractHelper: string;
      contractDescriptions: Record<ContractStatus, string>;
      companySizeTitle: string;
      companySizeHelper: string;
      regionTitle: string;
      regionHelper: string;
      regionOptionalOption: string;
      datesPrimaryTitle: string;
      datesPrimaryHelper: string;
      datesPrimaryLabel: string;
      datesPrimarySkip: string;
      datesPrimaryOverYearWarning: string;
      datesInvalidityTitle: string;
      datesInvalidityHelper: string;
      datesInvalidityLabel: string;
      datesInvaliditySkip: string;
    };
    summary: {
      title: string;
      subtitle: string;
      profileSummaryLabel: string;
      optionalDatesToggle: string;
      optionalDatesHelper: string;
      currentCertEndLabel: string;
      convocationLabel: string;
      adaptedWorkLabel: string;
      regionalReferralLabel: string;
      clearDateButton: string;
    };
    timeline: {
      previewTitle: string;
      fullTitle: string;
      mobileDrawerShow: string;
      mobileDrawerHide: string;
      emptyBeforeStage: string;
      clickHint: string;
      datedSection: string;
      pendingSection: string;
      permanentSection: string;
      pendingBadge: string;
      ongoingBadge: string;
      windowRange: string;
      windowFrom: string;
    };
    modal: {
      closeButton: string;
      checklistTitle: string;
      sanctionTitle: string;
      greyZoneTitle: string;
      legalBasisTitle: string;
      sourcesTitle: string;
      addSingleIcsButton: string;
      singleIcsPastNote: string;
      singleIcsConsentLockedNote: string;
      singleIcsExpiredNote: string;
    };
    exportBar: {
      title: string;
      helper: string;
      consentGate: {
        title: string;
        lockedBadge: string;
        unlockedBadge: string;
        summaryPoints: string[];
        readFullClauseLink: string;
        checkboxLabel: string;
        lockedActionHint: string;
        printLockedMessage: string;
        printAcceptedStamp: Record<UserRole, string>;
        printExpiredMessage: string;
      };
      expiredLockNotice: string;
      pdfButton: string;
      pdfDescription: string;
      icsButton: string;
      icsDescription: string;
      icsDisabledNote: string;
      discreetLabel: string;
      discreetHelper: string;
      printButton: string;
    };
    reat2: {
      toggleShow: string;
      toggleHide: string;
    };
    roleSelector: {
      title: string;
      helper: string;
      options: Record<UserRole, { label: string; desc: string }>;
    };
    prepNotice: {
      titlePatient: string;
      titleCaregiver: string;
      items: string[];
      reassuranceNote: string;
    };
    caregiver: {
      statusTitle: string;
      statusHelper: string;
      stageTitle: string;
      workerCategoryTitle: string;
      contractTitle: string;
      companySizeTitle: string;
      regionTitle: string;
      datesPrimaryTitle: string;
      datesInvalidityTitle: string;
      summaryTitle: string;
      summarySubtitle: string;
      pdfButton: string;
      tipsTitle: string;
      tipsItems: string[];
    };
    professional: {
      title: string;
      subtitle: string;
      gdprBadge: string;
      resetPatientButton: string;
      workerCategoryRequiredWarning: string;
      formSectionCore: string;
      formSectionOptional: string;
      statusLabel: string;
      stageLabel: string;
      workerCategoryLabel: string;
      contractLabel: string;
      companySizeLabel: string;
      regionLabel: string;
      selectPlaceholder: string;
      pdfHandoutButton: string;
      printHandoutButton: string;
      proNotesToggleShow: string;
      proNotesToggleHide: string;
      gpNotesTitle: string;
      gpNotes: string[];
      socialNotesTitle: string;
      socialNotes: string[];
    };
    about: {
      navLabel: string;
      footerLinkLabel: string;
      backToToolButton: string;
      title: string;
      subtitle: string;
      lastVerifiedBadge: string;
      asOfCard: {
        title: string;
        asOfLabel: string;
        softReviewLabel: string;
        hardExpireLabel: string;
        versionLabel: string;
        releaseModeLabel: string;
        releaseModeBetaValue: string;
        releaseModePublicValue: string;
        activeRulesLabel: string;
        pendingRulesLabel: string;
        pendingRulesDisabledValue: string;
        validationLabel: string;
      };
      publisherAndPrivacy: {
        title: string;
        publisherLabel: string;
        publisherValue: string;
        contactLabel: string;
        contactValue: string;
        hostingLabel: string;
        hostingValue: string;
        gdprTitle: string;
        gdprPoints: string[];
      };
      encoding: {
        title: string;
        intro: string;
        algorithmTitle: string;
        algorithmPoints: string[];
        tableTitle: string;
        columns: {
          id: string;
          rule: string;
          encoding: string;
          sanction: string;
          status: string;
        };
        statusInForce: string;
        statusPendingMb: string;
        encodedRules: Array<{
          id: string;
          rule: string;
          encoding: string;
          sanction: string;
        }>;
        pendingFooterNote: string;
      };
      disclaimerTitle: string;
      disclaimerIntro: string;
      disclaimerPoints: string[];
      methodologyTitle: string;
      scopeSummary: string;
      reatDistinction: string;
      validationStatusPendingNote: string;
      validationStatusValidatedNote: string;
      greyZonesTitle: string;
      greyZones: Array<{
        code: string;
        summary: string;
      }>;
      sourcesTitle: string;
      sourcesIntro: string;
      verifiedDateLabel: string;
      sourceGroups: {
        legislation: string;
        inamiAndEmployment: string;
        regionalServices: string;
        outOfScope: string;
      };
    };
    footer: {
      privacyReminder: string;
    };
  };
}
