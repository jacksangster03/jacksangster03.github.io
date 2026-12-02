// Build-time translation checks, run once per build from the layout. The build fails if:
//  - a Spanish entry is missing for a project, activity item or profile entry, or a list has a different length;
//  - a Spanish string is empty;
//  - the numbers in a Spanish text differ from the numbers in its English source (after converting 0,69 -> 0.69,
//    18.000 -> 18000 and 1,450 -> 1450), so a translation cannot silently change a result, count or date;
//  - a Spanish metric overrides a numeric value (only word values such as "Prototype implemented;" may be translated).
import { projects } from '../data/projects';
import { activity } from '../data/activity';
import { education, experience, languages, competitions, profile } from '../data/profile';
const baseIntro = profile.intro;
import { toolkit, tones } from '../data/toolkit';
import glyphs from '../data/glyphs.json';
import { ui } from './ui';
import { projectsEs } from './es/projects';
import { profileEs, activityEs } from './es/profile';

const nums = (s: string, lang: 'en' | 'es') => {
  const x = lang === 'en' ? s.replace(/(\d),(?=\d{3}\b)/g, '$1') : s.replace(/(\d)\.(?=\d{3}\b)/g, '$1').replace(/(\d),(?=\d)/g, '$1.');
  return (x.match(/\d+(?:\.\d+)?/g) ?? []).map((n) => String(Number(n))).sort().join(' ');
};

let done = false;
export function runChecks() {
  if (done) return;
  done = true;
  const errs: string[] = [];
  const same = (where: string, en: string | undefined, es: string | undefined) => {
    if (!en) return;
    if (!es || !es.trim()) { errs.push(`${where}: Spanish text missing`); return; }
    if (nums(en, 'en') !== nums(es, 'es')) errs.push(`${where}: numbers differ (en: ${nums(en, 'en') || 'none'} | es: ${nums(es, 'es') || 'none'})`);
  };
  const len = (where: string, a?: unknown[], b?: unknown[]) => { if ((a?.length ?? 0) !== (b?.length ?? 0)) errs.push(`${where}: ${a?.length ?? 0} English items, ${b?.length ?? 0} Spanish`); };

  // Interface dictionary: same shape, no empty strings, same numbers.
  const walk = (path: string, en: unknown, es: unknown) => {
    if (typeof en === 'string') return same(`ui.${path}`, en, es as string);
    if (typeof en === 'function') { if (typeof es !== 'function') errs.push(`ui.${path}: not a function in Spanish`); return; }
    if (Array.isArray(en)) { len(`ui.${path}`, en, es as unknown[]); en.forEach((v, i) => walk(`${path}[${i}]`, v, (es as unknown[])?.[i])); return; }
    if (en && typeof en === 'object') for (const k of Object.keys(en)) walk(path ? `${path}.${k}` : k, (en as Record<string, unknown>)[k], (es as Record<string, unknown>)?.[k]);
  };
  walk('', ui.en, ui.es);

  for (const p of projects) {
    const x = projectsEs[p.slug], w = `project ${p.slug}`;
    if (!x) { errs.push(`${w}: no Spanish entry`); continue; }
    if (x.title) same(`${w}.title`, p.title, x.title);
    same(`${w}.oneLiner`, p.oneLiner, x.oneLiner);
    same(`${w}.summary`, p.summary, x.summary);
    same(`${w}.team`, p.team, x.team);
    same(`${w}.recognition`, p.recognition, x.recognition);
    if (x.stack) len(`${w}.stack`, p.stack, x.stack);
    len(`${w}.metrics`, p.metrics, x.metrics);
    p.metrics.forEach((m, i) => {
      same(`${w}.metrics[${i}].label`, m.label, x.metrics?.[i]?.label);
      const v = x.metrics?.[i]?.value;
      if (v !== undefined) { if (!/[A-Za-z]/.test(m.value)) errs.push(`${w}.metrics[${i}].value: numeric values come from src/data and cannot be overridden`); else same(`${w}.metrics[${i}].value`, m.value, v); }
    });
    len(`${w}.highlights`, p.highlights, x.highlights); p.highlights?.forEach((h, i) => same(`${w}.highlights[${i}]`, h, x.highlights?.[i]));
    len(`${w}.steps`, p.steps, x.steps); p.steps?.forEach((s, i) => { same(`${w}.steps[${i}].title`, s.title, x.steps?.[i]?.title); same(`${w}.steps[${i}].text`, s.text, x.steps?.[i]?.text); });
    len(`${w}.decisions`, p.decisions, x.decisions); p.decisions?.forEach((d, i) => { same(`${w}.decisions[${i}].q`, d.q, x.decisions?.[i]?.q); same(`${w}.decisions[${i}].a`, d.a, x.decisions?.[i]?.a); });
    len(`${w}.shots`, p.shots, x.shots); p.shots?.forEach((s, i) => { same(`${w}.shots[${i}].alt`, s.alt, x.shots?.[i]?.alt); same(`${w}.shots[${i}].caption`, s.caption, x.shots?.[i]?.caption); });
    if (p.terminal) same(`${w}.terminal.caption`, p.terminal.caption, x.terminal?.caption);
  }
  for (const slug of Object.keys(projectsEs)) if (!projects.some((p) => p.slug === slug)) errs.push(`project ${slug}: Spanish entry has no English project`);

  for (const a of activity) {
    const x = activityEs[a.slug], w = `activity ${a.slug}`;
    if (!x) { errs.push(`${w}: no Spanish entry`); continue; }
    same(`${w}.title`, a.title, x.title); same(`${w}.result`, a.result, x.result); same(`${w}.text`, a.text, x.text);
    same(`${w}.dateNote`, a.dateNote, x.dateNote); same(`${w}.photoAlt`, a.photoAlt, x.photoAlt);
  }

  const P = profileEs;
  len('education', education, P.education); education.forEach((e, i) => { same(`education[${i}].note`, e.note, P.education[i]?.note); if (P.education[i]?.degree) same(`education[${i}].degree`, e.degree, P.education[i].degree); });
  len('experience', experience, P.experience); experience.forEach((e, i) => { same(`experience[${i}].role`, e.role, P.experience[i]?.role); len(`experience[${i}].points`, e.points, P.experience[i]?.points); e.points.forEach((pt, j) => same(`experience[${i}].points[${j}]`, pt, P.experience[i]?.points[j])); });
  len('languages', languages, P.languages);
  len('competitions', competitions, P.competitions); competitions.forEach((c, i) => { same(`competitions[${i}].result`, c.result, P.competitions[i]?.result); same(`competitions[${i}].detail`, c.detail, P.competitions[i]?.detail); same(`competitions[${i}].team`, c.team, P.competitions[i]?.team); });
  len('toolkit groups', toolkit, P.toolkit.groups);
  { // toolkit: unique ids, Spanish keys refer to real tools, every English expansion has a Spanish one
    const ids = toolkit.flatMap((g) => g.items.map((x) => x.id)); const idSet = new Set(ids);
    if (idSet.size !== ids.length) errs.push('toolkit: duplicate tool id');
    for (const k of [...Object.keys(P.toolkit.labels), ...Object.keys(P.toolkit.expand)]) if (!idSet.has(k)) errs.push(`toolkit: Spanish entry for unknown tool "${k}"`);
    toolkit.forEach((g) => g.items.forEach((x) => { if (x.expand && !P.toolkit.expand[x.id]?.trim()) errs.push(`toolkit: missing Spanish expansion for "${x.id}"`); if (!x.expand && P.toolkit.expand[x.id]) errs.push(`toolkit: Spanish expansion without English for "${x.id}"`); if (x.project && !projects.some((p) => p.slug === x.project)) errs.push(`toolkit: unknown project "${x.project}" for "${x.id}"`);
      const marks = [x.icon, x.logo, x.glyph].filter(Boolean).length; if (marks !== 1) errs.push(`toolkit: "${x.id}" needs exactly one icon, logo or glyph (has ${marks})`);
      if (x.glyph && !(glyphs.icons as Record<string, string>)[x.glyph]) errs.push(`toolkit: glyph "${x.glyph}" missing from glyphs.json (run scripts/build-glyphs.mjs)`);
      if (x.glyph && !(x.tone && x.tone in tones)) errs.push(`toolkit: glyph for "${x.id}" needs a colour from tones in data/toolkit.ts`); }));
  }
  same('profile.intro', baseIntro, P.intro);

  if (errs.length) throw new Error(`Translation check failed (${errs.length}):\n  ${errs.join('\n  ')}`);
}
