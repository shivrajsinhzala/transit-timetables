/**
 * Which pages Google may index. The layout (robots meta) and the sitemap filter (astro.config.mjs)
 * both ask `indexable(path)`, so a page can never be indexable in one and not the other.
 *
 * Why so few: on 28 Oct 2026 Google dropped almost the whole site after ~220,000 template pages
 * appeared on a four-week-old host (Phase 1 report). The relaunch offers Google a smaller set of
 * pages that each carry something specific: every country, system and route page with real
 * service, the interchanges, and the deep pages people already search for. Everything else keeps
 * its page and its links for riders, with noindex,follow, and stays out of the sitemaps.
 *
 *   home, about, privacy, country, system   always
 *   route                                    ROUTE_MIN_WEEKLY_TRIPS+ trips a week, or proven demand
 *   stop                                     src/data/indexed-stops.json (scripts/indexed-stops.mjs):
 *                                            the top (1 - MAJOR_STOP_PERCENTILE) of each system's stops
 *                                            by routes served, with MAJOR_STOP_MIN_ROUTES+, or proven
 *   hub (interchange)                        when one of its bays is a major stop, or proven
 *   town to town                             proven demand AND enough service (journey.js indexedPair)
 *   town ("from" list)                       never: a list of links, nothing to quote
 *
 * "Proven demand" is data/index-keep.txt: pages Search Console showed impressions for
 * (scripts/index-keep.mjs).
 */
import fs from 'node:fs';
import path from 'node:path';
import { PRIORITY_ROUTES } from './crosslinks.js';

/** Only high-demand trunk routes (500+ weekly trips, ~70+ departures/day) or curated priority corridors are indexable. */
export const ROUTE_MIN_WEEKLY_TRIPS = 500;
/** Kept for scripts/indexed-stops.mjs compatibility (stop pages are now noindex, follow). */
export const MAJOR_STOP_PERCENTILE = 0.98;
export const MAJOR_STOP_MIN_ROUTES = 3;

const ROOT = process.cwd();
const cache = new Map();
const memo = (k, f) => (cache.has(k) ? cache.get(k) : (cache.set(k, f()), cache.get(k)));
const readJson = (rel) => {
  const file = path.join(ROOT, rel);
  return fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : null;
};

/** Trips a week on a route, from its summary: each of the route's own day groups ("mon-fri",
 * "sat") times the days it covers. The system's day types are per calendar day and do not match. */
export function weeklyTrips(system, route) {
  let n = 0;
  for (const d of route.days || []) n += (route.summary?.[d.key]?.trips || 0) * (d.days?.length || 1);
  return n;
}

/** Slugs of a system's routes with enough service to index. Only the slugs are kept in memory. */
function servedRoutes(key) {
  return memo(`routes:${key}`, () => {
    const s = readJson(`src/data/systems/${key}.json`);
    return new Set(s ? s.routes.filter((r) => weeklyTrips(s, r) >= ROUTE_MIN_WEEKLY_TRIPS).map((r) => r.slug) : []);
  });
}

/** Curated priority routes from src/lib/crosslinks.js, always indexable for their system. */
function priorityRoutes(key) {
  return memo(`priority:${key}`, () => new Set((PRIORITY_ROUTES[key] || []).map((r) => r.slug)));
}

function majorStops() {
  return memo('stops', () => {
    const j = readJson('src/data/indexed-stops.json');
    return j ? Object.fromEntries(Object.entries(j).map(([k, v]) => [k, new Set(v)])) : {};
  });
}
export const isMajorStop = (key, code) => Boolean(majorStops()[key]?.has(String(code)));

/**
 * Whether Google may index the page at `pagePath` (no leading slash, '' for the homepage).
 * Pages that are never for search (404, offline, embed) pass noindex to the layout themselves.
 *
 * Quality-first indexing policy (Dec 2026 AdSense & Search recovery):
 *   - Indexable: homepage, guides (/guides, /guides/*), interactive tools (/last-bus), trust/policy
 *     pages (/about, /contact, /privacy, /disclaimer, /terms, /methodology), country hubs, city/network
 *     hubs, and high-demand trunk routes (500+ weekly trips or curated priority corridors).
 *   - noindex, follow (kept live for riders, excluded from XML sitemaps, zero ads): all stop pages,
 *     all hub/interchange stubs, all town / from-to combo pages, and minor/low-frequency routes.
 */
export function indexable(pagePath) {
  const parts = pagePath.split('/').filter(Boolean);
  if (parts.length <= 2) return true; // home, trust pages, guides, guides/*, country, system
  const key = `${parts[0]}/${parts[1]}`;
  const kind = parts[2];
  if (kind === 'stop' || kind === 'hub' || kind === 'from') return false;
  if (parts.length === 3) return servedRoutes(key).has(kind) || priorityRoutes(key).has(kind); // route
  return false;
}
