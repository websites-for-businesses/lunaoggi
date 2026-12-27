import { getMoonLitPath } from './moon-render';
import { formatDaysToNextPhase, getRomeCalendarDayDiff, getRomeDateKey } from './dates';

interface FeedDay {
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

interface FeedEvent {
  quarter: 0 | 1 | 2 | 3;
  name: string;
  isoTimestamp: string;
  romeDateKey: string;
  italianDate: string;
  italianTime: string;
  calendarPath: string;
}

interface LunarFeed {
  buildDateKey: string;
  days: Record<string, FeedDay>;
  majorEvents: FeedEvent[];
}

const QUARTER_ANGLES: Record<0 | 1 | 2 | 3, number> = {
  0: 0,
  1: 90,
  2: 180,
  3: 270,
};

function setText(selector: string, value: string) {
  document.querySelectorAll<HTMLElement>(selector).forEach((el) => {
    el.textContent = value;
  });
}

function updateMoonSvg(moonId: string, phaseAngle: number, phaseName: string, illumination: number) {
  const pathEl = document.querySelector<SVGPathElement>(`[data-moon-mask-path="${moonId}"]`);
  if (pathEl) {
    pathEl.setAttribute('d', getMoonLitPath(phaseAngle, 100, 100, 94));
  }
  const svgEl = document.querySelector<SVGElement>(`[data-moon-svg="${moonId}"]`);
  if (svgEl && svgEl.getAttribute('role') === 'img') {
    svgEl.setAttribute('aria-label', `${phaseName}, illuminazione ${illumination}%`);
  }
}

function showStaleFallback(buildItalianDate: string) {
  const banner = document.getElementById('stale-data-banner');
  if (banner) {
    banner.classList.remove('hidden');
  }
  setText('[data-stale-date]', buildItalianDate);
  setText('[data-hero-heading-prefix]', `Fase lunare calcolata per il ${buildItalianDate}`);
}

export function initDailyFreshness() {
  const root = document.querySelector<HTMLElement>('[data-build-date-key]');
  if (!root) return;

  let activeDateKey = root.dataset.buildDateKey ?? '';
  const buildItalianDate = root.dataset.buildItalianDate ?? '';
  let cachedFeed: LunarFeed | null = null;
  let lastCheckedKey = activeDateKey;

  async function applyFreshData(currentRomeKey: string) {
    try {
      if (!cachedFeed) {
        const res = await fetch('/lunar-feed.json', { cache: 'no-cache' });
        if (!res.ok) throw new Error('Feed unavailable');
        cachedFeed = (await res.json()) as LunarFeed;
      }

      const dayData = cachedFeed.days[currentRomeKey];
      if (!dayData) {
        showStaleFallback(buildItalianDate);
        return;
      }

      const nowMs = Date.now();
      const upcoming = cachedFeed.majorEvents.filter(
        (ev) => new Date(ev.isoTimestamp).getTime() > nowMs,
      );
      const nextEvent = upcoming[0];
      const nextFull = upcoming.find((ev) => ev.quarter === 2);
      const nextNew = upcoming.find((ev) => ev.quarter === 0);

      // Update Hero & Today metrics
      setText('[data-today-weekday-date]', dayData.italianWeekdayDate);
      setText('[data-today-phase-name]', dayData.phaseName);
      setText('[data-today-phase-desc]', dayData.phaseDescription);
      setText('[data-today-illumination]', `${dayData.illumination}%`);
      setText('[data-today-age]', `${dayData.lunarAgeFormatted} giorni`);
      setText(
        '[data-today-distance]',
        `${new Intl.NumberFormat('it-IT').format(dayData.distanceKm)} km`,
      );

      updateMoonSvg('hero', dayData.phaseAngle, dayData.phaseName, dayData.illumination);

      if (nextEvent) {
        setText('[data-next-phase-name]', nextEvent.name);
        setText('[data-next-phase-date]', `${nextEvent.italianDate} · ${nextEvent.italianTime}`);
        const daysLeft = getRomeCalendarDayDiff(new Date(nowMs), new Date(nextEvent.isoTimestamp));
        setText('[data-days-to-next]', formatDaysToNextPhase(daysLeft));
      }

      // Update Calendar link
      document.querySelectorAll<HTMLAnchorElement>('[data-today-calendar-link]').forEach((a) => {
        a.href = dayData.calendarPath;
      });
      setText('[data-today-calendar-label]', dayData.calendarLabel);

      // Update 4 upcoming event cards
      for (let i = 0; i < 4; i++) {
        const ev = upcoming[i];
        if (!ev) continue;
        setText(`[data-upcoming-name="${i}"]`, ev.name);
        setText(`[data-upcoming-date="${i}"]`, ev.italianDate);
        setText(`[data-upcoming-time="${i}"]`, ev.italianTime);
        updateMoonSvg(`upcoming-${i}`, QUARTER_ANGLES[ev.quarter], ev.name, ev.quarter === 2 ? 100 : ev.quarter === 0 ? 0 : 50);
        const link = document.querySelector<HTMLAnchorElement>(`[data-upcoming-link="${i}"]`);
        if (link) link.href = ev.calendarPath;
      }

      // Update dynamic FAQ answers
      setText(
        '[data-faq-answer="phase-today"]',
        `Oggi (${dayData.italianDate}) la Luna si trova nella fase di ${dayData.phaseName}, con un’illuminazione del ${dayData.illumination}% e un’età lunare di ${dayData.lunarAgeFormatted} giorni dall’ultima Luna nuova.`,
      );
      setText(
        '[data-faq-answer="com-è-luna-oggi"]',
        `Oggi (${dayData.italianDate}) la Luna si trova in fase ${dayData.phaseName.toLowerCase()}, con un’illuminazione del ${dayData.illumination}%. La parte illuminata è visibile ${dayData.isWaxing ? 'sul lato destro' : 'sul lato sinistro'} del disco lunare dall'Italia.`,
      );
      setText(
        '[data-faq-answer="illumination-today"]',
        `L’illuminazione lunare di oggi è pari al ${dayData.illumination}%. Il valore viene calcolato per il fuso orario Europe/Rome usando le efemeridi di astronomy-engine.`,
      );
      if (nextFull) {
        setText(
          '[data-faq-answer="next-full"]',
          `La prossima Luna piena sarà il ${nextFull.italianDate} alle ore ${nextFull.italianTime} (ora italiana).`,
        );
      }
      if (nextNew) {
        setText(
          '[data-faq-answer="next-new"]',
          `La prossima Luna nuova sarà il ${nextNew.italianDate} alle ore ${nextNew.italianTime} (ora italiana).`,
        );
      }
      setText(
        '[data-faq-answer="waxing-or-waning"]',
        dayData.isWaxing
          ? `Oggi la Luna è in fase crescente (${dayData.phaseName}): la parte illuminata visibile dall’Italia è sul lato destro e aumenta verso la Luna piena.`
          : `Oggi la Luna è in fase calante (${dayData.phaseName}): la parte illuminata visibile dall’Italia è sul lato sinistro e diminuisce verso la Luna nuova.`,
      );

      // Update today highlight in calendar grid if present
      document.querySelectorAll<HTMLElement>('[data-cal-date]').forEach((cell) => {
        const isCurrent = cell.dataset.calDate === currentRomeKey;
        cell.classList.toggle('border-2', isCurrent);
        cell.classList.toggle('border-[#8AB8F5]', isCurrent);
        cell.classList.toggle('bg-[#17253D]', isCurrent);
      });

      const banner = document.getElementById('stale-data-banner');
      if (banner) banner.classList.add('hidden');

      activeDateKey = currentRomeKey;
    } catch {
      showStaleFallback(buildItalianDate);
    }
  }

  function checkDate() {
    const currentRomeKey = getRomeDateKey(new Date());
    if (currentRomeKey !== lastCheckedKey) {
      lastCheckedKey = currentRomeKey;
      void applyFreshData(currentRomeKey);
    }
  }

  checkDate();
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      checkDate();
    }
  });
  window.setInterval(checkDate, 60_000);
}
