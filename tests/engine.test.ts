import { describe, expect, it } from 'vitest';
import {
  computeDeclarationDeadline,
  endOfNthMonthFromStart,
} from '../src/domain/dateCalc';
import { computeTimeline } from '../src/rules/engine';
import {
  ENABLE_REAT_II,
  getRulesFreshness,
  isRulesetHardExpired,
  isRulesetSoftExpired,
  RULES_HARD_EXPIRE_AT,
  RULES_SOFT_REVIEW_BY,
  RULES_VERIFIED_AT,
} from '../src/rules/registry';

describe('INAMI official examples & rules engine', () => {
  it('matches official INAMI declaration examples exactly', () => {
    // Example 1: Blue-collar starts 2026-07-10 -> 2026-07-23
    const ex1 = computeDeclarationDeadline('2026-07-10', 'blue_collar');
    expect(ex1.legalDeadline).toBe('2026-07-23');
    expect(ex1.shifted).toBe(false);

    // Example 2: White-collar starts 2026-07-10 -> 2026-08-06
    const ex2 = computeDeclarationDeadline('2026-07-10', 'white_collar');
    expect(ex2.legalDeadline).toBe('2026-08-06');
    expect(ex2.shifted).toBe(false);

    // Example 3: Blue-collar starts Monday 2026-01-12 -> raw 2026-01-25 (Sunday) -> shifted 2026-01-26 (Monday)
    const ex3 = computeDeclarationDeadline('2026-01-12', 'blue_collar');
    expect(ex3.rawDeadline).toBe('2026-01-25');
    expect(ex3.legalDeadline).toBe('2026-01-26');
    expect(ex3.shifted).toBe(true);
  });

  it('matches official INAMI 3rd-month end example (2026-04-10 -> 2026-07-09)', () => {
    expect(endOfNthMonthFromStart('2026-04-10', 3)).toBe('2026-07-09');
  });

  it('redirects out-of-scope statuses cleanly in FR and NL', () => {
    for (const status of [
      'self_employed',
      'civil_servant_medex',
      'work_accident_occupational_disease',
      'unemployed_from_start',
    ] as const) {
      const frRes = computeTimeline({ locale: 'fr', status }, '2026-11-30');
      expect(frRes.inScope).toBe(false);
      expect(frRes.milestones).toHaveLength(0);
      expect(frRes.redirectInfo?.sources.length).toBeGreaterThan(0);

      const nlRes = computeTimeline({ locale: 'nl', status }, '2026-11-30');
      expect(nlRes.inScope).toBe(false);
      expect(nlRes.redirectInfo?.reason).toBeTruthy();
    }
  });

  it('computes 1st-year active private employee timeline with adapted work and cert end', () => {
    const res = computeTimeline(
      {
        locale: 'fr',
        status: 'private_employee',
        workerCategory: 'blue_collar',
        stage: 'primary_year_1',
        contractStatus: 'active',
        companySize: '20_or_more',
        region: 'wallonia',
        incapacityStartDate: '2026-01-12',
        currentCertEndDate: '2026-04-10',
        adaptedWorkStartDate: '2026-01-12',
      },
      '2026-03-01',
    );

    expect(res.inScope).toBe(true);
    expect(ENABLE_REAT_II).toBe(false);
    expect(res.milestones.some((m) => m.ruleId.startsWith('R-FUT'))).toBe(false);
    expect(res.reat2PendingItems).toHaveLength(6);

    const decl = res.milestones.find((m) => m.id === 'M-R01-DECL');
    expect(decl?.dueDate).toBe('2026-01-26');
    expect(decl?.isPast).toBe(true);
    expect(decl?.sources.some((s) => s.urlFr.includes('2022043203'))).toBe(true);

    const q10 = res.milestones.find((m) => m.id === 'M-R06-W10-QUEST');
    expect(q10?.windowStart).toBe('2026-03-23');
    expect(q10?.windowEnd).toBe('2026-04-06');
    expect(q10?.dueDate).toBeUndefined();
    expect(q10?.isPast).toBe(false);

    const adapted = res.milestones.find((m) => m.id === 'M-R13-ADAPTED-DEADLINE');
    expect(adapted?.dueDate).toBe('2026-01-09');

    // Should include employer reintegration milestones when companySize >= 20 and active
    expect(res.milestones.some((m) => m.id === 'M-R12-M6-REINT')).toBe(true);
    expect(res.milestones.some((m) => m.id === 'M-R09-REGIONAL')).toBe(false);
  });

  it('omits employer reintegration milestones and adds regional obligation when contract ended', () => {
    const res = computeTimeline(
      {
        locale: 'nl',
        status: 'private_employee',
        workerCategory: 'white_collar',
        stage: 'primary_year_1',
        contractStatus: 'ended',
        region: 'flanders',
        incapacityStartDate: '2026-02-01',
        regionalReferralDate: '2026-06-01',
      },
      '2026-06-05',
    );

    expect(res.milestones.some((m) => m.id === 'M-R12-W8-POTENTIAL')).toBe(false);
    expect(res.milestones.some((m) => m.id === 'M-R12-M6-REINT')).toBe(false);

    const reg = res.milestones.find((m) => m.id === 'M-R09-REGIONAL');
    expect(reg?.dueDate).toBe('2026-06-15');
    expect(reg?.sources.some((s) => s.urlFr.includes('vdab.be'))).toBe(true);
    expect(reg?.summary).toContain('15/06/2026');
    expect(reg?.summary).toContain('22/06/2026');
    expect(res.milestones.some((m) => m.id === 'M-R16-FONDS-REAT')).toBe(true);
  });

  it('handles invalidity > 1 year with CMI window and enforces G-05 (no quarterly auto-reminders)', () => {
    const res = computeTimeline(
      {
        locale: 'fr',
        status: 'private_employee',
        stage: 'invalidity_over_1y',
        contractStatus: 'active',
        region: 'brussels',
        cmiPeriodEndDate: '2027-06-30',
        convocationDate: '2027-05-10',
      },
      '2026-11-30',
    );

    expect(res.inScope).toBe(true);
    expect(res.milestones.some((m) => m.id === 'M-R01-DECL')).toBe(false);
    expect(res.milestones.some((m) => m.id === 'M-R06-W10-QUEST')).toBe(false);
    expect(res.milestones.some((m) => m.id === 'M-G05-INV-CERT')).toBe(true);

    const cmiRenew = res.milestones.find((m) => m.id === 'M-R11-CMI-RENEW');
    expect(cmiRenew?.windowStart).toBe('2027-05-01');
    expect(cmiRenew?.windowEnd).toBe('2027-05-31');

    const cmiEnd = res.milestones.find((m) => m.id === 'M-R11-CMI-END');
    expect(cmiEnd?.dueDate).toBe('2027-06-30');

    const convoc = res.milestones.find((m) => m.id === 'M-R10-CONVOC');
    expect(convoc?.dueDate).toBe('2027-05-10');
  });

  it('enforces >= 2026-01-01 guard on M-R12-M6-REINT, marks windowStart-only past milestones, and includes ADG when region is unset', () => {
    const res2025 = computeTimeline(
      {
        locale: 'fr',
        status: 'private_employee',
        workerCategory: 'white_collar',
        stage: 'primary_year_1',
        contractStatus: 'active',
        companySize: '20_or_more',
        incapacityStartDate: '2025-12-15',
      },
      '2026-08-01',
    );
    expect(res2025.milestones.some((m) => m.id === 'M-R12-M6-REINT')).toBe(false);
    const w8 = res2025.milestones.find((m) => m.id === 'M-R12-W8-POTENTIAL');
    expect(w8?.isPast).toBe(true);

    const resNoRegion = computeTimeline(
      {
        locale: 'fr',
        status: 'private_employee',
        stage: 'invalidity_over_1y',
        contractStatus: 'ended',
      },
      '2026-11-30',
    );
    const reg = resNoRegion.milestones.find((m) => m.id === 'M-R09-REGIONAL');
    expect(reg?.sources.some((s) => s.urlFr.includes('adg.be'))).toBe(true);
  });

  it('emits ordered pending-date structural milestones for progressive partial profiles', () => {
    const partial = computeTimeline(
      {
        locale: 'fr',
        status: 'private_employee',
        stage: 'primary_year_1',
        workerCategory: 'blue_collar',
        contractStatus: 'active',
      },
      '2026-11-30',
    );
    const pendingIds = partial.milestones
      .filter((m) => m.isDatePending)
      .map((m) => m.id);
    expect(pendingIds[0]).toBe('M-R01-DECL');
    expect(pendingIds[pendingIds.length - 1]).toBe('M-R11-M12-INV-START');
    expect(pendingIds).toContain('M-R12-W8-POTENTIAL');
  });

  it('returns empty milestones when stage is undefined (no orphan optional milestones)', () => {
    const res = computeTimeline(
      {
        locale: 'fr',
        status: 'private_employee',
        currentCertEndDate: '2026-12-20',
      },
      RULES_VERIFIED_AT,
    );
    expect(res.inScope).toBe(true);
    expect(res.milestones).toHaveLength(0);
  });

  it('keeps M-R01-DECL pending when startDate is set without workerCategory (fail-safe)', () => {
    const res = computeTimeline(
      {
        locale: 'fr',
        status: 'private_employee',
        stage: 'primary_year_1',
        incapacityStartDate: '2026-11-10',
      },
      RULES_VERIFIED_AT,
    );
    const decl = res.milestones.find((m) => m.id === 'M-R01-DECL');
    expect(decl?.dueDate).toBeUndefined();
    expect(decl?.isDatePending).toBe(true);
    expect(decl?.summary).toContain('Sélectionnez votre catégorie (ouvrier');
  });

  it('includes loi20260222 on M-R09-REGIONAL and evaluates ruleset freshness bounds', () => {
    const res = computeTimeline(
      {
        locale: 'fr',
        status: 'private_employee',
        stage: 'primary_year_1',
        contractStatus: 'ended',
        region: 'wallonia',
      },
      RULES_VERIFIED_AT,
    );
    const reg = res.milestones.find((m) => m.id === 'M-R09-REGIONAL');
    expect(reg?.sources.some((s) => s.urlFr.includes('2026001717'))).toBe(true);

    expect(getRulesFreshness(RULES_VERIFIED_AT)).toBe('fresh');
    expect(getRulesFreshness(RULES_SOFT_REVIEW_BY)).toBe('fresh');
    expect(isRulesetSoftExpired('2027-01-01')).toBe(true);
    expect(getRulesFreshness(RULES_HARD_EXPIRE_AT)).toBe('soft_expired');
    expect(isRulesetHardExpired('2027-03-01')).toBe(true);
    expect(getRulesFreshness('not-a-date')).toBe('hard_expired');
  });
});
