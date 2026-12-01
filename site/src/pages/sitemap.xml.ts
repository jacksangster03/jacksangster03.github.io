// Bilingual sitemap: every translated page in both languages, each entry listing its alternates (hreflang).
// Design explorations (/explore/) and the /work/ redirect are left out.
import type { APIRoute } from 'astro';
import { LANGS, localise } from '../i18n/config';
import { prominent } from '../data/projects';

export const GET: APIRoute = ({ site }) => {
  const base = (site?.href ?? 'https://jacksangster03.github.io/').replace(/\/$/, '');
  const routes = ['/', '/about/', '/projects/', '/research/', '/activity/', ...prominent.map((p) => `/work/${p.slug}/`), '/privacy/'];
  const alt = (r: string) => [...LANGS.map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${base}${localise(r, l)}"/>`), `<xhtml:link rel="alternate" hreflang="x-default" href="${base}${localise(r, 'en')}"/>`].join('');
  const urls = routes.flatMap((r) => LANGS.map((l) => `<url><loc>${base}${localise(r, l)}</loc>${alt(r)}</url>`));
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
