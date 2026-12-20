/**
 * The words at the top of a route page, written from its timetable. Every number here is read
 * from the route's own data; nothing is filled in. The sentence shape follows what kind of service
 * the route is, so a turn-up-and-go tram, an hourly country bus and a two-trip school run do not
 * read as the same paragraph with the numbers swapped:
 *
 *   frequent  (daytime gap <= 12 min)  "turn up and go"
 *   regular   (<= 20 min)              "every N min most of the day"
 *   half-hour (<= 35 min)              "about every half hour"
 *   hourly    (<= 75 min)              "roughly hourly, so plan around the times"
 *   sparse    (no gap, or longer)      the trips are listed: "N buses: 7:05 am, ..."
 */
import { every, plural } from './format.js';
import { networkFareNote, melbourneTramInfo } from './crosslinks.js';

export function serviceClass(summary) {
  const gap = summary?.gap;
  if (!gap) return 'sparse';
  if (gap <= 12) return 'frequent';
  if (gap <= 20) return 'regular';
  if (gap <= 35) return 'halfhour';
  if (gap <= 75) return 'hourly';
  return 'sparse';
}

/** Typical end-to-end minutes of a direction on a day: the median of first-to-last-column times. */
export function endToEnd(dir, dayKey) {
  const rows = dir?.schedules?.[dayKey] || [];
  const d = rows
    .map((r) => (r[0] != null && r.at(-1) != null ? r.at(-1) - r[0] : null))
    .filter((x) => x != null && x > 0)
    .sort((a, b) => a - b);
  return d.length ? d[Math.floor(d.length / 2)] : null;
}

export function minutesText(m) {
  if (m == null) return '';
  if (m < 60) return `${m} minutes`;
  const h = Math.floor(m / 60), r = m % 60;
  return `${h} hour${h > 1 ? 's' : ''}${r ? ` ${r} minutes` : ''}`;
}

const pct = (a, b) => (b ? Math.round((100 * a) / b) : 0);

/**
 * The intro sentences after the first one (which names the route and where it goes).
 * ctx: { route, t (clock), v (vehicle word), stopW, longest (direction), mainDay, mainSummary }
 */
export function routeIntro({ route, t, v, stopW, longest, mainDay, mainSummary }) {
  const vs = plural(v);
  const out = [];
  const cls = serviceClass(mainSummary);
  const once = mainSummary.first === mainSummary.last;
  const day = mainDay.label;

  if (once) {
    out.push(`${day}, it runs once, at ${t(mainSummary.first)}.`);
  } else if (cls === 'frequent') {
    out.push(`${day}, it is a turn-up-and-go service: ${every(mainSummary.gap)} through the day, from ${t(mainSummary.first)} until the last ${v} at ${t(mainSummary.last)}, ${mainSummary.trips} ${vs} in all.`);
  } else if (cls === 'regular') {
    out.push(`${day}, there is a ${v} ${every(mainSummary.gap)} for most of the day, ${mainSummary.trips} in all between ${t(mainSummary.first)} and ${t(mainSummary.last)}.`);
  } else if (cls === 'halfhour') {
    out.push(`${day}, ${vs} come about every half hour (${every(mainSummary.gap)} at midday): ${mainSummary.trips} between ${t(mainSummary.first)} and ${t(mainSummary.last)}.`);
  } else if (cls === 'hourly') {
    out.push(`${day}, the service is roughly hourly (${every(mainSummary.gap)}), so it is worth planning around the times: the first leaves at ${t(mainSummary.first)} and the last at ${t(mainSummary.last)}.`);
  } else {
    out.push(`${day}, there ${mainSummary.trips === 1 ? 'is 1 trip' : `are ${mainSummary.trips} trips`}, the first at ${t(mainSummary.first)} and the last at ${t(mainSummary.last)}.`);
  }

  // Weekends, measured against the main day's trips.
  const sat = route.days.find((d) => d.days?.includes(5));
  const sun = route.days.find((d) => d.days?.includes(6));
  const satS = sat && route.summary[sat.key];
  const sunS = sun && route.summary[sun.key];
  if (sat === mainDay || sun === mainDay) {
    // A route whose main timetable covers the weekend too says nothing more about it.
  } else if (!satS && !sunS) {
    out.push(`There is no weekend service.`);
  } else {
    // Trip counts only: with night services a weekend "first" and "last" (2:28 am to 3:28 am) misleads.
    const weekdayMain = [0, 1, 2, 3, 4].every((i) => mainDay.days?.includes(i));
    const base = weekdayMain ? 'weekdays' : day;
    const share = (s) => pct(s.trips, mainSummary.trips);
    if (satS && sunS && sat === sun) {
      out.push(share(satS) >= 90
        ? `Weekends are much the same, ${satS.trips} trips a day.`
        : `At weekends it runs ${satS.trips} ${satS.trips === 1 ? 'trip' : 'trips'} a day, about ${share(satS)}% of ${base}.`);
    } else if (satS && sunS && share(satS) >= 90 && share(sunS) >= 90) {
      out.push(`Weekends are much the same: ${satS.trips} trips on Saturday and ${sunS.trips} on Sunday.`);
    } else {
      const parts = [satS ? `${satS.trips} on Saturday` : 'none on Saturday', sunS ? `${sunS.trips} on Sunday` : 'none on Sunday'];
      out.push(`Weekend ${vs}: ${parts.join(' and ')}${satS || sunS ? `, against ${mainSummary.trips} on ${base}` : ''}.`);
    }
  }

  const e2e = endToEnd(longest, mainDay.key);
  const stopsText = `${longest.stops.length} ${stopW}s`;
  if (e2e) out.push(`End to end it takes about ${minutesText(e2e)} and calls at ${stopsText}.`);
  else out.push(`The longest direction calls at ${stopsText}.`);
  return out.join(' ');
}

/**
 * Unique data-driven operational insights derived directly from a route's schedule matrix:
 * peak vs off-peak run time, late-night or weekend cutoff differences, and partial trips.
 */
export function routeInsights({ system, route, longest, mainDay, mainSummary, t, v, stopW = 'stop' }) {
  const insights = [];
  const rows = longest?.schedules?.[mainDay.key] || [];
  const timed = rows
    .filter((r) => r[0] != null && r.at(-1) != null && r.at(-1) > r[0])
    .map((r) => ({ start: r[0], dur: r.at(-1) - r[0] }));
  const medianOf = (arr) => {
    if (!arr.length) return null;
    const s = [...arr].sort((a, b) => a - b);
    return s[Math.floor(s.length / 2)];
  };
  const peak = timed.filter((x) => (x.start >= 420 && x.start <= 570) || (x.start >= 960 && x.start <= 1110)).map((x) => x.dur);
  const offPeak = timed.filter((x) => (x.start > 570 && x.start < 960) || x.start >= 1170).map((x) => x.dur);
  const peakMed = medianOf(peak);
  const offMed = medianOf(offPeak);
  const allMed = medianOf(timed.map((x) => x.dur));

  const spanMins = mainSummary.last > mainSummary.first ? mainSummary.last - mainSummary.first : 0;
  const timingPts = longest?.columns?.length || 0;
  if (spanMins >= 60 && longest?.stops?.length) {
    insights.push(`Daily operating span: ${mainDay.label} service covers ${minutesText(spanMins)} (${t(mainSummary.first)} to ${t(mainSummary.last)}), serving ${longest.stops.length} ${stopW}s${timingPts > 2 ? ` including ${timingPts} scheduled timing points` : ''}.`);
  }

  // Peak vs off-peak headway (departure frequency) computed directly from first-stop departure times.
  const starts = rows.map((r) => r.find((val) => val != null)).filter((val) => val != null).sort((a, b) => a - b);
  const gapMedian = (arr) => {
    const gaps = arr.slice(1).map((m, i) => m - arr[i]).filter((g) => g > 0 && g <= 120);
    return gaps.length >= 2 ? medianOf(gaps) : null;
  };
  const amPeakStarts = starts.filter((m) => m >= 420 && m <= 570);
  const pmPeakStarts = starts.filter((m) => m >= 960 && m <= 1110);
  const peakGaps = [
    ...amPeakStarts.slice(1).map((m, i) => m - amPeakStarts[i]),
    ...pmPeakStarts.slice(1).map((m, i) => m - pmPeakStarts[i]),
  ].filter((g) => g > 0 && g <= 120);
  const peakHeadway = peakGaps.length >= 2 ? medianOf(peakGaps) : null;
  const offPeakHeadway = gapMedian(starts.filter((m) => m > 570 && m < 960));
  if (peakHeadway != null && offPeakHeadway != null) {
    if (peakHeadway < offPeakHeadway) {
      insights.push(`Peak vs off-peak frequency: ${mainDay.label} peak departures (7:00 to 9:30 and 16:00 to 18:30) average ${every(peakHeadway)}, tightening from ${every(offPeakHeadway)} during midday off-peak hours.`);
    } else if (peakHeadway === offPeakHeadway) {
      insights.push(`Consistent daytime frequency: ${mainDay.label} service holds steady at ${every(peakHeadway)} across both rush hours and midday off-peak periods.`);
    } else {
      insights.push(`Daytime headway: ${mainDay.label} departures average ${every(peakHeadway)} during rush hours and ${every(offPeakHeadway)} at midday.`);
    }
  } else if (peakHeadway != null) {
    insights.push(`Peak frequency: ${mainDay.label} rush-hour departures average ${every(peakHeadway)}.`);
  }

  if (peak.length >= 2 && offPeak.length >= 2 && peakMed != null && offMed != null && Math.abs(peakMed - offMed) >= 3) {
    if (peakMed > offMed) {
      insights.push(`Rush-hour travel impact: peak journeys (07:00 to 09:30 and 16:00 to 18:30) average ${minutesText(peakMed)}, about ${minutesText(peakMed - offMed)} longer than off-peak runs (${minutesText(offMed)}).`);
    } else {
      insights.push(`Consistent peak running: peak departures average ${minutesText(peakMed)} end to end compared to ${minutesText(offMed)} off-peak.`);
    }
  } else if (allMed != null) {
    insights.push(`Scheduled end-to-end runtime stays close to ${minutesText(allMed)} across all ${longest.stops.length} ${stopW}s along the main direction.`);
  }

  // Cutoff and volume comparison across weekday vs Saturday / Sunday
  const sat = route.days.find((d) => d.days?.includes(5));
  const sun = route.days.find((d) => d.days?.includes(6));
  const sunS = sun && route.summary[sun.key];
  const satS = sat && route.summary[sat.key];
  if (sat !== mainDay && sun !== mainDay && (satS || sunS)) {
    const wkndParts = [];
    if (satS) wkndParts.push(`Saturday runs ${satS.trips} trips (${t(satS.first)} to ${t(satS.last)}${satS.gap ? `, ${every(satS.gap)}` : ''})`);
    else wkndParts.push('no Saturday service');
    if (sunS) wkndParts.push(`Sunday runs ${sunS.trips} trips (${t(sunS.first)} to ${t(sunS.last)}${sunS.gap ? `, ${every(sunS.gap)}` : ''})`);
    else wkndParts.push('no Sunday service');
    insights.push(`Weekday vs weekend comparison: ${mainDay.label} operates ${mainSummary.trips} trips, while ${wkndParts.join(' and ')}.`);
  }
  if (mainSummary.last >= 1440) {
    insights.push(`Late-night service: ${mainDay.label} trips continue past midnight until ${t(mainSummary.last)} (part of the same operating day).`);
  } else if (sunS && sun !== mainDay) {
    const diff = mainSummary.last - sunS.last;
    if (diff >= 15) {
      insights.push(`Earlier Sunday finish: Sunday's last ${v} departs at ${t(sunS.last)}, which is ${minutesText(diff)} earlier than ${mainDay.label} (${t(mainSummary.last)}).`);
    } else if (satS && sat !== mainDay && mainSummary.last - satS.last >= 15) {
      insights.push(`Earlier Saturday finish: Saturday's last ${v} leaves at ${t(satS.last)} compared to ${t(mainSummary.last)} on ${mainDay.label}.`);
    }
  }

  // Short-turn trips (trips missing timing columns)
  const partialCount = rows.filter((r) => r.some((cell) => cell == null)).length;
  if (partialCount > 0 && rows.length > partialCount) {
    insights.push(`Partial & short-turn trips: ${partialCount} of ${rows.length} ${mainDay.label} departures start midway or terminate early (cells marked '-' in the table do not stop there).`);
  }

  const tram = system?.key === 'au/melbourne-trams' ? melbourneTramInfo(route.slug) : null;
  if (tram) {
    insights.push(`Melbourne Tram Corridor: ${tram.corridor.title}. ${tram.corridor.summary}`);
    insights.push(tram.freeZoneNote);
    if (tram.nightNote) insights.push(tram.nightNote);
  } else {
    const fareNote = system ? networkFareNote(system) : '';
    if (fareNote) insights.push(fareNote);
  }

  return insights;
}
