import {
  addCalendarDays,
  addMonthsClamped,
  computeDeclarationDeadline,
  endOfNthMonthFromStart,
  formatDateDisplay,
  isValidIsoDate,
  monthWindow,
  penultimateMonthWindow,
  previousWorkingDay,
} from '../domain/dateCalc';
import { fr } from '../i18n/fr';
import { nl } from '../i18n/nl';
import type { MilestoneCopy, Translations } from '../i18n/types';
import {
  ENABLE_REAT_II,
  OUT_OF_SCOPE_REDIRECTS,
  REGIONAL_SERVICES,
  RULES_VERIFIED_AT,
  SOURCES,
} from './registry';
import type {
  Locale,
  MilestoneDateType,
  OfficialSource,
  TimelineMilestone,
  TimelineResult,
  UrgencyLevel,
  UserProfile,
} from './types';

type MilestoneId = keyof Translations['milestones'];

function getDict(locale: Locale): Translations {
  return locale === 'nl' ? nl : fr;
}

const URGENCY_RANK: Record<UrgencyLevel, number> = {
  critical: 0,
  important: 1,
  info: 2,
};

function computeIsPast(
  todayIso: string,
  dueDate?: string,
  windowEnd?: string,
  windowStart?: string,
): boolean {
  if (dueDate) {
    return dueDate < todayIso;
  }
  if (windowEnd) {
    return windowEnd < todayIso;
  }
  if (windowStart) {
    return windowStart < todayIso;
  }
  return false;
}

interface BuildMilestoneArgs {
  id: MilestoneId;
  ruleId: string;
  dateType: MilestoneDateType;
  urgency: UrgencyLevel;
  sources: OfficialSource[];
  dict: Translations;
  todayIso: string;
  dueDate?: string;
  windowStart?: string;
  windowEnd?: string;
  isDatePending?: boolean;
  icsAlarmsDaysBefore?: number[];
  summaryOverride?: string;
}

function buildMilestone(args: BuildMilestoneArgs): TimelineMilestone {
  const copy: MilestoneCopy = args.dict.milestones[args.id];
  return {
    id: args.id,
    ruleId: args.ruleId,
    dateType: args.dateType,
    dueDate: args.dueDate,
    windowStart: args.windowStart,
    windowEnd: args.windowEnd,
    isPast: computeIsPast(
      args.todayIso,
      args.dueDate,
      args.windowEnd,
      args.windowStart,
    ),
    isDatePending: args.isDatePending,
    urgency: args.urgency,
    title: copy.title,
    discreetTitle: copy.discreetTitle,
    summary: args.summaryOverride ?? copy.summary,
    sanctionSummary: copy.sanctionSummary,
    legalBasis: copy.legalBasis,
    actionChecklist: [...copy.actionChecklist],
    sources: args.sources,
    greyZoneNote: copy.greyZoneNote,
    icsAlarmsDaysBefore: args.icsAlarmsDaysBefore,
  };
}

function appendPendingCategoryNote(
  baseSummary: string,
  locale: Locale,
  workerCategory?: UserProfile['workerCategory'],
  hasStartDate?: boolean,
): string {
  if (!workerCategory) {
    if (hasStartDate) {
      return locale === 'nl'
        ? `${baseSummary} Kies uw statuut (arbeider: 14 kalenderdagen, bediende: 28 kalenderdagen) om uw wettelijke aangiftedatum te berekenen.`
        : `${baseSummary} Sélectionnez votre catégorie (ouvrier : 14 jours civils, employé : 28 jours civils) pour calculer votre date limite légale de déclaration.`;
    }
    return baseSummary;
  }
  if (locale === 'nl') {
    const catNote =
      workerCategory === 'blue_collar'
        ? ' Uw selectie (arbeider): wettelijke termijn van 14 kalenderdagen vanaf dag 1.'
        : ' Uw selectie (bediende): wettelijke termijn van 28 kalenderdagen vanaf dag 1.';
    return `${baseSummary}${catNote}`;
  }
  const catNote =
    workerCategory === 'blue_collar'
      ? ' Votre sélection (ouvrier) : délai légal de 14 jours civils à compter du 1er jour.'
      : ' Votre sélection (employé) : délai légal de 28 jours civils à compter du 1er jour.';
  return `${baseSummary}${catNote}`;
}

function appendRegionalReferralNote(
  baseSummary: string,
  locale: Locale,
  registrationDeadline: string,
  proofDeadline: string,
): string {
  const regStr = formatDateDisplay(registrationDeadline, locale);
  const proofStr = formatDateDisplay(proofDeadline, locale);
  if (locale === 'nl') {
    return `${baseSummary} Indicatieve raming op basis van uw invoer (+14 dagen voor inschrijving: ${regStr} ; +7 dagen voor overdracht van het bewijs aan het ziekenfonds: ${proofStr}). Deze datums zijn ondergeschikt aan de exacte termijn ("délai communiqué de 14 jours" / meegedeelde termijn van 14 dagen) in de aangetekende brief van uw ziekenfonds (weerlegbaar vermoeden voor het bewijs binnen +7 dagen).`;
  }
  return `${baseSummary} Estimation indicative d’après votre saisie (+14 jours pour l’inscription : ${regStr} ; +7 jours pour la transmission de la preuve à la mutualité : ${proofStr}). Ces dates sont subordonnées au « délai communiqué de 14 jours » figurant dans la lettre recommandée de votre mutualité (présomption réfragable pour la preuve dans les +7 jours).`;
}

function appendDeclarationShiftNote(
  baseSummary: string,
  locale: Locale,
  rawDeadline: string,
  legalDeadline: string,
  shifted: boolean,
): string {
  const legalStr = formatDateDisplay(legalDeadline, locale);
  const rawStr = formatDateDisplay(rawDeadline, locale);
  if (locale === 'nl') {
    const shiftInfo = shifted
      ? ` Oorspronkelijke datum (${rawStr}) valt op een weekend/feestdag en wordt verschoven naar ${legalStr}.`
      : ` Wettelijke uiterste datum: ${legalStr}.`;
    return `${baseSummary}${shiftInfo} Het attest moet uiterlijk op ${legalStr} door uw arts worden ondertekend; bij verzending per post geldt een tolerantie van 5 werkdagen voor de poststempel (zaterdag inbegrepen in de sociale zekerheid, wet van 26/12/2022).`;
  }
  const shiftInfo = shifted
    ? ` Date brute (${rawStr}) tombant un week-end/jour férié, reportée au ${legalStr}.`
    : ` Date limite légale : ${legalStr}.`;
  return `${baseSummary}${shiftInfo} Le certificat doit être signé par votre médecin au plus tard le ${legalStr} ; en cas d’envoi postal, une tolérance de 5 jours ouvrables s’applique pour le cachet de la poste (samedi compris en sécurité sociale, loi du 26/12/2022).`;
}

export function computeTimeline(
  profile: UserProfile,
  todayIso: string,
): TimelineResult {
  const dict = getDict(profile.locale);

  if (profile.status !== 'private_employee') {
    const outScopeKey = profile.status;
    return {
      inScope: false,
      redirectInfo: {
        reason: dict.outOfScope[outScopeKey].reason,
        sources: OUT_OF_SCOPE_REDIRECTS[outScopeKey],
      },
      milestones: [],
      reat2PendingItems: [],
      verifiedAt: RULES_VERIFIED_AT,
    };
  }

  const stage = profile.stage;
  if (!stage) {
    return {
      inScope: true,
      milestones: [],
      reat2PendingItems: ENABLE_REAT_II ? [] : dict.reat2.items,
      verifiedAt: RULES_VERIFIED_AT,
    };
  }

  const milestones: TimelineMilestone[] = [];
  const contractStatus = profile.contractStatus;
  const startIso =
    profile.incapacityStartDate && isValidIsoDate(profile.incapacityStartDate)
      ? profile.incapacityStartDate
      : undefined;

  if (stage === 'primary_year_1') {
    const decl =
      startIso && profile.workerCategory
        ? computeDeclarationDeadline(startIso, profile.workerCategory)
        : undefined;

    milestones.push(
      buildMilestone({
        id: 'M-R01-DECL',
        ruleId: 'R-01',
        dateType: 'exact_deadline',
        dueDate: decl?.legalDeadline,
        isDatePending: !decl,
        urgency: 'critical',
        sources: [
          SOURCES.declarer,
          SOURCES.multEmediattCitoyen,
          SOURCES.reglement1997Pdf,
          SOURCES.loi20221226,
        ],
        dict,
        todayIso,
        icsAlarmsDaysBefore: decl ? [7, 2] : undefined,
        summaryOverride: decl
          ? appendDeclarationShiftNote(
              dict.milestones['M-R01-DECL'].summary,
              profile.locale,
              decl.rawDeadline,
              decl.legalDeadline,
              decl.shifted,
            )
          : appendPendingCategoryNote(
              dict.milestones['M-R01-DECL'].summary,
              profile.locale,
              profile.workerCategory,
              Boolean(startIso),
            ),
      }),
    );

    milestones.push(
      buildMilestone({
        id: 'M-G08-INFO-SHEET',
        ruleId: 'R-01',
        dateType: 'on_event',
        urgency: 'critical',
        sources: [SOURCES.declarer],
        dict,
        todayIso,
      }),
    );

    milestones.push(
      buildMilestone({
        id: 'M-R04-CERT-CAP',
        ruleId: 'R-04',
        dateType: 'recurring_rule',
        urgency: 'important',
        sources: [SOURCES.certificats3Mois, SOURCES.multEmediattPro],
        dict,
        todayIso,
      }),
    );

    milestones.push(
      buildMilestone({
        id: 'M-R02-RELAPSE',
        ruleId: 'R-02',
        dateType: 'on_event',
        urgency: 'important',
        sources: [SOURCES.declarer, SOURCES.loi20251219],
        dict,
        todayIso,
      }),
    );

    if (contractStatus !== 'ended') {
      milestones.push(
        buildMilestone({
          id: 'M-R12-W8-POTENTIAL',
          ruleId: 'R-12',
          dateType: 'window_start',
          windowStart: startIso ? addCalendarDays(startIso, 56) : undefined,
          isDatePending: !startIso,
          urgency: 'important',
          sources: [SOURCES.reintegration30, SOURCES.ar20251217],
          dict,
          todayIso,
          icsAlarmsDaysBefore: startIso ? [7] : undefined,
        }),
      );
    }

    const q10Start = startIso ? addCalendarDays(startIso, 70) : undefined;
    const q10End = startIso ? addCalendarDays(startIso, 84) : undefined;
    milestones.push(
      buildMilestone({
        id: 'M-R06-W10-QUEST',
        ruleId: 'R-06',
        dateType: 'window_start',
        windowStart: q10Start,
        windowEnd: q10End,
        isDatePending: !startIso,
        urgency: 'critical',
        sources: [SOURCES.routeA, SOURCES.ar19960703, SOURCES.ar20260903],
        dict,
        todayIso,
        icsAlarmsDaysBefore: startIso ? [10, 3] : undefined,
      }),
    );

    const m4End = startIso ? endOfNthMonthFromStart(startIso, 4) : undefined;
    milestones.push(
      buildMilestone({
        id: 'M-R07-M4-EVAL',
        ruleId: 'R-07',
        dateType: 'window_end',
        dueDate: m4End,
        isDatePending: !startIso,
        urgency: 'critical',
        sources: [
          SOURCES.ar19960703,
          SOURCES.ar20260123,
          SOURCES.webinaireReat2026,
        ],
        dict,
        todayIso,
        icsAlarmsDaysBefore: startIso ? [14, 3] : undefined,
      }),
    );

    const m6End = startIso ? endOfNthMonthFromStart(startIso, 6) : undefined;
    milestones.push(
      buildMilestone({
        id: 'M-R08-M6-COORD',
        ruleId: 'R-08',
        dateType: 'window_end',
        dueDate: m6End,
        isDatePending: !startIso,
        urgency: 'important',
        sources: [
          SOURCES.loi20251219,
          SOURCES.ar20260123,
          SOURCES.webinaireReat2026,
          SOURCES.coordinateurReat,
        ],
        dict,
        todayIso,
        icsAlarmsDaysBefore: startIso ? [14, 3] : undefined,
      }),
    );

    if (contractStatus !== 'ended') {
      if (profile.companySize !== 'under_20' && (!startIso || startIso >= '2026-01-01')) {
        milestones.push(
          buildMilestone({
            id: 'M-R12-M6-REINT',
            ruleId: 'R-12',
            dateType: 'window_end',
            dueDate: m6End,
            isDatePending: !startIso,
            urgency: 'important',
            sources: [
              SOURCES.loi20251219,
              SOURCES.ar20251217,
              SOURCES.reintegration30,
            ],
            dict,
            todayIso,
            icsAlarmsDaysBefore: startIso ? [14] : undefined,
          }),
        );
      }

      milestones.push(
        buildMilestone({
          id: 'M-R12-M6-FMM',
          ruleId: 'R-12',
          dateType: 'window_start',
          windowStart: startIso ? addMonthsClamped(startIso, 6) : undefined,
          isDatePending: !startIso,
          urgency: 'info',
          sources: [SOURCES.loi20251219, SOURCES.ar20251217, SOURCES.fondsReat],
          dict,
          todayIso,
          icsAlarmsDaysBefore: startIso ? [7] : undefined,
        }),
      );
    }

    const m7Win = startIso ? monthWindow(startIso, 7) : undefined;
    milestones.push(
      buildMilestone({
        id: 'M-R07-M7-EVAL',
        ruleId: 'R-07',
        dateType: 'window_start',
        windowStart: m7Win?.start,
        windowEnd: m7Win?.end,
        isDatePending: !startIso,
        urgency: 'important',
        sources: [SOURCES.ar19960703, SOURCES.controleMedical],
        dict,
        todayIso,
        icsAlarmsDaysBefore: startIso ? [7] : undefined,
      }),
    );

    const m11Win = startIso ? monthWindow(startIso, 11) : undefined;
    milestones.push(
      buildMilestone({
        id: 'M-R07-M11-INV-PREP',
        ruleId: 'R-07',
        dateType: 'window_start',
        windowStart: m11Win?.start,
        windowEnd: m11Win?.end,
        isDatePending: !startIso,
        urgency: 'important',
        sources: [SOURCES.ar19960703, SOURCES.calculerIndemnite],
        dict,
        todayIso,
        icsAlarmsDaysBefore: startIso ? [14, 3] : undefined,
      }),
    );

    milestones.push(
      buildMilestone({
        id: 'M-R11-M12-INV-START',
        ruleId: 'R-11',
        dateType: 'exact_deadline',
        dueDate: startIso ? addMonthsClamped(startIso, 12) : undefined,
        isDatePending: !startIso,
        urgency: 'important',
        sources: [SOURCES.calculerIndemnite, SOURCES.declarer],
        dict,
        todayIso,
        icsAlarmsDaysBefore: startIso ? [14, 3] : undefined,
      }),
    );
  }

  if (stage === 'invalidity_over_1y') {
    // G-05 : pas de rappel trimestriel automatique en invalidité reconnue par le CMI
    milestones.push(
      buildMilestone({
        id: 'M-G05-INV-CERT',
        ruleId: 'R-04',
        dateType: 'recurring_rule',
        urgency: 'important',
        sources: [SOURCES.certificats3Mois, SOURCES.ar19960703],
        dict,
        todayIso,
      }),
    );

    if (profile.cmiPeriodEndDate && isValidIsoDate(profile.cmiPeriodEndDate)) {
      const penWin = penultimateMonthWindow(profile.cmiPeriodEndDate);
      milestones.push(
        buildMilestone({
          id: 'M-R11-CMI-RENEW',
          ruleId: 'R-11',
          dateType: 'window_start',
          windowStart: penWin.start,
          windowEnd: penWin.end,
          urgency: 'critical',
          sources: [SOURCES.ar19960703, SOURCES.controleMedical],
          dict,
          todayIso,
          icsAlarmsDaysBefore: [14, 3],
        }),
      );

      milestones.push(
        buildMilestone({
          id: 'M-R11-CMI-END',
          ruleId: 'R-11',
          dateType: 'exact_deadline',
          dueDate: profile.cmiPeriodEndDate,
          urgency: 'critical',
          sources: [SOURCES.ar19960703, SOURCES.finIncapacite],
          dict,
          todayIso,
          icsAlarmsDaysBefore: [30, 7],
        }),
      );
    } else {
      milestones.push(
        buildMilestone({
          id: 'M-R11-CMI-GENERAL',
          ruleId: 'R-11',
          dateType: 'recurring_rule',
          urgency: 'important',
          sources: [SOURCES.ar19960703, SOURCES.ar20260903, SOURCES.calculerIndemnite],
          dict,
          todayIso,
        }),
      );
    }

    milestones.push(
      buildMilestone({
        id: 'M-R10-CMI-CONTROL',
        ruleId: 'R-10',
        dateType: 'on_event',
        urgency: 'critical',
        sources: [SOURCES.controleMedical],
        dict,
        todayIso,
      }),
    );
  }

  // Fonds ReAT : accessible après > 1 an d'incapacité OU après rupture pour force majeure médicale (fin de contrat)
  if (stage === 'invalidity_over_1y' || contractStatus === 'ended') {
    milestones.push(
      buildMilestone({
        id: 'M-R16-FONDS-REAT',
        ruleId: 'R-16',
        dateType: 'on_event',
        urgency: 'info',
        sources: [SOURCES.fondsReat, SOURCES.loi20251219],
        dict,
        todayIso,
      }),
    );
  }

  // Jalons transversaux optionnels / contractuels
  if (contractStatus === 'ended') {
    const regionalSources: OfficialSource[] = [
      SOURCES.ar20260406,
      SOURCES.loi20260222,
      SOURCES.webinaireReat2026,
    ];
    if (profile.region) {
      regionalSources.push(REGIONAL_SERVICES[profile.region]);
    } else {
      regionalSources.push(
        REGIONAL_SERVICES.wallonia,
        REGIONAL_SERVICES.brussels,
        REGIONAL_SERVICES.flanders,
        REGIONAL_SERVICES.german_community,
      );
    }

    const referralDeadline =
      profile.regionalReferralDate && isValidIsoDate(profile.regionalReferralDate)
        ? addCalendarDays(profile.regionalReferralDate, 14)
        : undefined;
    const proofDeadline = referralDeadline
      ? addCalendarDays(referralDeadline, 7)
      : undefined;

    milestones.push(
      buildMilestone({
        id: 'M-R09-REGIONAL',
        ruleId: 'R-09',
        dateType: referralDeadline ? 'exact_deadline' : 'on_event',
        dueDate: referralDeadline,
        urgency: 'critical',
        sources: regionalSources,
        dict,
        todayIso,
        icsAlarmsDaysBefore: referralDeadline ? [7, 2] : undefined,
        summaryOverride:
          referralDeadline && proofDeadline
            ? appendRegionalReferralNote(
                dict.milestones['M-R09-REGIONAL'].summary,
                profile.locale,
                referralDeadline,
                proofDeadline,
              )
            : undefined,
      }),
    );
  }

  if (profile.currentCertEndDate && isValidIsoDate(profile.currentCertEndDate)) {
    milestones.push(
      buildMilestone({
        id: 'M-R04-CERT-RENEW',
        ruleId: 'R-04',
        dateType: 'exact_deadline',
        dueDate: profile.currentCertEndDate,
        urgency: 'critical',
        sources: [SOURCES.certificats3Mois, SOURCES.multEmediattCitoyen],
        dict,
        todayIso,
        icsAlarmsDaysBefore: [14, 3],
      }),
    );
  }

  if (profile.convocationDate && isValidIsoDate(profile.convocationDate)) {
    milestones.push(
      buildMilestone({
        id: 'M-R10-CONVOC',
        ruleId: 'R-10',
        dateType: 'exact_deadline',
        dueDate: profile.convocationDate,
        urgency: 'critical',
        sources: [
          SOURCES.controleMedical,
          SOURCES.ar20260123,
          SOURCES.webinaireReat2026,
        ],
        dict,
        todayIso,
        icsAlarmsDaysBefore: [7, 1],
      }),
    );
  }

  if (profile.adaptedWorkStartDate && isValidIsoDate(profile.adaptedWorkStartDate)) {
    milestones.push(
      buildMilestone({
        id: 'M-R13-ADAPTED-DEADLINE',
        ruleId: 'R-13',
        dateType: 'exact_deadline',
        dueDate: previousWorkingDay(profile.adaptedWorkStartDate),
        urgency: 'critical',
        sources: [SOURCES.travailAdapte, SOURCES.ar19960703],
        dict,
        todayIso,
        icsAlarmsDaysBefore: [3, 1],
      }),
    );
  } else if (stage) {
    milestones.push(
      buildMilestone({
        id: 'M-R13-ADAPTED-INFO',
        ruleId: 'R-13',
        dateType: 'on_event',
        urgency: 'info',
        sources: [SOURCES.travailAdapte, SOURCES.loi20251219],
        dict,
        todayIso,
      }),
    );
  }

  if (stage) {
    milestones.push(
      buildMilestone({
        id: 'M-R14-RETURN-APPEAL',
        ruleId: 'R-14',
        dateType: 'on_event',
        urgency: 'info',
        sources: [SOURCES.repriseSpontanee, SOURCES.finIncapacite],
        dict,
        todayIso,
      }),
    );

    milestones.push(
      buildMilestone({
        id: 'M-R15-TRAVEL',
        ruleId: 'R-15',
        dateType: 'on_event',
        urgency: 'info',
        sources: [SOURCES.controleMedical, SOURCES.vacancesEee],
        dict,
        todayIso,
      }),
    );

    milestones.push(
      buildMilestone({
        id: 'M-R05-DMG',
        ruleId: 'R-05',
        dateType: 'recurring_rule',
        urgency: 'info',
        sources: [SOURCES.dmg],
        dict,
        todayIso,
      }),
    );
  }

  // Tri : jalons datés chronologiques d'abord, puis jalons chronologiques en attente de date (ordre d'insertion), puis règles permanentes / sur événement par urgence
  const indexed = milestones.map((m, index) => ({ m, index }));
  indexed.sort((a, b) => {
    const dateA = a.m.dueDate ?? a.m.windowStart;
    const dateB = b.m.dueDate ?? b.m.windowStart;
    if (dateA && dateB) {
      if (dateA !== dateB) {
        return dateA < dateB ? -1 : 1;
      }
      const rankDiff = URGENCY_RANK[a.m.urgency] - URGENCY_RANK[b.m.urgency];
      return rankDiff !== 0 ? rankDiff : a.index - b.index;
    }
    if (dateA && !dateB) return -1;
    if (!dateA && dateB) return 1;

    if (a.m.isDatePending && !b.m.isDatePending) return -1;
    if (!a.m.isDatePending && b.m.isDatePending) return 1;
    if (a.m.isDatePending && b.m.isDatePending) {
      return a.index - b.index;
    }

    const rankDiff = URGENCY_RANK[a.m.urgency] - URGENCY_RANK[b.m.urgency];
    return rankDiff !== 0 ? rankDiff : a.index - b.index;
  });

  return {
    inScope: true,
    milestones: indexed.map((item) => item.m),
    reat2PendingItems: ENABLE_REAT_II ? [] : dict.reat2.items,
    verifiedAt: RULES_VERIFIED_AT,
  };
}
