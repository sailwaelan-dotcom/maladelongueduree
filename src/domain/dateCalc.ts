import { isBelgianPublicHoliday } from './belgianHolidays';
import type { Locale, WorkerCategory } from '../rules/types';

const ISO_DATE_RE = /^(\d{4})-(\d{2})-(\d{2})$/;

function pad2(value: number): string {
  return value < 10 ? `0${value}` : `${value}`;
}

function parseIsoParts(iso: string): { year: number; month: number; day: number } {
  const match = ISO_DATE_RE.exec(iso);
  if (!match) {
    throw new Error(`Invalid ISO date: ${iso}`);
  }
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const dt = new Date(Date.UTC(year, month - 1, day));
  if (
    dt.getUTCFullYear() !== year ||
    dt.getUTCMonth() + 1 !== month ||
    dt.getUTCDate() !== day
  ) {
    throw new Error(`Non-existent calendar date: ${iso}`);
  }
  return { year, month, day };
}

function toIsoUtc(dt: Date): string {
  const y = dt.getUTCFullYear();
  const m = dt.getUTCMonth() + 1;
  const d = dt.getUTCDate();
  return `${y}-${pad2(m)}-${pad2(d)}`;
}

export function isValidIsoDate(iso: string): boolean {
  const match = ISO_DATE_RE.exec(iso);
  if (!match) {
    return false;
  }
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const dt = new Date(Date.UTC(year, month - 1, day));
  return (
    dt.getUTCFullYear() === year &&
    dt.getUTCMonth() + 1 === month &&
    dt.getUTCDate() === day
  );
}

export function addCalendarDays(iso: string, days: number): string {
  const { year, month, day } = parseIsoParts(iso);
  return toIsoUtc(new Date(Date.UTC(year, month - 1, day + days)));
}

/**
 * Ajoute N mois civils en clampant au dernier jour du mois cible
 * (ex. 2026-01-31 + 1 mois => 2026-02-28).
 */
export function addMonthsClamped(iso: string, months: number): string {
  const { year, month, day } = parseIsoParts(iso);
  const totalMonths = year * 12 + (month - 1) + months;
  const targetYear = Math.floor(totalMonths / 12);
  const targetMonthIndex = ((totalMonths % 12) + 12) % 12; // 0..11
  const lastDayOfTargetMonth = new Date(
    Date.UTC(targetYear, targetMonthIndex + 1, 0),
  ).getUTCDate();
  const clampedDay = Math.min(day, lastDayOfTargetMonth);
  return toIsoUtc(new Date(Date.UTC(targetYear, targetMonthIndex, clampedDay)));
}

export function diffCalendarDays(fromIso: string, toIso: string): number {
  const a = parseIsoParts(fromIso);
  const b = parseIsoParts(toIso);
  const msA = Date.UTC(a.year, a.month - 1, a.day);
  const msB = Date.UTC(b.year, b.month - 1, b.day);
  return Math.round((msB - msA) / 86_400_000);
}

export function isWeekend(iso: string): boolean {
  const { year, month, day } = parseIsoParts(iso);
  const dow = new Date(Date.UTC(year, month - 1, day)).getUTCDay();
  return dow === 0 || dow === 6;
}

export function isWorkingDay(iso: string): boolean {
  return !isWeekend(iso) && !isBelgianPublicHoliday(iso);
}

/**
 * Si la date tombe un samedi, dimanche ou jour férié légal belge,
 * reporte au 1er jour ouvrable suivant (R-01).
 */
export function shiftToNextWorkingDay(iso: string): string {
  let cursor = iso;
  while (!isWorkingDay(cursor)) {
    cursor = addCalendarDays(cursor, 1);
  }
  return cursor;
}

/**
 * Recule d'au moins 1 jour jusqu'au 1er jour ouvrable strictement antérieur (R-13).
 */
export function previousWorkingDay(iso: string): string {
  let cursor = addCalendarDays(iso, -1);
  while (!isWorkingDay(cursor)) {
    cursor = addCalendarDays(cursor, -1);
  }
  return cursor;
}

export interface DeclarationDeadlineResult {
  rawDeadline: string;
  legalDeadline: string;
  shifted: boolean;
}

/**
 * Calcule le délai légal de déclaration initiale à la mutualité (1er jour inclus) :
 * - Ouvrier : 14 jours civils (+13 jours depuis startIso)
 * - Employé : 28 jours civils (+27 jours depuis startIso)
 */
export function computeDeclarationDeadline(
  startIso: string,
  workerCategory: WorkerCategory,
): DeclarationDeadlineResult {
  const offset = workerCategory === 'blue_collar' ? 13 : 27;
  const rawDeadline = addCalendarDays(startIso, offset);
  const legalDeadline = shiftToNextWorkingDay(rawDeadline);
  return {
    rawDeadline,
    legalDeadline,
    shifted: legalDeadline !== rawDeadline,
  };
}

/**
 * Dernier jour du N-ième mois d'incapacité depuis startIso (ex. 2026-04-10 fin 3e mois = 2026-07-09).
 */
export function endOfNthMonthFromStart(startIso: string, nthMonth: number): string {
  return addCalendarDays(addMonthsClamped(startIso, nthMonth), -1);
}

/**
 * Fenêtre complète du N-ième mois d'incapacité.
 */
export function monthWindow(
  startIso: string,
  nthMonth: number,
): { start: string; end: string } {
  return {
    start: addMonthsClamped(startIso, nthMonth - 1),
    end: endOfNthMonthFromStart(startIso, nthMonth),
  };
}

/**
 * Avant-dernier mois précédant l'expiration de la période reconnue par le CMI (R-11).
 * Ex. : fin le 30/06/2027 -> lendemain 01/07/2027 -> avant-dernier mois = 01/05/2027..31/05/2027.
 */
export function penultimateMonthWindow(cmiPeriodEndIso: string): {
  start: string;
  end: string;
} {
  const nextDay = addCalendarDays(cmiPeriodEndIso, 1);
  return {
    start: addMonthsClamped(nextDay, -2),
    end: addCalendarDays(addMonthsClamped(nextDay, -1), -1),
  };
}

/**
 * Date civile locale au format YYYY-MM-DD (évite le décalage UTC entre 00h et 02h en Belgique).
 */
export function getLocalTodayIso(now: Date = new Date()): string {
  const y = now.getFullYear();
  const m = now.getMonth() + 1;
  const d = now.getDate();
  return `${y}-${pad2(m)}-${pad2(d)}`;
}

export function formatDateDisplay(iso: string, _locale: Locale): string {
  const { year, month, day } = parseIsoParts(iso);
  return `${pad2(day)}/${pad2(month)}/${year}`;
}
