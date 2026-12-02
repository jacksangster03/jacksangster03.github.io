// Profile, education, experience and skills. One place to edit.
// Links that are not yet available are left empty and hidden by the templates.

export const profile = {
  name: 'Jack Sangster',
  tagline: 'Applied AI, machine learning and scientific computing.',
  intro:
    'Biochemistry graduate from Imperial College London, now studying Computer Science & Business Technology at IE University in Madrid. I build decision systems for science, health and finance, mostly through hackathons, company challenges and research projects.',
  focus: ['Applied AI & ML engineering', 'Scientific computing & research', 'Quantitative modelling'],
  work: ['Projects', 'Hackathons', 'Research', 'Competitions'],
  based: 'Madrid, Spain',
  email: 'jacksangster.033@gmail.com',
  github: 'https://github.com/jacksangster03',
  linkedin: 'https://www.linkedin.com/in/jacksangster/',
  // Profile published by IE Business School in its Humans of IE series. Empty string hides the link.
  humansOfIE: 'https://www.ie.edu/business-school/life-at-ie-business-school/humans-of-ie/jack-sangster/',
  // Served from public/cv/. Empty string hides every CV link.
  cv: '/cv/Jack_Sangster_CV.pdf',
  availability: 'Open to applied AI, machine learning, scientific computing and software roles.',
};

export interface Education {
  school: string;
  faculty?: string;
  degree: string;
  when: string;
  where: string;
  note: string;
  logo?: 'ie' | 'imperial';
}

export const education: Education[] = [
  {
    school: 'IE University',
    faculty: 'IE School of Science & Technology',
    degree: 'Master in Computer Science & Business Technology',
    when: '2026 – 2027',
    where: 'Madrid',
    note: 'Second year of the dual degree. Programming, data management, operating systems, software engineering, cloud and cybersecurity, then an AI specialisation.',
    logo: 'ie',
  },
  {
    school: 'IE University',
    faculty: 'IE Business School',
    degree: 'Master in Management, Finance & Investments',
    when: '2025 – 2026',
    where: 'Madrid',
    note: 'Completed July 2026. Argo, RepMint and SEIL were built during the programme; first place in the Citi Corporate Banking Game and the capstone business simulation.',
    logo: 'ie',
  },
  {
    school: 'Imperial College London',
    degree: 'BSc Biochemistry',
    when: '2022 – 2025',
    where: 'London',
    note: 'Upper second class. Structural biology, cryo-EM, NMR and bioinformatics. Final-year project: characterisation of the CHKB Q328R variant.',
    logo: 'imperial',
  },
];

export interface Experience {
  org: string;
  role: string;
  when: string;
  where: string;
  kind: 'work' | 'research' | 'leadership' | 'volunteering';
  points: string[];
}

export const experience: Experience[] = [
  {
    org: 'Imperial College Finance Society',
    role: 'Head of Corporate Relations & Education',
    when: 'Mar 2024 – Mar 2025',
    where: 'London',
    kind: 'leadership',
    points: [
      'Led sponsorship outreach, managed the society budget and organised speaker events.',
      'Membership grew to over 1,000 students across two years.',
    ],
  },
  {
    org: "Queen's Tower Capital",
    role: 'Equity Research Analyst',
    when: 'Oct 2023 – Jan 2024',
    where: 'London',
    kind: 'work',
    points: [
      'Built dividend-discount and DCF models with risk and competitor analysis for Alexandria Real Estate and Equinix.',
      'Presented stock pitches to senior members; reached the final round.',
    ],
  },
  {
    org: 'Varvara Fashion',
    role: 'Consulting Project Associate',
    when: 'Oct 2023 – Jan 2024',
    where: 'London',
    kind: 'work',
    points: [
      'Market research for an AI virtual fitting room: effect on size-related returns and carbon footprint.',
      'Business model, marketing strategy, competitor analysis and investor outreach.',
    ],
  },
  {
    org: 'Stockhub',
    role: 'Investment Analyst Intern',
    when: 'Jul – Aug 2023',
    where: 'London',
    kind: 'work',
    points: [
      'DCF and comparable-company analysis on Shopify and Citigroup.',
      'Equity research reports published on the Stockhub investor platform.',
    ],
  },
  {
    org: 'Archelon',
    role: 'Sea Turtle Conservation Volunteer',
    when: 'Jul – Aug 2023',
    where: 'Kyparissia, Greece',
    kind: 'volunteering',
    points: [
      'Protected 6,000 nests along 12 km of coastline and compiled nesting data.',
      'Fundraised €18,000; hatchling numbers rose by more than 50% the following year.',
    ],
  },
];

export interface SkillGroup {
  name: string;
  items: string[];
  evidence: string; // project slugs or short note, shown as "used in"
}

export const skills: SkillGroup[] = [
  { name: 'Machine learning', items: ['PyTorch', 'scikit-learn', 'DeepChem'], evidence: 'AI Memory Lab, Argo, Tox21, SMILES ↔ IUPAC, EEG decoding' },
  { name: 'Programming', items: ['Python', 'TypeScript', 'SQL', 'R', 'Swift'], evidence: 'Most projects; R from Imperial coursework' },
  { name: 'Scientific computing', items: ['RDKit', 'MNE', 'NumPy / pandas', 'PyMOL, cryo-EM and NMR tools'], evidence: 'EEG decoding, CASMI, SMILES ↔ IUPAC, Imperial final-year project' },
  { name: 'Software engineering', items: ['Next.js / React', 'FastAPI', 'Supabase / Postgres', 'DuckDB', 'Docker', 'pytest'], evidence: 'RepMint, Argo, Signal, Today, AgentPay' },
  { name: 'AI engineering', items: ['RAG and retrieval', 'LLM routing and guardrails', 'MediaPipe pose', 'Local inference (Ollama)'], evidence: 'SEIL, Argo, RepMint, INSULAR' },
  { name: 'Finance', items: ['DCF / DDM', 'Comparable analysis', 'Portfolio optimisation', 'Monte Carlo'], evidence: "Queen's Tower, Stockhub, Briefly, FIFA model" },
];

export const languages = ['English (native)', 'Spanish (native)', 'German (intermediate)', 'Russian (basic)', 'French (basic)'];

export interface Competition {
  result: string;
  event: string;
  detail: string;
  slug?: string; // case study
  team?: string; // who the result belongs to; blank where not yet confirmed
}

export const competitions: Competition[] = [
  { result: '1st', event: 'IE × Amazon Shipping Industry Challenge 2026', detail: '240+ students · Argo', slug: 'argo', team: 'Team of 5' },
  { result: '1st', event: 'IE AI Module Demo Day 2026', detail: '240+ students · RepMint', slug: 'repmint', team: 'Team build' },
  { result: '1st', event: 'Citi Corporate Banking Game', detail: 'IE Business School', team: 'Team' },
  { result: '1st', event: 'IE MiM Capstone Simulation', detail: 'Cross-functional business simulation' },
  { result: '2nd', event: 'AstraZeneca × IE Tech Impact Lab 2026', detail: '24 teams · SEIL', slug: 'seil', team: 'Team' },
  { result: '2nd', event: 'IE Cursor AI Hackathon 2026', detail: '300+ competitors · Sentinel', slug: 'sentinel', team: 'Team' },
  { result: 'Finalist', event: 'IE Tech Venture Bootcamp 2026', detail: 'Pathout', team: 'Team' },
  { result: 'Finalist', event: 'GDG TechRoulette 2026', detail: 'Top 9 of 32 teams · Arcadia', team: 'Team' },
  { result: 'Finalist', event: 'Accenture GenAI Mavericks 2025', detail: 'MatchKey', team: 'Team' },
];
