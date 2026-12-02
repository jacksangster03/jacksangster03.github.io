// Localised views of the shared data. src/data/ stays the single source of truth for slugs, numbers,
// dates, links, ranks and results; this module overlays the translated words for a language.
// Logic keys (status, evidence, category, tier) stay in English and are labelled through the UI dictionary.
import { projects as baseProjects, type Project } from '../data/projects';
import { profile as baseProfile, education as baseEducation, experience as baseExperience, skills as baseSkills, languages as baseLanguages, competitions as baseCompetitions } from '../data/profile';
import { activity as baseActivity, type Activity } from '../data/activity';
import { toolkit as baseToolkit } from '../data/toolkit';
import { type Lang, fmtPeriod, fmtValue } from './config';
import { t } from './ui';
import { projectsEs } from './es/projects';
import { profileEs, activityEs, abbrEs } from './es/profile';

export interface ProjectText {
  /** only for descriptive titles; project names (RepMint, Argo...) are never translated */
  title?: string;
  oneLiner: string;
  summary?: string;
  team: string;
  recognition?: string;
  stack?: string[];
  metrics?: { label: string; value?: string }[];
  highlights?: string[];
  steps?: { title: string; text: string }[];
  decisions?: { q: string; a: string }[];
  shots?: { alt: string; caption: string }[];
  terminal?: { caption: string };
}

export interface ProfileText {
  intro: string;
  education: { degree?: string; note: string; where: string }[];
  experience: { role: string; where: string; points: string[] }[];
  skills: { name: string; items: string[]; evidence: string }[];
  languages: string[];
  competitions: { result: string; detail: string; team?: string }[];
  toolkit: { groups: string[]; labels: Record<string, string>; expand: Record<string, string> };
}

export interface ActivityText { title: string; result?: string; dateNote?: string; text: string; photoAlt?: string }

export const TEXT = { projects: { es: projectsEs }, profile: { es: profileEs }, activity: { es: activityEs } };

// ── Projects ───────────────────────────────────────────────────────────

function localiseProject(p: Project, lang: Lang): Project {
  const fmt = (m: { value: string; label: string }) => ({ value: fmtValue(m.value, lang), label: m.label });
  if (lang === 'en') return { ...p, metrics: p.metrics.map(fmt) };
  const x = projectsEs[p.slug];
  if (!x) throw new Error(`[i18n] Missing Spanish text for project "${p.slug}" in src/i18n/es/projects.ts`);
  return {
    ...p,
    title: x.title ?? p.title,
    oneLiner: x.oneLiner,
    summary: x.summary ?? p.summary,
    team: x.team,
    recognition: p.recognition ? x.recognition : undefined,
    period: fmtPeriod(p.period, lang),
    stack: x.stack ?? p.stack,
    metrics: p.metrics.map((m, i) => ({ value: x.metrics?.[i]?.value ?? fmtValue(m.value, lang), label: x.metrics?.[i]?.label ?? m.label })),
    highlights: p.highlights && x.highlights,
    steps: p.steps && x.steps,
    decisions: p.decisions && x.decisions,
    shots: p.shots?.map((s, i) => ({ ...s, alt: x.shots?.[i]?.alt ?? s.alt, caption: x.shots?.[i]?.caption ?? s.caption })),
    terminal: p.terminal && { ...p.terminal, caption: x.terminal?.caption ?? p.terminal.caption },
  };
}

const projectCache = new Map<Lang, ReturnType<typeof buildProjects>>();
function buildProjects(lang: Lang) {
  const projects = baseProjects.map((p) => localiseProject(p, lang));
  const byRank = [...projects].sort((a, b) => a.rank - b.rank);
  const prominent = byRank.filter((p) => p.tier !== 'archive');
  const bySlug = new Map(projects.map((p) => [p.slug, p]));
  return { projects, byRank, prominent, getProject: (slug: string) => bySlug.get(slug)! };
}
export function projectsFor(lang: Lang) {
  if (!projectCache.has(lang)) projectCache.set(lang, buildProjects(lang));
  return projectCache.get(lang)!;
}

/** "AI, Science" style label of a project's categories. */
export const kindOf = (p: Project, lang: Lang, sep = ' · ') => p.categories.map((c) => t(lang).categoryShort[c]).join(sep);

/** Search text: the visitor's language first, plus English so stack names and English terms still match. */
export function searchText(p: Project, lang: Lang) {
  const parts = (q: Project, l: Lang) => [q.title, q.oneLiner, q.stack.join(' '), q.categories.map((c) => t(l).category[c]).join(' '), q.recognition ?? '', q.period, t(l).status[q.status]];
  const own = parts(p, lang);
  const en = lang === 'en' ? [] : parts(projectsFor('en').getProject(p.slug), 'en');
  return [...own, ...en].join(' ').toLowerCase();
}

// ── Profile ────────────────────────────────────────────────────────────

export function profileFor(lang: Lang) {
  const ui = t(lang);
  if (lang === 'en') return { profile: { ...baseProfile, availability: ui.footer.availability, based: ui.footer.based }, education: baseEducation, experience: baseExperience, skills: baseSkills, languages: baseLanguages, competitions: baseCompetitions };
  const x = profileEs;
  return {
    profile: { ...baseProfile, intro: x.intro, availability: ui.footer.availability, based: ui.footer.based },
    education: baseEducation.map((e, i) => ({ ...e, degree: x.education[i].degree ?? e.degree, note: x.education[i].note, where: x.education[i].where })),
    experience: baseExperience.map((e, i) => ({ ...e, when: fmtPeriod(e.when, lang), role: x.experience[i].role, where: x.experience[i].where, points: x.experience[i].points })),
    skills: baseSkills.map((s, i) => ({ ...x.skills[i] })),
    languages: x.languages,
    competitions: baseCompetitions.map((c, i) => ({ ...c, result: x.competitions[i].result, detail: x.competitions[i].detail, team: c.team ? x.competitions[i].team : undefined })),
  };
}

/** Tooltip expansions for abbreviations in badges and metric values; none in English, which is unchanged. */
export const abbrFor = (lang: Lang): Record<string, string> => (lang === 'es' ? abbrEs : {});

export function toolkitFor(lang: Lang) {
  if (lang === 'en') return baseToolkit;
  const x = profileEs.toolkit;
  return baseToolkit.map((g, i) => ({ group: x.groups[i], items: g.items.map((it) => ({ ...it, label: x.labels[it.id] ?? it.label, expand: it.expand ? x.expand[it.id] : undefined })) }));
}

// ── Activity ───────────────────────────────────────────────────────────

export function activityFor(lang: Lang): Activity[] {
  const list = baseActivity.map((a) => {
    if (lang === 'en') return a;
    const x = activityEs[a.slug];
    if (!x) throw new Error(`[i18n] Missing Spanish text for activity "${a.slug}" in src/i18n/es/profile.ts`);
    return { ...a, title: x.title, result: a.result ? x.result : undefined, dateNote: a.dateNote ? x.dateNote : undefined, text: x.text, photoAlt: a.photoAlt ? x.photoAlt : undefined, date: fmtPeriod(a.date, lang) };
  });
  return [...list].sort((a, b) => (a.sort < b.sort ? 1 : -1));
}
