export const ROME_TIMEZONE = 'Europe/Rome';

export const MONTH_SLUGS = [
  'gennaio',
  'febbraio',
  'marzo',
  'aprile',
  'maggio',
  'giugno',
  'luglio',
  'agosto',
  'settembre',
  'ottobre',
  'novembre',
  'dicembre',
] as const;

export const MONTH_NAMES_IT = [
  'Gennaio',
  'Febbraio',
  'Marzo',
  'Aprile',
  'Maggio',
  'Giugno',
  'Luglio',
  'Agosto',
  'Settembre',
  'Ottobre',
  'Novembre',
  'Dicembre',
] as const;

export const WEEKDAY_ABBR_MON = ['Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab', 'Dom'] as const;
export const WEEKDAY_FULL_MON = [
  'lunedì',
  'martedì',
  'mercoledì',
  'giovedì',
  'venerdì',
  'sabato',
  'domenica',
] as const;

export interface RomeDateParts {
  year: number;
  month: number; // 1-12
  day: number; // 1-31
  hour: number; // 0-23
  minute: number; // 0-59
  second: number; // 0-59
}

const romePartsFormatter = new Intl.DateTimeFormat('en-GB', {
  timeZone: ROME_TIMEZONE,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hourCycle: 'h23',
});

const italianDateFormatter = new Intl.DateTimeFormat('it-IT', {
  timeZone: ROME_TIMEZONE,
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});

const italianWeekdayDateFormatter = new Intl.DateTimeFormat('it-IT', {
  timeZone: ROME_TIMEZONE,
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});

const italianTimeFormatter = new Intl.DateTimeFormat('it-IT', {
  timeZone: ROME_TIMEZONE,
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
});

const italianShortDateFormatter = new Intl.DateTimeFormat('it-IT', {
  timeZone: ROME_TIMEZONE,
  day: 'numeric',
  month: 'short',
});

export function getRomeDateParts(date: Date): RomeDateParts {
  const parts = romePartsFormatter.formatToParts(date);
  const map: Record<string, number> = {};
  for (const part of parts) {
    if (part.type !== 'literal') {
      map[part.type] = Number.parseInt(part.value, 10);
    }
  }
  return {
    year: map.year,
    month: map.month,
    day: map.day,
    hour: map.hour,
    minute: map.minute,
    second: map.second,
  };
}

export function formatDateKey(year: number, month: number, day: number): string {
  return `${String(year).padStart(4, '0')}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

export function getRomeDateKey(date: Date): string {
  const { year, month, day } = getRomeDateParts(date);
  return formatDateKey(year, month, day);
}

/**
 * Converts a Europe/Rome local wall-clock date/time into an exact UTC Date,
 * accurately handling CET/CEST transitions without hardcoded offsets.
 */
export function romeLocalToUtcDate(
  year: number,
  month: number,
  day: number,
  hour = 12,
  minute = 0,
  second = 0,
): Date {
  let utcMs = Date.UTC(year, month - 1, day, hour, minute, second);
  const targetAsUtc = Date.UTC(year, month - 1, day, hour, minute, second);
  for (let i = 0; i < 3; i++) {
    const p = getRomeDateParts(new Date(utcMs));
    const actualAsUtc = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
    const diff = targetAsUtc - actualAsUtc;
    if (diff === 0) break;
    utcMs += diff;
  }
  return new Date(utcMs);
}

export function isLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

export function getDaysInMonth(year: number, month: number): number {
  return new Date(Date.UTC(year, month, 0)).getUTCDate();
}

/**
 * Returns 0 for Monday, 1 for Tuesday, ..., 6 for Sunday.
 */
export function getMondayFirstWeekdayIndex(year: number, month: number, day: number): number {
  const jsDay = new Date(Date.UTC(year, month - 1, day)).getUTCDay(); // 0 = Sun, 1 = Mon...
  return (jsDay + 6) % 7;
}

export function formatItalianDate(date: Date): string {
  return italianDateFormatter.format(date);
}

export function formatItalianWeekdayDate(date: Date): string {
  const formatted = italianWeekdayDateFormatter.format(date);
  return formatted.charAt(0).toUpperCase() + formatted.slice(1);
}

/**
 * Computes the calendar-day difference in Europe/Rome between two instants,
 * avoiding elapsed-hour rounding issues across midnight, DST, and year boundaries.
 */
export function getRomeCalendarDayDiff(fromDate: Date, toDate: Date): number {
  const from = getRomeDateParts(fromDate);
  const to = getRomeDateParts(toDate);
  const fromUtcMidnight = Date.UTC(from.year, from.month - 1, from.day);
  const toUtcMidnight = Date.UTC(to.year, to.month - 1, to.day);
  return Math.round((toUtcMidnight - fromUtcMidnight) / 86_400_000);
}

export function formatDaysToNextPhase(days: number): string {
  if (days <= 0) return 'Oggi';
  if (days === 1) return '1 giorno';
  return `${days} giorni`;
}

export function formatItalianTime(date: Date): string {
  return italianTimeFormatter.format(date);
}

export function formatItalianShortDate(date: Date): string {
  return italianShortDateFormatter.format(date);
}

export function getMonthSlug(month: number): string {
  return MONTH_SLUGS[month - 1];
}

export function getMonthNameLower(month: number): string {
  return MONTH_SLUGS[month - 1];
}

export function getMonthNameTitle(month: number): string {
  return MONTH_NAMES_IT[month - 1];
}

export function parseMonthSlug(slug: string): number | null {
  const index = MONTH_SLUGS.indexOf(slug as (typeof MONTH_SLUGS)[number]);
  return index >= 0 ? index + 1 : null;
}

export function addDaysToCivilDate(
  year: number,
  month: number,
  day: number,
  deltaDays: number,
): { year: number; month: number; day: number } {
  const dt = new Date(Date.UTC(year, month - 1, day + deltaDays));
  return {
    year: dt.getUTCFullYear(),
    month: dt.getUTCMonth() + 1,
    day: dt.getUTCDate(),
  };
}

export function getCalendarPath(year: number, month: number): string {
  return `/calendario-lunare/${year}/${getMonthSlug(month)}/`;
}
