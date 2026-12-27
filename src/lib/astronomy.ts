import {
  Body,
  Illumination,
  MoonPhase,
  NextMoonQuarter,
  SearchMoonPhase,
  SearchMoonQuarter,
} from 'astronomy-engine';
import {
  formatDateKey,
  formatItalianDate,
  formatItalianTime,
  formatItalianWeekdayDate,
  getCalendarPath,
  getDaysInMonth,
  getMondayFirstWeekdayIndex,
  getMonthNameLower,
  getMonthNameTitle,
  getMonthSlug,
  getRomeDateKey,
  getRomeDateParts,
  romeLocalToUtcDate,
} from './dates.ts';

export type LunarPhaseName =
  | 'Luna nuova'
  | 'Falce crescente'
  | 'Primo quarto'
  | 'Gibbosa crescente'
  | 'Luna piena'
  | 'Gibbosa calante'
  | 'Ultimo quarto'
  | 'Falce calante';

export type MajorPhaseName = 'Luna nuova' | 'Primo quarto' | 'Luna piena' | 'Ultimo quarto';

export interface MajorLunarEvent {
  quarter: 0 | 1 | 2 | 3;
  name: MajorPhaseName;
  date: Date;
  isoTimestamp: string;
  romeDateKey: string;
  year: number;
  month: number;
  day: number;
  italianDate: string;
  italianTime: string;
  calendarPath: string;
}

export interface DayLunarData {
  dateKey: string;
  year: number;
  month: number;
  day: number;
  referenceTimeIso: string;
  italianDate: string;
  italianWeekdayDate: string;
  phaseName: LunarPhaseName;
  phaseAngle: number;
  illumination: number;
  illuminationFraction: number;
  isWaxing: boolean;
  lunarAgeDays: number;
  lunarAgeFormatted: string;
  distanceKm: number;
  majorEvent: MajorLunarEvent | null;
}

export interface MonthCalendarCell {
  kind: 'empty' | 'day';
  dayData?: DayLunarData;
}

export interface MonthCalendarData {
  year: number;
  month: number;
  monthSlug: string;
  monthNameLower: string;
  monthNameTitle: string;
  daysInMonth: number;
  leadingEmptyCells: number;
  days: DayLunarData[];
  cells: MonthCalendarCell[];
  majorEvents: MajorLunarEvent[];
  fullMoons: MajorLunarEvent[];
  newMoons: MajorLunarEvent[];
  firstQuarters: MajorLunarEvent[];
  lastQuarters: MajorLunarEvent[];
}

export interface AvailableMonth {
  year: number;
  month: number;
  slug: string;
  nameLower: string;
  nameTitle: string;
  path: string;
}

const AU_IN_KM = 149_597_870.7;

const QUARTER_NAMES: Record<0 | 1 | 2 | 3, MajorPhaseName> = {
  0: 'Luna nuova',
  1: 'Primo quarto',
  2: 'Luna piena',
  3: 'Ultimo quarto',
};

const italianAgeFormatter = new Intl.NumberFormat('it-IT', {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});

export function normalizeAngle(angle: number): number {
  const normalized = ((angle % 360) + 360) % 360;
  return normalized === 360 ? 0 : normalized;
}

export function classifyIntermediatePhase(angle: number): LunarPhaseName {
  const a = normalizeAngle(angle);
  if (a < 90) return 'Falce crescente';
  if (a < 180) return 'Gibbosa crescente';
  if (a < 270) return 'Gibbosa calante';
  return 'Falce calante';
}

export function formatLunarAge(days: number): string {
  return italianAgeFormatter.format(Math.max(0, days));
}

function toMajorEvent(quarter: 0 | 1 | 2 | 3, date: Date): MajorLunarEvent {
  const parts = getRomeDateParts(date);
  return {
    quarter,
    name: QUARTER_NAMES[quarter],
    date,
    isoTimestamp: date.toISOString(),
    romeDateKey: formatDateKey(parts.year, parts.month, parts.day),
    year: parts.year,
    month: parts.month,
    day: parts.day,
    italianDate: formatItalianDate(date),
    italianTime: formatItalianTime(date),
    calendarPath: getCalendarPath(parts.year, parts.month),
  };
}

/**
 * Returns all major lunar quarter events whose UTC timestamp falls inside [startUtc, endUtc].
 */
export function getMajorEventsInRange(startUtc: Date, endUtc: Date): MajorLunarEvent[] {
  const events: MajorLunarEvent[] = [];
  const searchStart = new Date(startUtc.getTime() - 24 * 60 * 60 * 1000);
  let mq = SearchMoonQuarter(searchStart);
  while (mq.time.date.getTime() <= endUtc.getTime()) {
    if (mq.time.date.getTime() >= startUtc.getTime()) {
      events.push(toMajorEvent(mq.quarter as 0 | 1 | 2 | 3, mq.time.date));
    }
    mq = NextMoonQuarter(mq);
  }
  return events;
}

/**
 * Computes lunar data for a single civil day in Europe/Rome.
 * Rule: if a major phase occurs on that Europe/Rome date, use that major phase and its
 * exact timestamp as referenceTime; otherwise use 12:00 Europe/Rome local time.
 */
export function getDayLunarData(
  year: number,
  month: number,
  day: number,
  precomputedMajorEvent?: MajorLunarEvent | null,
): DayLunarData {
  const dateKey = formatDateKey(year, month, day);

  let majorEvent: MajorLunarEvent | null = null;
  if (precomputedMajorEvent !== undefined) {
    majorEvent = precomputedMajorEvent;
  } else {
    const dayStart = romeLocalToUtcDate(year, month, day, 0, 0, 0);
    const dayEnd = new Date(romeLocalToUtcDate(year, month, day, 23, 59, 59).getTime() + 999);
    const events = getMajorEventsInRange(dayStart, dayEnd);
    majorEvent = events.find((ev) => ev.romeDateKey === dateKey) ?? null;
  }

  const referenceTime = majorEvent ? majorEvent.date : romeLocalToUtcDate(year, month, day, 12, 0, 0);
  const phaseAngle = normalizeAngle(MoonPhase(referenceTime));
  const illumInfo = Illumination(Body.Moon, referenceTime);
  const illuminationFraction = Math.min(1, Math.max(0, illumInfo.phase_fraction));
  const illumination = Math.min(100, Math.max(0, Math.round(illuminationFraction * 100)));

  const phaseName: LunarPhaseName = majorEvent
    ? majorEvent.name
    : classifyIntermediatePhase(phaseAngle);

  // Use exact phase angle for waxing vs waning; at New Moon (0°), moon is about to wax.
  const isWaxing = phaseAngle < 180;

  let lunarAgeDays = 0;
  if (majorEvent?.quarter === 0) {
    lunarAgeDays = 0;
  } else {
    const prevNewMoon = SearchMoonPhase(0, new Date(referenceTime.getTime() + 1000), -35);
    if (prevNewMoon) {
      lunarAgeDays = Math.max(0, (referenceTime.getTime() - prevNewMoon.date.getTime()) / 86_400_000);
    }
  }

  const distanceKm = Math.round(illumInfo.geo_dist * AU_IN_KM);

  return {
    dateKey,
    year,
    month,
    day,
    referenceTimeIso: referenceTime.toISOString(),
    italianDate: formatItalianDate(referenceTime),
    italianWeekdayDate: formatItalianWeekdayDate(referenceTime),
    phaseName,
    phaseAngle,
    illumination,
    illuminationFraction,
    isWaxing,
    lunarAgeDays,
    lunarAgeFormatted: formatLunarAge(lunarAgeDays),
    distanceKm,
    majorEvent,
  };
}

/**
 * Returns the next `count` major lunar events strictly after `fromDate`.
 */
export function getUpcomingMajorEvents(fromDate: Date, count = 4): MajorLunarEvent[] {
  const events: MajorLunarEvent[] = [];
  let mq = SearchMoonQuarter(fromDate);
  while (events.length < count) {
    if (mq.time.date.getTime() > fromDate.getTime()) {
      events.push(toMajorEvent(mq.quarter as 0 | 1 | 2 | 3, mq.time.date));
    }
    mq = NextMoonQuarter(mq);
  }
  return events;
}

/**
 * Returns all major lunar events within the next `days` days after `fromDate`.
 */
export function getMajorEventsNextDays(fromDate: Date, days = 90): MajorLunarEvent[] {
  const endUtc = new Date(fromDate.getTime() + days * 24 * 60 * 60 * 1000);
  return getMajorEventsInRange(fromDate, endUtc);
}

/**
 * Returns any major event that occurred earlier on the same Europe/Rome date as `now`.
 */
export function getTodaysPastMajorEvent(now: Date): MajorLunarEvent | null {
  const parts = getRomeDateParts(now);
  const dayStart = romeLocalToUtcDate(parts.year, parts.month, parts.day, 0, 0, 0);
  if (now.getTime() <= dayStart.getTime()) return null;
  const events = getMajorEventsInRange(dayStart, now);
  const todayKey = getRomeDateKey(now);
  return events.find((e) => e.romeDateKey === todayKey) ?? null;
}

export function getMonthCalendarData(year: number, month: number): MonthCalendarData {
  const daysInMonth = getDaysInMonth(year, month);
  const leadingEmptyCells = getMondayFirstWeekdayIndex(year, month, 1);

  const monthStartUtc = romeLocalToUtcDate(year, month, 1, 0, 0, 0);
  const monthEndUtc = new Date(
    romeLocalToUtcDate(year, month, daysInMonth, 23, 59, 59).getTime() + 999,
  );
  const allMonthEvents = getMajorEventsInRange(monthStartUtc, monthEndUtc).filter(
    (ev) => ev.year === year && ev.month === month,
  );

  const eventByDateKey = new Map<string, MajorLunarEvent>();
  for (const ev of allMonthEvents) {
    if (!eventByDateKey.has(ev.romeDateKey)) {
      eventByDateKey.set(ev.romeDateKey, ev);
    }
  }

  const days: DayLunarData[] = [];
  for (let day = 1; day <= daysInMonth; day++) {
    const key = formatDateKey(year, month, day);
    days.push(getDayLunarData(year, month, day, eventByDateKey.get(key) ?? null));
  }

  const cells: MonthCalendarCell[] = [];
  for (let i = 0; i < leadingEmptyCells; i++) {
    cells.push({ kind: 'empty' });
  }
  for (const dayData of days) {
    cells.push({ kind: 'day', dayData });
  }

  return {
    year,
    month,
    monthSlug: getMonthSlug(month),
    monthNameLower: getMonthNameLower(month),
    monthNameTitle: getMonthNameTitle(month),
    daysInMonth,
    leadingEmptyCells,
    days,
    cells,
    majorEvents: allMonthEvents,
    fullMoons: allMonthEvents.filter((e) => e.quarter === 2),
    newMoons: allMonthEvents.filter((e) => e.quarter === 0),
    firstQuarters: allMonthEvents.filter((e) => e.quarter === 1),
    lastQuarters: allMonthEvents.filter((e) => e.quarter === 3),
  };
}

export function getAvailableMonths(baseYear: number): AvailableMonth[] {
  const months: AvailableMonth[] = [];
  for (const year of [baseYear, baseYear + 1]) {
    for (let month = 1; month <= 12; month++) {
      months.push({
        year,
        month,
        slug: getMonthSlug(month),
        nameLower: getMonthNameLower(month),
        nameTitle: getMonthNameTitle(month),
        path: getCalendarPath(year, month),
      });
    }
  }
  return months;
}

export function getPhaseDescriptionIt(phaseName: LunarPhaseName): string {
  switch (phaseName) {
    case 'Luna nuova':
      return 'La Luna si trova tra la Terra e il Sole: il lato rivolto verso di noi non è illuminato e il disco lunare appare quasi completamente scuro.';
    case 'Falce crescente':
      return 'Dopo la Luna nuova, una sottile falce luminosa inizia a comparire sul lato destro nell’emisfero boreale, crescendo sera dopo sera.';
    case 'Primo quarto':
      return 'Metà del disco lunare è illuminata sul lato destro: la Luna è a metà del percorso tra Luna nuova e Luna piena.';
    case 'Gibbosa crescente':
      return 'Oltre metà della superficie lunare visibile è illuminata sul lato destro e si avvicina al culmine della Luna piena.';
    case 'Luna piena':
      return 'La Terra si trova tra il Sole e la Luna, che mostra l’intero disco illuminato per tutta la notte.';
    case 'Gibbosa calante':
      return 'Dopo la Luna piena, l’illuminazione inizia a ridursi dal bordo destro restando ampia sul lato sinistro.';
    case 'Ultimo quarto':
      return 'Metà del disco lunare è illuminata sul lato sinistro: la Luna prosegue la sua fase calante verso la Luna nuova.';
    case 'Falce calante':
      return 'Rimane visibile solo una sottile falce illuminata sul lato sinistro, osservabile soprattutto nelle ore che precedono l’alba.';
  }
}
