import assert from 'node:assert/strict';
import test from 'node:test';
import {
  classifyIntermediatePhase,
  getAvailableMonths,
  getDayLunarData,
  getMajorEventsInRange,
  getMonthCalendarData,
  getUpcomingMajorEvents,
  normalizeAngle,
} from '../src/lib/astronomy.ts';
import {
  formatDaysToNextPhase,
  formatItalianWeekdayDate,
  getDaysInMonth,
  getMondayFirstWeekdayIndex,
  getRomeCalendarDayDiff,
  getRomeDateKey,
  getRomeDateParts,
  isLeapYear,
  romeLocalToUtcDate,
} from '../src/lib/dates.ts';
import { getMoonLitPath } from '../src/lib/moon-render.ts';

test('normalizeAngle normalizes negative and >=360 angles to [0, 360)', () => {
  assert.equal(normalizeAngle(0), 0);
  assert.equal(normalizeAngle(360), 0);
  assert.equal(normalizeAngle(-90), 270);
  assert.equal(normalizeAngle(450), 90);
});

test('classifyIntermediatePhase maps quadrants to exact Italian labels', () => {
  assert.equal(classifyIntermediatePhase(45), 'Falce crescente');
  assert.equal(classifyIntermediatePhase(135), 'Gibbosa crescente');
  assert.equal(classifyIntermediatePhase(225), 'Gibbosa calante');
  assert.equal(classifyIntermediatePhase(315), 'Falce calante');
});

test('Europe/Rome civil date around UTC midnight', () => {
  // 2026-12-27 23:30 UTC is 2026-12-28 00:30 CET in Rome
  const d = new Date('2026-12-27T23:30:00Z');
  assert.equal(getRomeDateKey(d), '2026-12-28');
  const parts = getRomeDateParts(d);
  assert.equal(parts.hour, 0);
  assert.equal(parts.minute, 30);
});

test('CET and CEST transitions in Europe/Rome', () => {
  // Winter (CET = UTC+1): 2026-01-15 12:00 Rome -> 11:00 UTC
  const winter = romeLocalToUtcDate(2026, 1, 15, 12, 0, 0);
  assert.equal(winter.toISOString(), '2026-01-15T11:00:00.000Z');

  // Summer (CEST = UTC+2): 2026-07-15 12:00 Rome -> 10:00 UTC
  const summer = romeLocalToUtcDate(2026, 7, 15, 12, 0, 0);
  assert.equal(summer.toISOString(), '2026-07-15T10:00:00.000Z');

  // DST start day 2026-03-29: 12:00 Rome is already CEST (UTC+2)
  const dstStartNoon = romeLocalToUtcDate(2026, 3, 29, 12, 0, 0);
  assert.equal(dstStartNoon.toISOString(), '2026-03-29T10:00:00.000Z');

  // DST end day 2026-10-25: 12:00 Rome is back to CET (UTC+1)
  const dstEndNoon = romeLocalToUtcDate(2026, 10, 25, 12, 0, 0);
  assert.equal(dstEndNoon.toISOString(), '2026-10-25T11:00:00.000Z');
});

test('Leap years and month lengths', () => {
  assert.equal(isLeapYear(2024), true);
  assert.equal(isLeapYear(2026), false);
  assert.equal(isLeapYear(2028), true);
  assert.equal(isLeapYear(1900), false);
  assert.equal(isLeapYear(2000), true);

  assert.equal(getDaysInMonth(2024, 2), 29);
  assert.equal(getDaysInMonth(2026, 2), 28);
  assert.equal(getDaysInMonth(2026, 12), 31);
});

test('Monday-first weekday index', () => {
  // 2026-12-27 is Sunday -> index 6
  assert.equal(getMondayFirstWeekdayIndex(2026, 12, 27), 6);
  // 2026-12-28 is Monday -> index 0
  assert.equal(getMondayFirstWeekdayIndex(2026, 12, 28), 0);
});

test('Major lunar events in December 2026 are chronological and include all 4 quarters', () => {
  const cal = getMonthCalendarData(2026, 12);
  assert.equal(cal.daysInMonth, 31);
  assert.ok(cal.majorEvents.length >= 4);

  for (let i = 1; i < cal.majorEvents.length; i++) {
    assert.ok(cal.majorEvents[i].date.getTime() > cal.majorEvents[i - 1].date.getTime());
  }

  // Verify major event precedence: on a day with a major event, dayData uses it
  for (const ev of cal.majorEvents) {
    const dayData = cal.days[ev.day - 1];
    assert.equal(dayData.phaseName, ev.name);
    assert.equal(dayData.referenceTimeIso, ev.isoTimestamp);
  }
});

test('Known New Moon has lunarAgeDays = 0 and illumination near 0%', () => {
  const events = getMajorEventsInRange(
    new Date('2026-12-01T00:00:00Z'),
    new Date('2026-12-31T23:59:59Z'),
  );
  const newMoon = events.find((e) => e.quarter === 0);
  assert.ok(newMoon, 'Expected a New Moon in December 2026');
  const dayData = getDayLunarData(newMoon.year, newMoon.month, newMoon.day);
  assert.equal(dayData.phaseName, 'Luna nuova');
  assert.equal(dayData.lunarAgeDays, 0);
  assert.ok(dayData.illumination <= 1);
});

test('Known Full Moon has illumination near 100% and lunar age ~14-15 days', () => {
  const events = getMajorEventsInRange(
    new Date('2026-12-01T00:00:00Z'),
    new Date('2026-12-31T23:59:59Z'),
  );
  const fullMoon = events.find((e) => e.quarter === 2);
  assert.ok(fullMoon, 'Expected a Full Moon in December 2026');
  const dayData = getDayLunarData(fullMoon.year, fullMoon.month, fullMoon.day);
  assert.equal(dayData.phaseName, 'Luna piena');
  assert.ok(dayData.illumination >= 99);
  assert.ok(dayData.lunarAgeDays > 13 && dayData.lunarAgeDays < 16.5);
});

test('getUpcomingMajorEvents returns 4 strictly future chronological events', () => {
  const ref = new Date('2026-12-27T10:00:00Z');
  const upcoming = getUpcomingMajorEvents(ref, 4);
  assert.equal(upcoming.length, 4);
  for (let i = 0; i < upcoming.length; i++) {
    assert.ok(upcoming[i].date.getTime() > ref.getTime());
    if (i > 0) {
      assert.ok(upcoming[i].date.getTime() > upcoming[i - 1].date.getTime());
    }
  }
});

test('getAvailableMonths generates 24 months for current and following year', () => {
  const months = getAvailableMonths(2026);
  assert.equal(months.length, 24);
  assert.equal(months[0].path, '/calendario-lunare/2026/gennaio/');
  assert.equal(months[23].path, '/calendario-lunare/2027/dicembre/');
});

test('getMoonLitPath agrees with phase geometry', () => {
  assert.equal(getMoonLitPath(0), '');
  assert.ok(getMoonLitPath(180).includes('A 94 94 0 1 1'));
  assert.ok(getMoonLitPath(90).includes('A 94 94 0 0 1'));
  assert.ok(getMoonLitPath(270).includes('A 94 94 0 0 0'));
});

test('getRomeCalendarDayDiff handles Dec 27->30, same-day, midnight, DST, and year rollover', () => {
  const dec27 = romeLocalToUtcDate(2026, 12, 27, 12, 0, 0);
  const dec30 = romeLocalToUtcDate(2026, 12, 30, 20, 0, 0);
  assert.equal(getRomeCalendarDayDiff(dec27, dec30), 3);
  assert.equal(formatDaysToNextPhase(3), '3 giorni');

  const dec27Morning = romeLocalToUtcDate(2026, 12, 27, 1, 0, 0);
  const dec27Night = romeLocalToUtcDate(2026, 12, 27, 23, 50, 0);
  assert.equal(getRomeCalendarDayDiff(dec27Morning, dec27Night), 0);
  assert.equal(formatDaysToNextPhase(0), 'Oggi');

  const beforeMidnight = romeLocalToUtcDate(2026, 12, 27, 23, 55, 0);
  const afterMidnight = romeLocalToUtcDate(2026, 12, 28, 0, 5, 0);
  assert.equal(getRomeCalendarDayDiff(beforeMidnight, afterMidnight), 1);
  assert.equal(formatDaysToNextPhase(1), '1 giorno');

  const dec31 = romeLocalToUtcDate(2026, 12, 31, 10, 0, 0);
  const jan1 = romeLocalToUtcDate(2027, 1, 1, 22, 0, 0);
  assert.equal(getRomeCalendarDayDiff(dec31, jan1), 1);

  const mar28 = romeLocalToUtcDate(2026, 3, 28, 12, 0, 0);
  const mar30 = romeLocalToUtcDate(2026, 3, 30, 12, 0, 0);
  assert.equal(getRomeCalendarDayDiff(mar28, mar30), 2);
});

test('formatItalianWeekdayDate keeps month lowercase', () => {
  const dec27 = romeLocalToUtcDate(2026, 12, 27, 12, 0, 0);
  assert.equal(formatItalianWeekdayDate(dec27), 'Domenica 27 dicembre 2026');
});
