// Activity and achievements, newest first.
// `post` is the LinkedIn post URL (mine or a teammate's). Leave it empty until
// verified; the template hides the link. `photo` is a file stem in
// src/assets/photos (jpg). Dates marked approximate are flagged in `dateNote`.

export interface Activity {
  slug: string;
  title: string;
  result?: string;
  date: string;        // "Jun 2026"
  sort: string;        // ISO yyyy-mm for ordering
  dateNote?: string;   // e.g. "month to confirm"
  text: string;
  photo?: string;
  photoAlt?: string;
  post?: string;       // LinkedIn post URL, verified only
  project?: string;    // case-study slug
  kind: 'competition' | 'hackathon' | 'programme' | 'event' | 'research';
}

export const activity: Activity[] = [
  {
    slug: 'kearney-datathon-2026',
    title: 'Kearney × IE Sustainability Datathon',
    result: 'In progress',
    date: 'Nov 2026', sort: '2026-11',
    text: 'Team Tierra: zero-emission transition model for EMT Madrid’s 2,210-bus fleet, built from public data only. Every line, every depot, year by year to 2035.',
    project: 'tierra',
    kind: 'competition',
  },
  {
    slug: 'boehringer-hackathon-2026',
    title: 'Boehringer Ingelheim Hackathon',
    result: 'Challenge 1',
    date: 'Nov 2026', sort: '2026-11',
    text: 'Signal: clinical decision support that rereads each new lab result against the patient’s whole history, with sourced rules and one-click approval.',
    project: 'signal',
    kind: 'hackathon',
  },
  {
    slug: 'tech-venture-bootcamp-2026',
    title: 'IE Tech Venture Bootcamp',
    result: 'Finalist',
    date: 'Oct 2026', sort: '2026-10',
    text: 'Pathout: intelligent evacuation routing for buildings. I built the command dashboard: incident replay, stair loads and plan changes.',
    project: 'pathout',
    kind: 'competition',
  },
  {
    slug: 'demo-day-repmint-2026',
    title: 'IE AI Module Demo Day',
    result: '1st place · 240+ students',
    date: 'Jul 2026', sort: '2026-07',
    text: 'RepMint: an AI camera coach that counts reps and scores form in the browser. Extended after Demo Day into a Telegram coach.',
    project: 'repmint',
    kind: 'competition',
  },
  {
    slug: 'amazon-challenge-argo-2026',
    title: 'IE × Amazon Shipping Industry Challenge',
    result: '1st place · 240+ students',
    date: 'Jul 2026', sort: '2026-07',
    text: 'Argo: an AI deal desk for Amazon Shipping’s enterprise team. Deterministic pricing with finance guardrails and a win-probability model on 360 past deals.',
    project: 'argo',
    kind: 'competition',
  },
  {
    slug: 'astrazeneca-til-2026',
    title: 'AstraZeneca × IE Tech Impact Lab',
    result: 'Runner-up · 24 teams',
    date: 'Jun 2026', sort: '2026-06',
    text: 'SEIL: compliance-aware scientific exchange for AstraZeneca Spain’s oncology team. Presented to AstraZeneca Spain leadership.',
    photo: 'seil-astrazeneca-2026',
    photoAlt: 'Team on stage at IE University receiving runner-up certificates for the AstraZeneca Tech Impact Lab challenge',
    project: 'seil',
    kind: 'competition',
  },
  {
    slug: 'citi-banking-game-2026',
    title: 'Citi Corporate Banking Game',
    result: '1st place',
    date: '2026', sort: '2026-05', dateNote: 'month to confirm',
    text: 'Corporate lending and client portfolio simulation at IE Business School.',
    kind: 'competition',
  },
  {
    slug: 'mim-capstone-2026',
    title: 'IE MiM Capstone Simulation',
    result: '1st place',
    date: '2026', sort: '2026-05', dateNote: 'month to confirm',
    text: 'Cross-functional business management simulation closing the Master in Management.',
    kind: 'competition',
  },
  {
    slug: 'gdg-techroulette-2026',
    title: 'Google Developer Group TechRoulette',
    result: 'Finalist · top 9 of 32 teams',
    date: 'Apr 2026', sort: '2026-04',
    text: 'Arcadia: a puzzle-gated secret-society platform built in two weeks for the GDG hackathon at IE.',
    photo: 'gdg-techroulette-2026',
    photoAlt: 'Team of five at the GDG TechRoulette final at IE University',
    kind: 'hackathon',
  },
  {
    slug: 'pld-space-mxt-2026',
    title: 'MXT programme: PLD Space visit',
    date: '2026', sort: '2026-04', dateNote: 'month to confirm',
    text: 'IE’s Management Xponential Technology programme on 10X thinking, including a visit to PLD Space, the Spanish reusable-launch-vehicle company.',
    photo: 'pld-space-mxt-2026',
    photoAlt: 'MXT cohort on the steps outside the PLD Space headquarters',
    kind: 'programme',
  },
  {
    slug: 'cursor-hackathon-sentinel-2026',
    title: 'IE Cursor AI Hackathon',
    result: '2nd place · 300+ competitors',
    date: 'Mar 2026', sort: '2026-03',
    text: 'Sentinel: crisis navigation for civilians in conflict zones, built in 24 hours from live ACLED, OpenSky and USGS data.',
    photo: 'sentinel-stage-2026',
    photoAlt: 'Sentinel team on stage at IE University with "2nd Place Sentinel" on the screen',
    project: 'sentinel',
    kind: 'hackathon',
  },
  {
    slug: 'accenture-genai-mavericks-2025',
    title: 'Accenture GenAI Mavericks',
    result: 'Finalist',
    date: 'Nov 2025', sort: '2025-11',
    text: 'MatchKey: AI candidate matching with an HR copilot and a multi-agent backend.',
    kind: 'hackathon',
  },
];

export const recent = [...activity].sort((a, b) => (a.sort < b.sort ? 1 : -1));
