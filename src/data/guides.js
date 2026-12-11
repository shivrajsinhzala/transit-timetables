/**
 * Rider guides published on /guides and /guides/<slug>. One file per guide in ./guides/.
 * Adding a guide = adding a file; nothing else to register.
 *
 * Order: newest `published` first, then `order` for the original set.
 * Keep visible text free of en-dashes and em-dashes (verify-build.mjs forbids U+2013 and U+2014).
 */
const modules = import.meta.glob('./guides/*.mjs', { eager: true });

export const GUIDES = Object.values(modules)
  .map((m) => m.default)
  .filter((g) => g && g.slug && (!g.published || g.published <= new Date(Date.now() + 14 * 3600e3).toISOString().slice(0, 10)))
  .sort((a, b) => (b.published || '').localeCompare(a.published || '') || (a.order || 999) - (b.order || 999));
