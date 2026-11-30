/**
 * Calcul des 10 jours fériés légaux belges (7 fixes + 3 mobiles liés à Pâques).
 * Toutes les dates sont manipulées en dates civiles UTC (YYYY-MM-DD).
 */

function pad2(value: number): string {
  return value < 10 ? `0${value}` : `${value}`;
}

function formatUtcIso(year: number, month1Based: number, day: number): string {
  return `${year}-${pad2(month1Based)}-${pad2(day)}`;
}

function addDaysUtc(iso: string, days: number): string {
  const parts = iso.split('-');
  const y = Number(parts[0]);
  const m = Number(parts[1]);
  const d = Number(parts[2]);
  const ms = Date.UTC(y, m - 1, d + days);
  const dt = new Date(ms);
  return formatUtcIso(dt.getUTCFullYear(), dt.getUTCMonth() + 1, dt.getUTCDate());
}

/**
 * Calcule le dimanche de Pâques (calendrier grégorien) via l'algorithme de Meeus/Jones/Butcher.
 */
export function getEasterSunday(year: number): string {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31); // 3 = mars, 4 = avril
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return formatUtcIso(year, month, day);
}

/**
 * Retourne l'ensemble des 10 jours fériés légaux belges pour une année civile donnée.
 */
export function getBelgianPublicHolidays(year: number): Set<string> {
  const easter = getEasterSunday(year);
  return new Set<string>([
    `${year}-01-01`, // Nouvel An
    addDaysUtc(easter, 1), // Lundi de Pâques
    `${year}-05-01`, // Fête du Travail
    addDaysUtc(easter, 39), // Ascension
    addDaysUtc(easter, 50), // Lundi de Pentecôte
    `${year}-07-21`, // Fête nationale
    `${year}-08-15`, // Assomption
    `${year}-11-01`, // Toussaint
    `${year}-11-11`, // Armistice
    `${year}-12-25`, // Noël
  ]);
}

export function isBelgianPublicHoliday(iso: string): boolean {
  const year = Number(iso.slice(0, 4));
  if (!Number.isInteger(year)) {
    return false;
  }
  return getBelgianPublicHolidays(year).has(iso);
}
