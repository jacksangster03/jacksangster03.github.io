// Languages, URLs and locale formatting. English is the default and keeps its unprefixed URLs;
// Spanish lives under /es/. Route paths are shared: /about/ <-> /es/about/.

export const LANGS = ['en', 'es'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'en';

export const LOCALE: Record<Lang, { html: string; og: string; intl: string; name: string; short: string }> = {
  en: { html: 'en-GB', og: 'en_GB', intl: 'en-GB', name: 'English', short: 'EN' },
  es: { html: 'es-ES', og: 'es_ES', intl: 'es-ES', name: 'Español', short: 'ES' },
};

/** Language of a URL path: /es/... is Spanish, everything else English. */
export const langFromPath = (pathname: string): Lang => (pathname === '/es' || pathname.startsWith('/es/') ? 'es' : 'en');

/** Route path without the language prefix: /es/about/ -> /about/. */
export const routeOf = (pathname: string): string => (langFromPath(pathname) === 'es' ? pathname.slice(3) || '/' : pathname);

/** URL of a route in a language: localise('/about/', 'es') -> /es/about/. Hashes and queries pass through. */
export const localise = (route: string, lang: Lang): string => {
  if (lang === DEFAULT_LANG || !route.startsWith('/')) return route;
  return route === '/' ? '/es/' : `/es${route}`;
};

/** Rest parameter for the [...lang] page routes: undefined is English (root), 'es' is Spanish. */
export const langPaths = () => LANGS.map((l) => ({ params: { lang: l === DEFAULT_LANG ? undefined : l } }));
export const langParam = (p: string | undefined): Lang => (p === 'es' ? 'es' : 'en');

// ── Locale-aware formatting ────────────────────────────────────────────

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** "Jun – Sep 2026" -> "jun – sept 2026" in Spanish; month names come from Intl, years and dashes are kept. */
export function fmtPeriod(s: string, lang: Lang): string {
  if (lang === 'en') return s;
  return s.replace(/\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\b/g, (m) =>
    new Intl.DateTimeFormat(LOCALE[lang].intl, { month: 'short', timeZone: 'UTC' }).format(new Date(Date.UTC(2026, MONTHS.indexOf(m), 15))).replace('.', ''),
  );
}

/** Numbers inside a short metric value: "0.64" -> "0,64", "2,210" -> "2.210", "90%" -> "90 %" in Spanish. */
export function fmtValue(s: string, lang: Lang): string {
  if (lang === 'en') return s;
  // useGrouping 'always': 2.210 rather than the 2210 that es-ES gives four-digit numbers by default
  const nf = (n: number, frac: number) => new Intl.NumberFormat(LOCALE[lang].intl, { minimumFractionDigits: frac, maximumFractionDigits: frac, useGrouping: 'always' } as Intl.NumberFormatOptions).format(n);
  return s
    .replace(/\d{1,3}(?:,\d{3})+(?:\.\d+)?|\d+\.\d+/g, (tok) => {
      const frac = tok.includes('.') ? tok.split('.')[1].length : 0;
      return nf(Number(tok.replace(/,/g, '')), frac);
    })
    .replace(/(\d)%/g, '$1 %');
}

/** Short date for an ISO timestamp, e.g. "3 Dec" / "3 dic". */
export const fmtDay = (iso: string, lang: Lang) => new Date(iso).toLocaleDateString(LOCALE[lang].intl, { day: 'numeric', month: 'short' }).replace('.', '');
