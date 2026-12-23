/**
 * Which pages Google may index. The layout (robots meta) and the sitemap filter (astro.config.mjs)
 * both ask `indexable(path)`, so a page can never be indexable in one and not the other.
 *
 * Why so few: Google demoted the whole site twice after large template launches (29 Oct 2026 on
 * transit.shivrajsinh.in, 25 Nov 2026 on this domain), and AdSense called it low value content. So
 * Google is offered a small set we can keep genuinely good:
 *
 *   home, trust pages, guides, countries   always
 *   network and route pages                only those listed in src/data/google-pages.json
 *   everything else                        never
 *
 * The list was picked on 23 Dec 2026 from the pages people really opened (GA4) and saw in Search
 * (GSC). It is a fixed list on purpose: the rule before it, 500+ trips a week, moved 200 pages in
 * and out of Google when the Christmas feeds came in short. Every other page stays online for
 * riders with noindex,follow, stays out of the sitemaps, and carries no ads.
 */
import fs from 'node:fs';
import path from 'node:path';

const listed = new Set(JSON.parse(fs.readFileSync(path.join(process.cwd(), 'src/data/google-pages.json'), 'utf8')));

/** The routes of a system that Google may index, in the list's order. */
export const listedRoutes = (key) => [...listed].filter((p) => p.startsWith(`${key}/`)).map((p) => p.slice(key.length + 1));
/** Whether this network or route page is on the list. */
export const isListed = (pagePath) => listed.has(pagePath);

/**
 * Whether Google may index the page at `pagePath` (no leading slash, '' for the homepage).
 * Pages that are never for search (404, offline, embed) pass noindex to the layout themselves.
 */
export function indexable(pagePath) {
  const parts = pagePath.split('/').filter(Boolean);
  return parts.length <= 1 || parts[0] === 'guides' || listed.has(parts.join('/'));
}
