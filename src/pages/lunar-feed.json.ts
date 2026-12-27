import type { APIRoute } from 'astro';
import {
  getDayLunarData,
  getMajorEventsInRange,
  getPhaseDescriptionIt,
} from '../lib/astronomy';
import {
  addDaysToCivilDate,
  getCalendarPath,
  getMonthNameLower,
  getRomeDateKey,
  getRomeDateParts,
  romeLocalToUtcDate,
} from '../lib/dates';

export const GET: APIRoute = () => {
  const now = new Date();
  const todayParts = getRomeDateParts(now);
  const buildDateKey = getRomeDateKey(now);

  const days: Record<
    string,
    {
      dateKey: string;
      year: number;
      month: number;
      day: number;
      italianDate: string;
      italianWeekdayDate: string;
      phaseName: string;
      phaseDescription: string;
      phaseAngle: number;
      illumination: number;
      isWaxing: boolean;
      lunarAgeFormatted: string;
      distanceKm: number;
      calendarPath: string;
      calendarLabel: string;
      majorEvent: {
        quarter: number;
        name: string;
        isoTimestamp: string;
        italianDate: string;
        italianTime: string;
      } | null;
    }
  > = {};

  for (let offset = -2; offset <= 45; offset++) {
    const target = addDaysToCivilDate(todayParts.year, todayParts.month, todayParts.day, offset);
    const data = getDayLunarData(target.year, target.month, target.day);
    days[data.dateKey] = {
      dateKey: data.dateKey,
      year: data.year,
      month: data.month,
      day: data.day,
      italianDate: data.italianDate,
      italianWeekdayDate: data.italianWeekdayDate,
      phaseName: data.phaseName,
      phaseDescription: getPhaseDescriptionIt(data.phaseName),
      phaseAngle: Number(data.phaseAngle.toFixed(2)),
      illumination: data.illumination,
      isWaxing: data.isWaxing,
      lunarAgeFormatted: data.lunarAgeFormatted,
      distanceKm: data.distanceKm,
      calendarPath: getCalendarPath(data.year, data.month),
      calendarLabel: `Calendario lunare ${getMonthNameLower(data.month)} ${data.year}`,
      majorEvent: data.majorEvent
        ? {
            quarter: data.majorEvent.quarter,
            name: data.majorEvent.name,
            isoTimestamp: data.majorEvent.isoTimestamp,
            italianDate: data.majorEvent.italianDate,
            italianTime: data.majorEvent.italianTime,
          }
        : null,
    };
  }

  const rangeStart = romeLocalToUtcDate(todayParts.year, todayParts.month, todayParts.day, 0, 0, 0);
  const rangeEnd = new Date(rangeStart.getTime() + 145 * 24 * 60 * 60 * 1000);
  const majorEvents = getMajorEventsInRange(rangeStart, rangeEnd).map((ev) => ({
    quarter: ev.quarter,
    name: ev.name,
    isoTimestamp: ev.isoTimestamp,
    romeDateKey: ev.romeDateKey,
    italianDate: ev.italianDate,
    italianTime: ev.italianTime,
    calendarPath: ev.calendarPath,
  }));

  return new Response(
    JSON.stringify({
      buildDateKey,
      days,
      majorEvents,
    }),
    {
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
      },
    },
  );
};
