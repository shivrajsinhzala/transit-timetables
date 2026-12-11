#!/usr/bin/env node
/**
 * Prints timetable facts for writing guides: per system, the earliest and latest services, how
 * many routes run every 15 minutes or better, Sunday coverage, and per-route first/last/gap/trips
 * for the busiest routes. Every number a guide quotes about service levels should come from here,
 * so the guides match the timetable pages they link to.
 *
 *   node scripts/guide-facts.mjs au/melbourne-trams [au/adelaide ...] [--routes 12]
 */
import { getSystem, busiestRoutes, SYSTEM_INDEX, COUNTRIES } from '../src/lib/data.js';
import { clockText } from '../src/lib/format.js';

const args = process.argv.slice(2);
const nIdx = args.indexOf('--routes');
const n = nIdx >= 0 ? Number(args[nIdx + 1]) : 10;
const keys = args.filter((a, i) => !a.startsWith('--') && (nIdx < 0 || i !== nIdx + 1));
const list = keys.length ? keys : SYSTEM_INDEX.map((s) => s.key);

for (const key of list) {
  const sys = getSystem(key);
  if (!sys) { console.log(`# ${key}: not found`); continue; }
  const h24 = Boolean(COUNTRIES[sys.cc]?.h24);
  const t = (m) => (m == null ? '-' : clockText(m, h24) + (m >= 1440 ? ' (next day)' : ''));
  const firstDay = (r) => r.summary?.[r.days[0]?.key];
  const firsts = sys.routes.map((r) => firstDay(r)?.first).filter((m) => m != null && m >= 240);
  const lasts = sys.routes.map((r) => firstDay(r)?.last).filter((m) => m != null);
  const frequent = sys.routes.filter((r) => { const s = firstDay(r); return s?.gap && s.gap <= 15; });
  const sunday = sys.routes.filter((r) => r.days.some((d) => d.days.includes(6)));
  console.log(`# ${sys.name} (${key}) · ${sys.area} · tz ${sys.timezone}`);
  console.log(`routes ${sys.routes.length} · every <=15 min on main day: ${frequent.length} · run on Sunday: ${sunday.length} · data built ${sys.builtOn} · timetable change ${sys.changesOn || 'none announced'}`);
  console.log(`earliest regular start ${t(Math.min(...firsts))} · latest finish ${t(Math.max(...lasts))}`);
  console.log(`day types: ${sys.dayTypes.map((d) => d.label).join(', ')}`);
  for (const { route } of busiestRoutes(key, n)) {
    const parts = route.days.map((d) => {
      const s = route.summary?.[d.key];
      return s ? `${d.label}: ${t(s.first)} to ${t(s.last)}, ${s.trips} trips${s.gap ? `, every ${s.gap} min` : ''}` : null;
    }).filter(Boolean);
    console.log(`- ${route.short || route.label || route.slug} ${route.name ? `(${route.name})` : ''} /${key}/${route.slug}\n    ${parts.join('\n    ')}`);
  }
  console.log('');
}
