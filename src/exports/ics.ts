import { addCalendarDays } from '../domain/dateCalc';
import { fr } from '../i18n/fr';
import { nl } from '../i18n/nl';
import { isRulesetHardExpired, RULES_VERIFIED_AT } from '../rules/registry';
import type { Locale, TimelineMilestone } from '../rules/types';

export interface IcsExportOptions {
  locale: Locale;
  discreetMode: boolean;
  todayIso: string;
  disclaimerAccepted: boolean;
  singleMilestoneId?: string;
}

const CRLF = '\r\n';
const encoder = new TextEncoder();

function escapeIcsText(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/\r\n|\r|\n/g, '\\n')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,');
}

/**
 * Plie une ligne RFC 5545 à 75 octets UTF-8 maximum (sans couper au milieu d'un caractère multi-octets).
 */
export function foldIcsLine(line: string): string {
  if (encoder.encode(line).length <= 75) {
    return line;
  }

  const chunks: string[] = [];
  let current = '';
  let currentBytes = 0;
  let limit = 75;

  for (const ch of line) {
    const chBytes = encoder.encode(ch).length;
    if (currentBytes + chBytes > limit && current.length > 0) {
      chunks.push(current);
      current = ch;
      currentBytes = chBytes;
      limit = 74; // espace de continuation (1 octet) compte dans les 75 octets
    } else {
      current += ch;
      currentBytes += chBytes;
    }
  }
  if (current.length > 0) {
    chunks.push(current);
  }

  return chunks
    .map((chunk, idx) => (idx === 0 ? chunk : ` ${chunk}`))
    .join(CRLF);
}

function toIcsDate(iso: string): string {
  return iso.replace(/-/g, '');
}

function toIcsUtcStamp(todayIso: string): string {
  return `${toIcsDate(todayIso)}T080000Z`;
}

function buildDescription(
  m: TimelineMilestone,
  locale: Locale,
  discreetMode: boolean,
): string {
  const dict = locale === 'nl' ? nl : fr;
  if (discreetMode) {
    return dict.exports.ics.discreetDescription;
  }

  const parts: string[] = [
    m.summary,
    '',
    `${dict.exports.ics.actionsLabel}:`,
    ...m.actionChecklist.map((a) => `- ${a}`),
    '',
    `${dict.exports.ics.sanctionLabel}: ${m.sanctionSummary}`,
    `${dict.exports.ics.legalBasisLabel}: ${m.legalBasis}`,
  ];

  if (m.greyZoneNote) {
    parts.push('', m.greyZoneNote);
  }

  if (m.sources.length > 0) {
    parts.push('', `${dict.exports.ics.sourcesLabel}:`);
    for (const src of m.sources) {
      const url = locale === 'nl' && src.urlNl ? src.urlNl : src.urlFr;
      const label = locale === 'nl' ? src.labelNl : src.labelFr;
      parts.push(`- ${label}: ${url}`);
    }
  }

  return parts.join('\n');
}

export interface ExportableIcsMilestone {
  milestone: TimelineMilestone;
  eventDate: string;
}

/**
 * Détermine la date d'événement exportable en .ics (>= todayIso).
 * Inclut les fenêtres en cours (windowStart < todayIso <= windowEnd) en ciblant windowEnd.
 */
export function resolveIcsEventDate(
  m: TimelineMilestone,
  todayIso: string,
): string | undefined {
  if (m.dueDate) {
    return m.dueDate >= todayIso ? m.dueDate : undefined;
  }
  if (m.windowStart) {
    if (m.windowStart >= todayIso) {
      return m.windowStart;
    }
    if (m.windowEnd && m.windowEnd >= todayIso) {
      return m.windowEnd;
    }
  }
  return undefined;
}

export function getExportableIcsMilestones(
  milestones: TimelineMilestone[],
  options: Pick<IcsExportOptions, 'todayIso' | 'singleMilestoneId'>,
): ExportableIcsMilestone[] {
  const out: ExportableIcsMilestone[] = [];
  for (const m of milestones) {
    if (options.singleMilestoneId && m.id !== options.singleMilestoneId) {
      continue;
    }
    const eventDate = resolveIcsEventDate(m, options.todayIso);
    if (eventDate) {
      out.push({ milestone: m, eventDate });
    }
  }
  return out;
}

export function generateIcs(
  milestones: TimelineMilestone[],
  options: IcsExportOptions,
): string {
  if (options.disclaimerAccepted !== true) {
    throw new Error('DISCLAIMER_CONSENT_REQUIRED');
  }
  if (isRulesetHardExpired(options.todayIso)) {
    throw new Error('RULESET_EXPIRED');
  }
  const dict = options.locale === 'nl' ? nl : fr;
  const stamp = toIcsUtcStamp(options.todayIso);
  const selected = getExportableIcsMilestones(milestones, options);

  const calName = options.discreetMode
    ? dict.exports.ics.discreetCalendarName
    : dict.exports.ics.calendarName;
  const prodId = options.discreetMode
    ? '-//Agenda//Rappels//FR-NL'
    : '-//maladelongueduree.be//ReAT-2026//FR-NL';

  const lines: string[] = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    `PRODID:${prodId}`,
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'X-DISCLAIMER-ACCEPTED:TRUE',
    `X-RULES-AS-OF:${RULES_VERIFIED_AT}`,
    `X-WR-CALNAME:${escapeIcsText(calName)}`,
  ];

  selected.forEach(({ milestone: m, eventDate }, idx) => {
    const endDate = addCalendarDays(eventDate, 1);
    const summary = options.discreetMode ? m.discreetTitle : m.title;
    const description = buildDescription(m, options.locale, options.discreetMode);
    const alarms = m.icsAlarmsDaysBefore ?? [7, 1];
    const uid = options.discreetMode
      ? `evt-${idx + 1}-${toIcsDate(eventDate)}@local`
      : `${m.id}-${toIcsDate(eventDate)}@maladelongueduree.be`;

    lines.push('BEGIN:VEVENT');
    lines.push(`UID:${uid}`);
    lines.push(`DTSTAMP:${stamp}`);
    lines.push(`DTSTART;VALUE=DATE:${toIcsDate(eventDate)}`);
    lines.push(`DTEND;VALUE=DATE:${toIcsDate(endDate)}`);
    lines.push(`SUMMARY:${escapeIcsText(summary)}`);
    lines.push(`DESCRIPTION:${escapeIcsText(description)}`);
    lines.push('STATUS:CONFIRMED');
    lines.push('TRANSP:TRANSPARENT');

    for (const daysBefore of alarms) {
      const alarmDesc = options.discreetMode
        ? dict.exports.ics.discreetAlarmDescription
        : dict.exports.ics.alarmDescription;
      lines.push('BEGIN:VALARM');
      lines.push('ACTION:DISPLAY');
      lines.push(`TRIGGER:-P${daysBefore}D`);
      lines.push(`DESCRIPTION:${escapeIcsText(alarmDesc)}`);
      lines.push('END:VALARM');
    }

    lines.push('END:VEVENT');
  });

  lines.push('END:VCALENDAR');

  return lines.map(foldIcsLine).join(CRLF) + CRLF;
}

export function downloadIcsFile(icsContent: string, filename: string): void {
  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
