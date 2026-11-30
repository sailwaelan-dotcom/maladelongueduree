import { jsPDF } from 'jspdf';
import { formatDateDisplay, isValidIsoDate } from '../domain/dateCalc';
import { fr } from '../i18n/fr';
import { nl } from '../i18n/nl';
import {
  isRulesetHardExpired,
  isRulesetSoftExpired,
  RULES_VERIFIED_DISPLAY,
  VALIDATION_STATUS,
} from '../rules/registry';
import type { TimelineMilestone, TimelineResult, UserProfile } from '../rules/types';

/**
 * Nettoie les caractères Unicode hors WinAnsi/Type1 Helvetica pour jsPDF
 * afin d'éviter tout glyphe corrompu.
 */
export function sanitizePdfText(input: string): string {
  return input
    .replace(/[\u00A0\u202F]/g, ' ')
    .replace(/→/g, '->')
    .replace(/≥/g, '>=')
    .replace(/≤/g, '<=')
    .replace(/[—–]/g, '-')
    .replace(/€/g, 'EUR')
    .replace(/[«»“”]/g, '"')
    .replace(/[’‘]/g, "'")
    .replace(/•/g, '-')
    .replace(/œ/g, 'oe')
    .replace(/Œ/g, 'OE')
    .replace(/…/g, '...');
}

export interface PdfExportOptions {
  disclaimerAccepted: boolean;
}

export function generatePdfReport(
  result: TimelineResult,
  profile: UserProfile,
  todayIso: string,
  options: PdfExportOptions,
): Uint8Array {
  if (options.disclaimerAccepted !== true) {
    throw new Error('DISCLAIMER_CONSENT_REQUIRED');
  }
  if (isRulesetHardExpired(todayIso)) {
    throw new Error('RULESET_EXPIRED');
  }
  const locale = profile.locale;
  const dict = locale === 'nl' ? nl : fr;
  const pdfLabels = dict.exports.pdf;

  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginX = 16;
  const contentWidth = pageWidth - marginX * 2;
  let y = 18;

  const ensureSpace = (neededMm: number) => {
    if (y + neededMm > pageHeight - 18) {
      doc.addPage();
      y = 18;
    }
  };

  const writeWrapped = (
    text: string,
    options: {
      fontSize?: number;
      bold?: boolean;
      color?: [number, number, number];
      indent?: number;
      lineHeight?: number;
      spaceAfter?: number;
    } = {},
  ) => {
    const fontSize = options.fontSize ?? 10;
    const lineHeight = options.lineHeight ?? fontSize * 0.45;
    const indent = options.indent ?? 0;
    const [r, g, b] = options.color ?? [25, 30, 40];

    doc.setFont('helvetica', options.bold ? 'bold' : 'normal');
    doc.setFontSize(fontSize);
    doc.setTextColor(r, g, b);

    const safe = sanitizePdfText(text);
    const wrapped = doc.splitTextToSize(safe, contentWidth - indent) as string[];
    for (const line of wrapped) {
      ensureSpace(lineHeight + 2);
      doc.text(line, marginX + indent, y);
      y += lineHeight;
    }
    if (options.spaceAfter) {
      y += options.spaceAfter;
    }
  };

  // En-tête
  writeWrapped(pdfLabels.title, {
    fontSize: 16,
    bold: true,
    color: [15, 55, 95],
    lineHeight: 7,
    spaceAfter: 1.5,
  });
  writeWrapped(pdfLabels.subtitle, {
    fontSize: 10,
    color: [70, 80, 95],
    spaceAfter: 3,
  });

  if (profile.role === 'caregiver') {
    writeWrapped(pdfLabels.roleNoteCaregiver, {
      fontSize: 9.5,
      bold: true,
      color: [15, 82, 117],
      spaceAfter: 2.5,
    });
  } else if (profile.role === 'professional') {
    writeWrapped(pdfLabels.roleNoteProfessional, {
      fontSize: 9.5,
      bold: true,
      color: [15, 82, 117],
      spaceAfter: 2.5,
    });
  }

  if (VALIDATION_STATUS[locale] === 'pending_review') {
    writeWrapped(pdfLabels.preValidationWarning, {
      fontSize: 9,
      bold: true,
      color: [150, 75, 0],
      spaceAfter: 2.5,
    });
  }

  if (isRulesetSoftExpired(todayIso)) {
    writeWrapped(pdfLabels.softExpiryWarning, {
      fontSize: 9,
      bold: true,
      color: [150, 75, 0],
      spaceAfter: 2.5,
    });
  }

  writeWrapped(pdfLabels.disclaimerBox, {
    fontSize: 9,
    color: [80, 90, 100],
    spaceAfter: 2.5,
  });

  const consentDate = isValidIsoDate(todayIso)
    ? formatDateDisplay(todayIso, locale)
    : todayIso;
  const consentStamp = pdfLabels.consentAttestationStamp[profile.role ?? 'patient']
    .replace('{date}', consentDate)
    .replace('{verifiedDate}', RULES_VERIFIED_DISPLAY);
  writeWrapped(consentStamp, {
    fontSize: 9,
    bold: true,
    color: [20, 90, 50],
    spaceAfter: 4,
  });

  // Synthèse profil anonymisée
  writeWrapped(pdfLabels.profileSectionTitle, {
    fontSize: 12,
    bold: true,
    color: [15, 55, 95],
    spaceAfter: 1.5,
  });

  const profileLines: string[] = [
    `- ${pdfLabels.profileStatusLabel}: ${dict.labels.statuses[profile.status]}`,
  ];
  if (profile.workerCategory) {
    profileLines.push(
      `- ${pdfLabels.profileCategoryLabel}: ${dict.labels.workerCategories[profile.workerCategory]}`,
    );
  }
  if (profile.stage) {
    profileLines.push(`- ${pdfLabels.profileStageLabel}: ${dict.labels.stages[profile.stage]}`);
  }
  if (profile.contractStatus) {
    profileLines.push(
      `- ${pdfLabels.profileContractLabel}: ${dict.labels.contractStatuses[profile.contractStatus]}`,
    );
  }
  if (profile.companySize) {
    profileLines.push(
      `- ${pdfLabels.profileCompanySizeLabel}: ${dict.labels.companySizes[profile.companySize]}`,
    );
  }
  if (profile.region) {
    profileLines.push(`- ${pdfLabels.profileRegionLabel}: ${dict.labels.regions[profile.region]}`);
  }
  if (profile.incapacityStartDate && isValidIsoDate(profile.incapacityStartDate)) {
    profileLines.push(
      `- ${pdfLabels.profileStartDateLabel}: ${formatDateDisplay(profile.incapacityStartDate, locale)}`,
    );
  }
  if (profile.cmiPeriodEndDate && isValidIsoDate(profile.cmiPeriodEndDate)) {
    profileLines.push(
      `- ${pdfLabels.profileCmiEndDateLabel}: ${formatDateDisplay(profile.cmiPeriodEndDate, locale)}`,
    );
  }
  if (profile.currentCertEndDate && isValidIsoDate(profile.currentCertEndDate)) {
    profileLines.push(
      `- ${pdfLabels.profileCertEndLabel}: ${formatDateDisplay(profile.currentCertEndDate, locale)}`,
    );
  }
  if (profile.convocationDate && isValidIsoDate(profile.convocationDate)) {
    profileLines.push(
      `- ${pdfLabels.profileConvocationLabel}: ${formatDateDisplay(profile.convocationDate, locale)}`,
    );
  }
  if (profile.adaptedWorkStartDate && isValidIsoDate(profile.adaptedWorkStartDate)) {
    profileLines.push(
      `- ${pdfLabels.profileAdaptedWorkLabel}: ${formatDateDisplay(profile.adaptedWorkStartDate, locale)}`,
    );
  }
  if (profile.regionalReferralDate && isValidIsoDate(profile.regionalReferralDate)) {
    profileLines.push(
      `- ${pdfLabels.profileRegionalReferralLabel}: ${formatDateDisplay(profile.regionalReferralDate, locale)}`,
    );
  }

  for (const pl of profileLines) {
    writeWrapped(pl, { fontSize: 9.5, indent: 2, spaceAfter: 0.5 });
  }
  y += 3;

  if (profile.role === 'caregiver') {
    ensureSpace(18);
    writeWrapped(pdfLabels.caregiverBoxTitle, {
      fontSize: 11,
      bold: true,
      color: [15, 55, 95],
      spaceAfter: 1,
    });
    for (const tip of pdfLabels.caregiverBoxItems) {
      writeWrapped(`- ${tip}`, { fontSize: 9, indent: 2, spaceAfter: 0.8 });
    }
    y += 2;
  }

  const datedMilestones = result.milestones.filter(
    (m) => Boolean(m.dueDate ?? m.windowStart),
  );
  const pendingMilestones = result.milestones.filter(
    (m) => !m.dueDate && !m.windowStart && Boolean(m.isDatePending),
  );
  const permanentMilestones = result.milestones.filter(
    (m) => !m.dueDate && !m.windowStart && !m.isDatePending,
  );

  const renderMilestone = (m: TimelineMilestone) => {
    ensureSpace(22);
    const statusTag = m.isPast
      ? `[${dict.labels.pastBadge}]`
      : m.dueDate || m.windowStart
        ? `[${dict.labels.upcomingBadge}]`
        : m.isDatePending
          ? `[${dict.ui.timeline.pendingBadge}]`
          : `[${dict.labels.onEventBadge}]`;

    writeWrapped(`${m.ruleId} | ${m.title} (${statusTag})`, {
      fontSize: 11,
      bold: true,
      color: m.urgency === 'critical' ? [155, 25, 25] : [20, 60, 100],
      lineHeight: 5,
      spaceAfter: 1,
    });

    if (m.dueDate) {
      writeWrapped(
        `${pdfLabels.dateLabel}: ${formatDateDisplay(m.dueDate, locale)}`,
        { fontSize: 9.5, bold: true, indent: 2, spaceAfter: 0.5 },
      );
    }
    if (m.windowStart && m.windowEnd) {
      writeWrapped(
        `${pdfLabels.windowLabel}: ${formatDateDisplay(m.windowStart, locale)} - ${formatDateDisplay(m.windowEnd, locale)}`,
        { fontSize: 9.5, indent: 2, spaceAfter: 0.5 },
      );
    } else if (m.windowStart) {
      writeWrapped(
        `${pdfLabels.windowLabel}: >= ${formatDateDisplay(m.windowStart, locale)}`,
        { fontSize: 9.5, indent: 2, spaceAfter: 0.5 },
      );
    }

    writeWrapped(m.summary, { fontSize: 9.5, indent: 2, spaceAfter: 1 });

    if (m.actionChecklist.length > 0) {
      writeWrapped(`${pdfLabels.actionsLabel}:`, {
        fontSize: 9.5,
        bold: true,
        indent: 2,
      });
      for (const act of m.actionChecklist) {
        writeWrapped(`- ${act}`, { fontSize: 9, indent: 5 });
      }
    }

    writeWrapped(`${pdfLabels.sanctionLabel}: ${m.sanctionSummary}`, {
      fontSize: 9,
      indent: 2,
      color: [120, 35, 35],
      spaceAfter: 0.5,
    });

    writeWrapped(`${pdfLabels.legalBasisLabel}: ${m.legalBasis}`, {
      fontSize: 8.5,
      indent: 2,
      color: [85, 95, 105],
      spaceAfter: 0.5,
    });

    if (m.greyZoneNote) {
      writeWrapped(m.greyZoneNote, {
        fontSize: 8.5,
        indent: 2,
        color: [140, 80, 0],
        spaceAfter: 0.5,
      });
    }

    if (m.sources.length > 0) {
      const urls = m.sources
        .map((s) => (locale === 'nl' && s.urlNl ? s.urlNl : s.urlFr))
        .join(' | ');
      writeWrapped(`${pdfLabels.sourcesLabel}: ${urls}`, {
        fontSize: 8,
        indent: 2,
        color: [70, 90, 120],
        spaceAfter: 2.5,
      });
    } else {
      y += 2;
    }
  };

  // Section 1 : Démarches datées
  writeWrapped(pdfLabels.datedSectionTitle, {
    fontSize: 12,
    bold: true,
    color: [15, 55, 95],
    spaceAfter: 2,
  });
  if (profile.stage === 'primary_year_1' && !profile.workerCategory) {
    writeWrapped(pdfLabels.missingWorkerCategoryWarning, {
      fontSize: 9,
      bold: true,
      color: [150, 75, 0],
      spaceAfter: 2,
    });
  }
  if (datedMilestones.length === 0) {
    writeWrapped(pdfLabels.noDatedMilestones, { fontSize: 9.5, spaceAfter: 3 });
  } else {
    for (const m of datedMilestones) {
      renderMilestone(m);
    }
  }

  // Sous-section : Échéances à dater
  if (pendingMilestones.length > 0) {
    ensureSpace(14);
    writeWrapped(pdfLabels.pendingSectionTitle, {
      fontSize: 11.5,
      bold: true,
      color: [15, 55, 95],
      spaceAfter: 2,
    });
    for (const m of pendingMilestones) {
      renderMilestone(m);
    }
  }

  // Section 2 : Règles permanentes
  if (permanentMilestones.length > 0) {
    ensureSpace(14);
    writeWrapped(pdfLabels.permanentSectionTitle, {
      fontSize: 12,
      bold: true,
      color: [15, 55, 95],
      spaceAfter: 2,
    });
    for (const m of permanentMilestones) {
      renderMilestone(m);
    }
  }

  // Section 3 : ReAT II à venir
  if (result.reat2PendingItems.length > 0) {
    ensureSpace(16);
    writeWrapped(pdfLabels.reat2SectionTitle, {
      fontSize: 11.5,
      bold: true,
      color: [90, 70, 20],
      spaceAfter: 1.5,
    });
    writeWrapped(dict.reat2.sectionNotice, {
      fontSize: 9,
      color: [90, 80, 60],
      spaceAfter: 1.5,
    });
    for (const item of result.reat2PendingItems) {
      writeWrapped(`- [${item.id}] ${item.title}: ${item.summary}`, {
        fontSize: 8.5,
        indent: 2,
        spaceAfter: 1,
      });
    }
  }

  // Pied de page sur toutes les pages
  const totalPages = doc.getNumberOfPages();
  for (let p = 1; p <= totalPages; p += 1) {
    doc.setPage(p);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(110, 120, 130);
    const generatedDate = isValidIsoDate(todayIso)
      ? formatDateDisplay(todayIso, locale)
      : todayIso;
    const footerText = sanitizePdfText(
      `${pdfLabels.footerBrand} | ${pdfLabels.generatedOnLabel} ${generatedDate} | ${pdfLabels.verifiedOnLabel} | ${pdfLabels.pageLabel} ${p} / ${totalPages}`,
    );
    doc.text(footerText, marginX, pageHeight - 9);
  }

  return new Uint8Array(doc.output('arraybuffer'));
}

export function downloadPdfReport(bytes: Uint8Array, filename: string): void {
  const copy = new Uint8Array(bytes.byteLength);
  copy.set(bytes);
  const blob = new Blob([copy.buffer], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
