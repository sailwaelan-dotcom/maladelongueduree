import { describe, expect, it } from 'vitest';
import {
  generateIcs,
  getExportableIcsMilestones,
} from '../src/exports/ics';
import { computeTimeline } from '../src/rules/engine';
import { RULES_HARD_EXPIRE_AT, RULES_VERIFIED_AT } from '../src/rules/registry';

const SENSITIVE_TERMS_RE =
  /\b(mutuelle|mutualité|ziekenfonds|inami|riziv|malade|maladelongueduree|maladie|ziekte|médecin|arts|huisarts|incapacité|arbeidsongeschiktheid|invalidité|invaliditeit|cmi|gri)\b/i;

describe('ICS RFC 5545 generator', () => {
  const sampleResult = computeTimeline(
    {
      locale: 'fr',
      status: 'private_employee',
      workerCategory: 'blue_collar',
      stage: 'primary_year_1',
      contractStatus: 'active',
      companySize: '20_or_more',
      incapacityStartDate: '2026-01-12',
    },
    '2026-03-01',
  );

  it('generates valid CRLF RFC 5545 output with <= 75 UTF-8 byte lines and excludes past dates', () => {
    const ics = generateIcs(sampleResult.milestones, {
      locale: 'fr',
      discreetMode: false,
      todayIso: '2026-03-01',
      disclaimerAccepted: true,
    });

    expect(ics.startsWith('BEGIN:VCALENDAR\r\n')).toBe(true);
    expect(ics).toContain('X-DISCLAIMER-ACCEPTED:TRUE\r\n');
    expect(ics).toContain(`X-RULES-AS-OF:${RULES_VERIFIED_AT}\r\n`);
    expect(ics.endsWith('END:VCALENDAR\r\n')).toBe(true);
    // Past milestone M-R01-DECL (2026-01-26) must be excluded when todayIso is 2026-03-01
    expect(ics).not.toContain('M-R01-DECL');
    // Upcoming milestone M-R06-W10-QUEST (windowEnd 2026-04-06) must be included
    expect(ics).toContain('M-R06-W10-QUEST');

    const encoder = new TextEncoder();
    const rawLines = ics.split('\r\n');
    for (const line of rawLines) {
      expect(encoder.encode(line).length).toBeLessThanOrEqual(75);
    }
  });

  it('supports single-milestone export', () => {
    const ics = generateIcs(sampleResult.milestones, {
      locale: 'fr',
      discreetMode: false,
      todayIso: '2026-03-01',
      disclaimerAccepted: true,
      singleMilestoneId: 'M-R07-M4-EVAL',
    });
    expect(ics).toContain('M-R07-M4-EVAL');
    expect(ics).not.toContain('M-R06-W10-QUEST');
  });

  it('hides all medical/INAMI/RIZIV terms in discreetMode for both FR and NL', () => {
    for (const locale of ['fr', 'nl'] as const) {
      const res = computeTimeline(
        {
          locale,
          status: 'private_employee',
          workerCategory: 'white_collar',
          stage: 'primary_year_1',
          contractStatus: 'ended',
          region: 'brussels',
          incapacityStartDate: '2026-10-01',
          convocationDate: '2026-12-15',
          adaptedWorkStartDate: '2026-12-20',
          regionalReferralDate: '2026-12-01',
        },
        '2026-11-30',
      );

      const ics = generateIcs(res.milestones, {
        locale,
        discreetMode: true,
        todayIso: '2026-11-30',
        disclaimerAccepted: true,
      });

      const unfolded = ics.replace(/\r\n /g, '');
      const sensitiveLines = unfolded
        .split('\r\n')
        .filter(
          (l) =>
            l.startsWith('SUMMARY:') ||
            l.startsWith('DESCRIPTION:') ||
            l.startsWith('X-WR-CALNAME:') ||
            l.startsWith('UID:') ||
            l.startsWith('PRODID:'),
        )
        .join('\n');

      expect(sensitiveLines.length).toBeGreaterThan(0);
      expect(SENSITIVE_TERMS_RE.test(sensitiveLines)).toBe(false);
    }
  });

  it('exports ongoing windows targeting windowEnd and returns 0 when all dates are past', () => {
    const res = computeTimeline(
      {
        locale: 'fr',
        status: 'private_employee',
        stage: 'invalidity_over_1y',
        contractStatus: 'active',
        cmiPeriodEndDate: '2027-06-30',
      },
      '2027-05-15',
    );
    const ongoing = getExportableIcsMilestones(res.milestones, {
      todayIso: '2027-05-15',
    });
    const cmiRenew = ongoing.find((e) => e.milestone.id === 'M-R11-CMI-RENEW');
    expect(cmiRenew?.eventDate).toBe('2027-05-31');

    const noneLeft = getExportableIcsMilestones(res.milestones, {
      todayIso: '2028-01-01',
    });
    expect(noneLeft).toHaveLength(0);
  });

  it('refuses to generate .ics when disclaimerAccepted is false (no bypass)', () => {
    expect(() =>
      generateIcs(sampleResult.milestones, {
        locale: 'fr',
        discreetMode: true,
        todayIso: '2026-03-01',
        disclaimerAccepted: false,
      }),
    ).toThrow('DISCLAIMER_CONSENT_REQUIRED');
  });

  it('refuses to generate .ics when ruleset is hard-expired', () => {
    expect(() =>
      generateIcs(sampleResult.milestones, {
        locale: 'fr',
        discreetMode: false,
        todayIso: '2027-03-01',
        disclaimerAccepted: true,
      }),
    ).toThrow('RULESET_EXPIRED');
    expect(RULES_HARD_EXPIRE_AT < '2027-03-01').toBe(true);
  });
});
