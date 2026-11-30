import { describe, expect, it } from 'vitest';
import {
  getBelgianPublicHolidays,
  getEasterSunday,
  isBelgianPublicHoliday,
} from '../src/domain/belgianHolidays';
import {
  addMonthsClamped,
  getLocalTodayIso,
  isValidIsoDate,
  penultimateMonthWindow,
  previousWorkingDay,
  shiftToNextWorkingDay,
} from '../src/domain/dateCalc';

describe('belgianHolidays & dateCalc', () => {
  it('computes exact Easter Sunday for 2025-2028', () => {
    expect(getEasterSunday(2025)).toBe('2025-04-20');
    expect(getEasterSunday(2026)).toBe('2026-04-05');
    expect(getEasterSunday(2027)).toBe('2027-03-28');
    expect(getEasterSunday(2028)).toBe('2028-04-16');
  });

  it('returns the 10 Belgian legal public holidays for 2026', () => {
    const holidays = getBelgianPublicHolidays(2026);
    expect(holidays.size).toBe(10);
    expect([...holidays].sort()).toEqual([
      '2026-01-01', // Nouvel An
      '2026-04-06', // Lundi de Pâques
      '2026-05-01', // Fête du Travail
      '2026-05-14', // Ascension
      '2026-05-25', // Lundi de Pentecôte
      '2026-07-21', // Fête nationale
      '2026-08-15', // Assomption
      '2026-11-01', // Toussaint
      '2026-11-11', // Armistice
      '2026-12-25', // Noël
    ]);
    expect(isBelgianPublicHoliday('2026-05-14')).toBe(true);
    expect(isBelgianPublicHoliday('2026-05-15')).toBe(false);
  });

  it('shifts weekends and public holidays to the next working day', () => {
    // 2026-01-25 is Sunday -> 2026-01-26 Monday
    expect(shiftToNextWorkingDay('2026-01-25')).toBe('2026-01-26');
    // 2026-05-01 is Friday (Labor Day) -> 2026-05-04 Monday
    expect(shiftToNextWorkingDay('2026-05-01')).toBe('2026-05-04');
    // 2026-05-14 is Ascension Thursday -> 2026-05-15 Friday
    expect(shiftToNextWorkingDay('2026-05-14')).toBe('2026-05-15');
  });

  it('computes previousWorkingDay skipping weekends and Belgian public holidays', () => {
    // Monday 2026-01-12 -> Friday 2026-01-09
    expect(previousWorkingDay('2026-01-12')).toBe('2026-01-09');
    // Tuesday 2026-07-22 -> Monday 2026-07-20 (21/07 is Fête nationale)
    expect(previousWorkingDay('2026-07-22')).toBe('2026-07-20');
    // Tuesday 2026-04-07 -> Friday 2026-04-03 (06/04 is Easter Monday)
    expect(previousWorkingDay('2026-04-07')).toBe('2026-04-03');
  });

  it('clamps end-of-month dates and validates calendar dates', () => {
    expect(addMonthsClamped('2026-01-31', 1)).toBe('2026-02-28');
    expect(addMonthsClamped('2024-01-31', 1)).toBe('2024-02-29');
    expect(isValidIsoDate('2026-02-28')).toBe(true);
    expect(isValidIsoDate('2026-02-29')).toBe(false);
    expect(isValidIsoDate('2026-02-30')).toBe(false);
    expect(isValidIsoDate('not-a-date')).toBe(false);
  });

  it('computes exact penultimateMonthWindow before CMI period expiry and local YYYY-MM-DD', () => {
    expect(penultimateMonthWindow('2027-06-30')).toEqual({
      start: '2027-05-01',
      end: '2027-05-31',
    });
    expect(penultimateMonthWindow('2027-06-14')).toEqual({
      start: '2027-04-15',
      end: '2027-05-14',
    });
    expect(penultimateMonthWindow('2027-02-28')).toEqual({
      start: '2027-01-01',
      end: '2027-01-31',
    });
    expect(penultimateMonthWindow('2027-03-31')).toEqual({
      start: '2027-02-01',
      end: '2027-02-28',
    });
    expect(getLocalTodayIso(new Date(2026, 10, 30, 0, 15, 0))).toBe('2026-11-30');
  });
});
