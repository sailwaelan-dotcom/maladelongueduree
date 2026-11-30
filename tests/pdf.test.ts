import { describe, expect, it } from 'vitest';
import { generatePdfReport, sanitizePdfText } from '../src/exports/pdf';
import { computeTimeline } from '../src/rules/engine';
import { RULES_HARD_EXPIRE_AT } from '../src/rules/registry';
import type { UserProfile } from '../src/rules/types';

describe('PDF report generator (jsPDF client-side)', () => {
  it('sanitizes unsupported Type1 Helvetica characters cleanly', () => {
    expect(sanitizePdfText('A → B ≥ 50 % ≤ 20 % — 1.800 € « cœur »…')).toBe(
      'A -> B >= 50 % <= 20 % - 1.800 EUR " coeur "...',
    );
  });

  it('generates a valid PDF binary for FR 1st-year and NL invalidity profiles', () => {
    const frProfile: UserProfile = {
      locale: 'fr',
      status: 'private_employee',
      workerCategory: 'blue_collar',
      stage: 'primary_year_1',
      contractStatus: 'active',
      companySize: '20_or_more',
      region: 'wallonia',
      incapacityStartDate: '2026-11-10',
    };
    const frRes = computeTimeline(frProfile, '2026-11-30');
    const frPdf = generatePdfReport(frRes, frProfile, '2026-11-30', {
      disclaimerAccepted: true,
    });
    const frHeader = new TextDecoder().decode(frPdf.slice(0, 5));
    expect(frHeader).toBe('%PDF-');
    expect(frPdf.byteLength).toBeGreaterThan(2000);

    const nlProfile: UserProfile = {
      locale: 'nl',
      status: 'private_employee',
      stage: 'invalidity_over_1y',
      contractStatus: 'ended',
      region: 'flanders',
      cmiPeriodEndDate: '2027-08-31',
      regionalReferralDate: '2026-12-01',
    };
    const nlRes = computeTimeline(nlProfile, '2026-11-30');
    const nlPdf = generatePdfReport(nlRes, nlProfile, '2026-11-30', {
      disclaimerAccepted: true,
    });
    const nlHeader = new TextDecoder().decode(nlPdf.slice(0, 5));
    expect(nlHeader).toBe('%PDF-');
    expect(nlPdf.byteLength).toBeGreaterThan(2000);
  });

  it('generates valid caregiver and professional PDF handouts in FR and NL', () => {
    const caregiverFr: UserProfile = {
      locale: 'fr',
      role: 'caregiver',
      status: 'private_employee',
      workerCategory: 'white_collar',
      stage: 'primary_year_1',
      contractStatus: 'active',
      incapacityStartDate: '2026-11-16',
    };
    const cgRes = computeTimeline(caregiverFr, '2026-11-30');
    const cgPdf = generatePdfReport(cgRes, caregiverFr, '2026-11-30', {
      disclaimerAccepted: true,
    });
    expect(new TextDecoder().decode(cgPdf.slice(0, 5))).toBe('%PDF-');
    expect(cgPdf.byteLength).toBeGreaterThan(2000);

    const proNl: UserProfile = {
      locale: 'nl',
      role: 'professional',
      status: 'private_employee',
      stage: 'invalidity_over_1y',
      contractStatus: 'active',
    };
    const proRes = computeTimeline(proNl, '2026-11-30');
    const proPdf = generatePdfReport(proRes, proNl, '2026-11-30', {
      disclaimerAccepted: true,
    });
    expect(new TextDecoder().decode(proPdf.slice(0, 5))).toBe('%PDF-');
    expect(proPdf.byteLength).toBeGreaterThan(2000);
  });

  it('refuses to generate PDF when disclaimerAccepted is false (no bypass)', () => {
    const profile: UserProfile = {
      locale: 'fr',
      status: 'private_employee',
      stage: 'primary_year_1',
      contractStatus: 'active',
      incapacityStartDate: '2026-11-16',
    };
    const res = computeTimeline(profile, '2026-11-30');
    expect(() =>
      generatePdfReport(res, profile, '2026-11-30', {
        disclaimerAccepted: false,
      }),
    ).toThrow('DISCLAIMER_CONSENT_REQUIRED');
  });

  it('refuses to generate PDF when ruleset is hard-expired', () => {
    const profile: UserProfile = {
      locale: 'fr',
      role: 'patient',
      status: 'private_employee',
      workerCategory: 'blue_collar',
      stage: 'primary_year_1',
      contractStatus: 'active',
      incapacityStartDate: '2026-11-16',
    };
    const res = computeTimeline(profile, '2026-11-30');
    expect(() =>
      generatePdfReport(res, profile, '2027-03-01', {
        disclaimerAccepted: true,
      }),
    ).toThrow('RULESET_EXPIRED');
    expect(RULES_HARD_EXPIRE_AT < '2027-03-01').toBe(true);
  });

  it('generates PDF with pending section when workerCategory is omitted in 1st year', () => {
    const profile: UserProfile = {
      locale: 'fr',
      role: 'professional',
      status: 'private_employee',
      stage: 'primary_year_1',
      contractStatus: 'active',
      incapacityStartDate: '2026-11-16',
    };
    const res = computeTimeline(profile, '2026-11-30');
    const pdf = generatePdfReport(res, profile, '2026-11-30', {
      disclaimerAccepted: true,
    });
    expect(new TextDecoder().decode(pdf.slice(0, 5))).toBe('%PDF-');
    expect(pdf.byteLength).toBeGreaterThan(2000);
  });
});
