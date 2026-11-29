// Single source of truth for every project on the site.
// Wording follows the approved CV sources (cv-builder master.yaml and variants).

export type Category = 'ai' | 'science' | 'finance';
export type Tier = 'showcase' | 'featured' | 'range' | 'archive';
export type Status = 'Live' | 'Built' | 'Prototype' | 'In progress' | 'Coursework';

export interface Shot {
  key: string;            // file stem in src/assets/media (without extension)
  alt: string;
  caption: string;
  themed?: boolean;       // has -light and -dark variants
}

export interface Terminal {
  title: string;
  lines: string[];        // real command output, trimmed
  caption: string;
}

export interface Project {
  slug: string;
  title: string;
  oneLiner: string;
  summary: string;
  tier: Tier;
  rank: number;
  categories: Category[];
  competition?: boolean;
  team: string;           // short, natural: "Team of 5", "Solo", "Team"
  recognition?: string;
  period: string;
  status: Status;
  stack: string[];
  metrics: { value: string; label: string }[];
  highlights?: string[];
  steps?: { title: string; text: string }[];
  decisions?: { q: string; a: string }[];
  links: { live?: string; code?: string };
  shots?: Shot[];
  terminal?: Terminal;
  evidence: 'Live app' | 'Screenshot' | 'Rendered with sample data' | 'Terminal output' | 'Local build';
  tech: string[];         // technology keys, used for related-project matching
  related?: string[];
}

export const CATEGORY_LABEL: Record<Category, string> = {
  ai: 'AI & Software',
  science: 'Science & Research',
  finance: 'Finance & Data',
};

export const projects: Project[] = [
  {
    slug: 'repmint',
    title: 'RepMint',
    oneLiner: 'AI camera coach that counts reps and scores form, entirely in the browser.',
    summary:
      'RepMint turns a phone or laptop camera into a training coach. Pose estimation runs on the device, a rep-counting state machine tracks range of motion and tempo, and an AI plan generator builds programmes around the user’s goals. After Demo Day I extended it into a Telegram coach.',
    tier: 'showcase', rank: 2, categories: ['ai', 'science'], competition: true,
    team: 'Team build, extended solo',
    recognition: '1st place · IE AI Module Demo Day (240+ students)',
    period: 'Jun – Sep 2026', status: 'Live',
    stack: ['Next.js', 'TypeScript', 'MediaPipe', 'Supabase', 'OpenRouter', 'Deno', 'Telegram Bot API'],
    metrics: [
      { value: '33', label: 'pose landmarks, on-device' },
      { value: '58', label: 'form-scored exercises' },
      { value: '115', label: 'exercise library' },
    ],
    highlights: [
      'In-browser MediaPipe pose estimation: video never leaves the device.',
      'Depth-normalised rep-counting state machine with range-of-motion gating and refractory debounce.',
      'AI plan generator through OpenRouter on a Supabase data layer; session logging and insights.',
      'Telegram coach built after Demo Day: authenticated webhooks, duplicate-update protection and a per-user rate-limited LLM gateway.',
    ],
    steps: [
      { title: 'Camera frame', text: 'Frames are read in the browser; nothing is uploaded.' },
      { title: 'Pose landmarks', text: 'MediaPipe returns 33 body landmarks per frame.' },
      { title: 'Normalise', text: 'Joint angles are normalised by body depth so distance from the camera does not change the count.' },
      { title: 'Rep state machine', text: 'Top, descent, bottom, ascent. A rep counts only when range of motion is reached, with a refractory window against double counts.' },
      { title: 'Form score and cues', text: 'Tempo, time under tension and per-rep cues, logged to the session.' },
    ],
    decisions: [
      { q: 'Why run pose estimation on the device?', a: 'Privacy and latency. Training video is personal, and live cues need sub-second feedback that a server round-trip would not give.' },
      { q: 'Why a state machine rather than peak detection?', a: 'Peaks double-count on wobble and miss partial reps. Explicit states with a range-of-motion gate make every counted rep explainable.' },
    ],
    links: { live: 'https://repmint.vercel.app' },
    shots: [{ key: 'repmint', alt: 'RepMint landing page with a live pose-tracking panel showing a skeleton, rep count and a coaching cue', caption: 'Live app, repmint.vercel.app' }],
    evidence: 'Live app',
    tech: ['TypeScript', 'Supabase', 'LLMs & RAG', 'Computer vision'],
    related: ['signal', 'today'],
  },
  {
    slug: 'argo',
    title: 'Argo',
    oneLiner: 'AI deal desk that turns RFQs, CRM notes and emails into priced, decision-ready opportunities.',
    summary:
      'Built for Amazon Shipping’s enterprise team in Iberia. Argo reads any mix of deal documents, extracts a source-cited opportunity profile, checks it against the service envelope, prices three scenarios inside finance guardrails and estimates win probability from 360 historical deals. Language models read and write; deterministic TypeScript does the maths.',
    tier: 'featured', rank: 5, categories: ['ai', 'finance'], competition: true,
    team: 'Team of 5',
    recognition: '1st place · IE × Amazon Shipping Industry Challenge (240+ students)',
    period: 'Jun – Jul 2026', status: 'Built',
    stack: ['Next.js', 'TypeScript', 'Supabase', 'pgvector', 'OpenRouter', 'scikit-learn'],
    metrics: [
      { value: '360', label: 'historical deals in the win model' },
      { value: '3', label: 'priced scenarios per deal' },
      { value: '0.64', label: 'cross-validated AUC' },
    ],
    highlights: [
      'Source-cited extraction from PDFs, DOCX, spreadsheets, decks and emails into one canonical opportunity profile.',
      'Deterministic serviceability check against a capability matrix, with gaps and strengths tied to evidence.',
      'Pricing engine with finance guardrails (9, 13 and 21% margin floors) producing three scenarios.',
      'Logistic win-probability model on 360 historical deals (5-fold cross-validated AUC 0.64).',
      'pgvector RAG-grounded proposals and a client-ready PPTX.',
    ],
    steps: [
      { title: 'Documents in', text: 'RFQs, CRM notes, emails and spreadsheets, in any mix.' },
      { title: 'Profile with citations', text: 'Every extracted field links back to its source passage; contradictions are flagged for a decision.' },
      { title: 'Serviceability', text: 'Requirements are checked against the service envelope: what fits, what is out of scope, what is a material gap.' },
      { title: 'Pricing', text: 'Three scenarios, each tested against the margin floors before it can be proposed.' },
      { title: 'Win probability', text: 'A logistic model trained on 360 past deals estimates the chance of winning at each price.' },
      { title: 'Proposal', text: 'An executive summary, risks, strategy and a branded PPTX.' },
    ],
    decisions: [
      { q: 'Why keep pricing deterministic?', a: 'Margins have to be auditable. The language model never produces a number that finance has to trust; it explains numbers the engine computed.' },
      { q: 'Why a simple logistic model?', a: 'With 360 deals, a small interpretable model generalises better than a complex one, and sales teams can see which factors move the estimate.' },
    ],
    links: {},
    shots: [
      { key: 'argo-deal', alt: 'Argo deal view for a sample opportunity: opportunity score, win probability, serviceable volume and scope checks', caption: 'Local build with the challenge’s sample deals' },
      { key: 'argo-command', alt: 'Argo command centre listing contradictions that need a decision and pipeline totals', caption: 'Command centre, local build' },
    ],
    evidence: 'Local build',
    tech: ['TypeScript', 'Supabase', 'LLMs & RAG', 'Rules engines', 'Machine learning'],
    related: ['agentpay', 'seil'],
  },
  {
    slug: 'signal',
    title: 'Signal',
    oneLiner: 'Clinical decision support that rereads every new result against the patient’s history.',
    summary:
      'Built for Boehringer Ingelheim’s hackathon on reducing repetitive work in primary care. Signal evaluates each new lab result or retinal screening image against the full record, finds what a single value hides, such as a steadily falling eGFR or an albuminuria test never ordered, and turns it into an action the clinician approves in one click.',
    tier: 'featured', rank: 8, categories: ['ai', 'science'], competition: true,
    team: 'Team',
    recognition: 'Boehringer Ingelheim Hackathon · Challenge 1',
    period: 'Nov 2026', status: 'Prototype',
    stack: ['TypeScript', 'React', 'Vite', 'Zod', 'Python', 'Computer vision'],
    metrics: [
      { value: '11', label: 'sourced clinical rules' },
      { value: '500', label: 'synthetic patients' },
      { value: '0.754', label: 'vessel-segmentation Dice' },
    ],
    highlights: [
      'Rules engine over the whole history: eGFR trend and decline, albuminuria, uncoded CKD and ESC 2023 target-organ damage, each with its source and explicit abstentions.',
      'One-click approve or decline for proposed actions; nothing is sent to any system.',
      'Retinal screening as supporting evidence: Frangi vessel segmentation (Dice 0.754) and a U-Net, which never change priority on their own.',
      'Mutation check: 10 of 10 deliberately seeded errors caught. CI runs typecheck, tests and build.',
    ],
    steps: [
      { title: 'New result arrives', text: 'A lab result or retinal screening image lands in the inbox.' },
      { title: 'Reread the history', text: 'Every rule evaluates the full record up to that date, not the isolated value.' },
      { title: 'Finding with evidence', text: 'Each finding shows its values, guideline source and limits, or the reason the system abstains.' },
      { title: 'One-click action', text: 'The clinician approves or declines the proposed order; the decision is recorded.' },
    ],
    decisions: [
      { q: 'Why rules, not a model, for the core?', a: 'Clinicians need to see why something was flagged. Sourced rules with explicit abstentions are inspectable; a model score is not.' },
      { q: 'Why is the retinal model only supporting evidence?', a: 'It was trained and validated on public research images. Until it is validated on real screening cameras it must not change a patient’s priority.' },
    ],
    links: {},
    shots: [
      { key: 'signal-patient', alt: 'Signal patient view for a fictional patient: clinical summary, findings with evidence and pending approvals', caption: 'Local build, synthetic patient' },
      { key: 'signal-inbox', alt: 'Signal inbox of fictional patients ordered by priority', caption: 'Inbox, synthetic data' },
    ],
    evidence: 'Local build',
    tech: ['TypeScript', 'Python', 'Rules engines', 'Computer vision', 'Machine learning'],
    related: ['seil', 'repmint'],
  },
  {
    slug: 'sentinel',
    title: 'Sentinel',
    oneLiner: 'Crisis navigation platform fusing live conflict, flight and seismic data.',
    summary:
      'Built in 24 hours at the IE Cursor AI Hackathon. Sentinel combines ACLED conflict events, OpenSky flights and USGS earthquakes on a 3D globe and maps, adds crowdsourced hazard reports through PostGIS and answers questions through a Groq-powered crisis assistant.',
    tier: 'featured', rank: 7, categories: ['ai'], competition: true,
    team: 'Team',
    recognition: '2nd place · IE Cursor AI Hackathon (300+ competitors)',
    period: 'Mar 2026', status: 'Live',
    stack: ['Next.js', 'TypeScript', 'Supabase', 'PostGIS', 'globe.gl', 'Leaflet', 'Groq'],
    metrics: [
      { value: '3', label: 'live data layers' },
      { value: '24 h', label: 'build time' },
      { value: 'AI', label: 'crisis assistant' },
    ],
    highlights: [
      'Live ACLED conflict, OpenSky aviation and USGS seismic feeds in one situation view.',
      '3D globe and street-level maps, with safe-route navigation.',
      'Crowdsourced hazard reporting stored in Supabase with PostGIS.',
      'Groq-powered assistant for crisis questions.',
    ],
    links: { live: 'https://sentinel-omega-three.vercel.app/intel', code: 'https://github.com/simplyYK/sentinel' },
    shots: [
      { key: 'sentinel-intel', alt: 'Sentinel threat intelligence dashboard with conflict and seismic event counts by source', caption: 'Live app, intel view' },
      { key: 'sentinel-map', alt: 'Sentinel situation map of Kharkiv with a hazard marker and a get-to-safety action', caption: 'Live app, situation map' },
    ],
    evidence: 'Live app',
    tech: ['TypeScript', 'Supabase', 'LLMs & RAG', 'Geospatial'],
    related: ['tierra', 'argo'],
  },
  {
    slug: 'today',
    title: 'Today',
    oneLiner: 'Native macOS planner with an iPhone web app and its own sync service.',
    summary:
      'A calendar and task app I use every day. The Mac app is SwiftUI with EventKit; the iPhone app is a React PWA; both sync through a backend I built on Cloudflare Workers and D1, with a merge engine that resolves offline edits field by field.',
    tier: 'range', rank: 9, categories: ['ai'],
    team: 'Solo',
    period: 'Oct – Nov 2026', status: 'Built',
    stack: ['Swift', 'SwiftUI', 'TypeScript', 'React', 'Cloudflare Workers', 'D1'],
    metrics: [
      { value: '114', label: 'backend integration tests' },
      { value: '81', label: 'merge-engine tests' },
      { value: '2', label: 'devices, offline-first' },
    ],
    highlights: [
      'Sync API on Cloudflare Workers and D1: device pairing with human approval, hashed bearer tokens, rate limits and idempotent operations.',
      'TypeScript merge and conflict engine shared by the Mac and iPhone clients.',
      'SwiftUI Mac app that merges calendars and tasks, flags scheduling conflicts and tracks overdue work.',
      'Isolated preview mode: these screenshots are rendered by the app itself from sample data, never from real tasks.',
    ],
    links: {},
    shots: [
      { key: 'today-tasks', alt: 'Today app task list with overdue items grouped by area', caption: 'Rendered by the app with sample data', themed: true },
      { key: 'today-conflict', alt: 'Today scheduling-conflict sheet offering ways to resolve two overlapping classes', caption: 'Conflict sheet, sample data', themed: true },
    ],
    evidence: 'Rendered with sample data',
    tech: ['TypeScript'],
    related: ['insular', 'agentpay'],
  },
  {
    slug: 'seil',
    title: 'SEIL',
    oneLiner: 'Compliance-aware scientific exchange for AstraZeneca Spain oncology.',
    summary:
      'Physicians increasingly ask general AI tools for scientific answers. SEIL gives them approved evidence instead: every query is classified by topic, intent and risk and routed through one of seven compliance pathways before retrieval, with a medical-review queue, a dashboard and a bilingual guided demo.',
    tier: 'showcase', rank: 3, categories: ['ai', 'science'], competition: true,
    team: 'Team',
    recognition: '2nd place · AstraZeneca × IE Tech Impact Lab (24 teams)',
    period: 'May – Jun 2026', status: 'Live',
    stack: ['TypeScript', 'React', 'Vite', 'Tailwind', 'Zustand', 'Recharts'],
    metrics: [
      { value: '7', label: 'compliance pathways' },
      { value: '9', label: 'HCP personas' },
      { value: 'EN / ES', label: 'guided demo' },
    ],
    highlights: [
      'Intent and risk classification before retrieval, with medical-review and compliance routing.',
      'Review queue and engagement dashboard for internal teams.',
      'Nine healthcare-professional personas to test realistic scenarios.',
      'Presented to AstraZeneca Spain leadership.',
    ],
    links: { live: 'https://seil-prototype.vercel.app' },
    shots: [
      { key: 'seil-home', alt: 'SEIL Scientific Exchange home with Ask and Verify actions and demo role personas', caption: 'Live prototype, demo environment' },
      { key: 'seil-demo', alt: 'SEIL guided demo walking through a compliance-routed query', caption: 'Guided demo, demo environment' },
    ],
    evidence: 'Live app',
    tech: ['TypeScript', 'LLMs & RAG'],
    related: ['signal', 'argo'],
  },
  {
    slug: 'memory-lab',
    title: 'AI Memory Lab',
    oneLiner: 'Reproducible experiments on catastrophic forgetting, developed for [YOU] on AI + X (IE University × UC Berkeley).',
    summary:
      'Developed as part of [YOU] on AI + X, a collaborative programme between IE University and UC Berkeley, for which I was selected as one of 20 students from over 200 applicants. A study of what neural networks forget when they learn tasks in sequence. Sixty stored runs reproduce the reference results within 0.1 percentage points, and every number on the website is generated from those runs.',
    tier: 'showcase', rank: 1, categories: ['science', 'ai'],
    team: 'Solo',
    period: 'Nov 2026', status: 'Live',
    stack: ['Python', 'PyTorch', 'uv', 'TypeScript'],
    metrics: [
      { value: '60', label: 'stored, reproducible runs' },
      { value: '0.1 pp', label: 'from reference results' },
      { value: '20', label: 'seeds per method' },
    ],
    highlights: [
      'Fine-tuning, experience replay and joint training on class-incremental Split MNIST, 20 seeds each.',
      'Seeds control class order, initialisation, batch order and replay sampling on separate streams.',
      'Interactive website built directly from the stored results, with keyboard-accessible charts.',
    ],
    links: { live: 'https://ai-memory-lab-iota.vercel.app' },
    shots: [
      { key: 'memorylab', alt: 'AI Memory Lab overview with accuracy on task 1 across five tasks for three methods', caption: 'Live site, overview' },
      { key: 'memorylab-explorer', alt: 'AI Memory Lab results explorer comparing fine-tuning, replay and joint training per seed', caption: 'Live site, results explorer' },
    ],
    evidence: 'Live app',
    tech: ['Python', 'Machine learning'],
    related: ['signal'],
  },
  {
    slug: 'agentpay',
    title: 'AgentPay',
    oneLiner: 'Authorisation layer that lets AI agents propose payments but never execute them.',
    summary:
      'An untrusted agent can only propose a payment. A deterministic policy engine returns ALLOW, ESCALATE or REJECT, approvals are bound to the exact proposal, and every step lands in a hash-chained audit log that exposes tampering. FinCore, a companion project, is the double-entry ledger underneath.',
    tier: 'range', rank: 10, categories: ['finance', 'ai'],
    team: 'Solo',
    period: 'Oct 2026', status: 'Built',
    stack: ['Python', 'FastAPI', 'Pydantic', 'SQLite', 'pytest'],
    metrics: [
      { value: '46', label: 'tests passing' },
      { value: '3', label: 'policy outcomes' },
      { value: '0', label: 'paths from agent to executor' },
    ],
    highlights: [
      'Policy engine with allowlists, limits and expiry; scoped approvals bound to a proposal hash.',
      'Replay protection and fail-closed error handling.',
      'Hash-chained audit log that detects any edited entry.',
      'Architecture test: the agent package cannot import the executor. Prompt-injection corpus in the test suite.',
    ],
    links: {},
    terminal: {
      title: 'agentpay · fincore',
      lines: [
        '$ pytest -q            # agentpay',
        '46 passed, 1 warning in 0.60s',
        '',
        '$ pytest -q            # fincore',
        '15 passed, 1 warning in 2.59s',
      ],
      caption: 'Test runs on 19 Nov 2026. Simulated money only.',
    },
    evidence: 'Terminal output',
    tech: ['Python', 'Rules engines'],
    related: ['fincore', 'argo'],
  },
  {
    slug: 'tierra',
    title: 'Tierra Atlas',
    oneLiner: 'Zero-emission fleet planning for Madrid’s EMT bus network.',
    summary:
      'Built with Team Tierra for the Kearney × IE Sustainability Datathon. A cohort fleet model plans the transition year by year, a capacitated MILP assigns lines to depots, and the Atlas maps depots, routes and power needs.',
    tier: 'featured', rank: 6, categories: ['science', 'finance'], competition: true,
    team: 'Team',
    recognition: 'Kearney × IE Sustainability Datathon',
    period: 'Nov 2026', status: 'In progress',
    stack: ['Python', 'SciPy', 'pandas', 'MapLibre'],
    metrics: [
      { value: '2,210', label: 'buses on 232 lines, 2026–2035' },
      { value: '71', label: 'brief rules mapped to outputs' },
      { value: 'MILP', label: 'capacitated depot allocation, 5 depots' },
    ],
    highlights: [
      'Cohort stock-flow model of the fleet with a fleet-size invariant checked every year.',
      'Depot allocation as a binary MILP with real capacity limits.',
      'Map-based Atlas for depots, routes and peak power against connection estimates.',
    ],
    links: {},
    shots: [
      { key: 'tierra-depots', alt: 'Tierra Atlas depot intelligence map of Madrid bus routes with depot readiness and power demand', caption: 'Team build, local' },
      { key: 'tierra-routes', alt: 'Tierra Atlas route view of EMT Madrid bus lines', caption: 'Route view, local build' },
    ],
    evidence: 'Local build',
    tech: ['Python', 'Geospatial'],
    related: ['sentinel', 'agentpay'],
  },
  {
    slug: 'insular',
    title: 'INSULAR',
    oneLiner: 'Local LLM workstation: one launcher for Ollama models, a coding agent and a tutor.',
    summary:
      'INSULAR is my local AI setup. One command chooses a mode, starts the right Ollama model with the right context window and opens either the tutor agent or the OpenCode coding agent. Local inference runs entirely on the Mac.',
    tier: 'range', rank: 11, categories: ['ai'],
    team: 'Solo',
    period: '2026', status: 'Built',
    stack: ['Shell', 'Ollama', 'Qwen', 'OpenCode'],
    metrics: [
      { value: '6', label: 'modes' },
      { value: '32K–128K', label: 'context windows' },
      { value: 'Local', label: 'inference on the Mac' },
    ],
    links: {},
    terminal: {
      title: 'insular/launch.sh · mode map',
      lines: [
        'MODE       MODEL                 CONTEXT  AGENT',
        'fast       qwen3.8:tutor         64K      tutor',
        'standard   qwen3.8:tutor         64K      tutor',
        'quick      qwen3.8:27b-32k       32K      tutor',
        'long       qwen3.8:27b-128k      128K     tutor',
        'agent      qwen3.8:tutor         64K      tutor',
        'coding     qwen3-coder:30b-64k   64K      opencode',
      ],
      caption: 'From the launcher’s configuration.',
    },
    evidence: 'Terminal output',
    tech: ['LLMs & RAG'],
    related: ['today'],
  },

  // ── Archive: explorer only ────────────────────────────────────────────
  { slug: 'fincore', title: 'FinCore', oneLiner: 'Double-entry ledger with atomic, idempotent transfers and reconciliation.', summary: '', tier: 'archive', rank: 12, categories: ['finance'], team: 'Solo', period: 'Oct 2026', status: 'Built', stack: ['FastAPI', 'React', 'TypeScript', 'SQLite'], metrics: [{ value: '15', label: 'backend tests' }], links: {}, evidence: 'Terminal output', tech: [] },
  { slug: 'rag-agent', title: 'Regulatory RAG agent', oneLiner: 'Page-cited RAG over drug-discovery and regulatory PDFs, with a guarded LLM router.', summary: '', tier: 'archive', rank: 13, categories: ['ai', 'science'], team: 'Solo', period: 'Oct 2026', status: 'Coursework', stack: ['Python', 'Hugging Face', 'FAISS', 'Qwen3-4B'], metrics: [{ value: '90%', label: 'answers correct, dev set' }], links: {}, evidence: 'Local build', tech: [] },
  { slug: 'pathout', title: 'Pathout', oneLiner: 'Command dashboard for building evacuation: incident replay, stair loads and plan changes.', summary: '', tier: 'archive', rank: 14, categories: ['ai'], competition: true, team: 'Team', recognition: 'Finalist · IE Tech Venture Bootcamp', period: 'Oct 2026', status: 'Prototype', stack: ['React', 'TypeScript', 'Vite'], metrics: [], links: {}, evidence: 'Local build', tech: [] },
  {
    // Source: ~/IE/MCSBT/Term 1/Intro AI and ML/Final Project/evident_signal_intelligence/README.md (aggregate figures only;
    // partner data confidential and absent from the repo). Group coursework project; all 15 commits by jacksangster03.
    slug: 'evident',
    title: 'Evident',
    oneLiner: 'Growth-signal classification for a B2B sales pipeline, evaluated under a frozen protocol on real commercial data.',
    summary:
      'Evident sells software to dental laboratories. Its prospecting pipeline uses an AI research agent that writes a free-text list of “growth signals” and an A/B/C grade for every lab, and nobody checks that list. We built and evaluated a local language-model pipeline, plus rules, TF-IDF and sentence-embedding baselines, that reads each statement and decides whether it describes a genuine growth event, what kind, and how recent. Confidential data never left the laptop. We then tested whether better classification would have improved outreach order against real MQL and SQL outcomes. It would not have, and the write-up says so.',
    tier: 'featured', rank: 4, categories: ['ai', 'finance'],
    team: 'Team; pipeline and evaluation code mine',
    period: 'Nov 2026', status: 'Built',
    stack: ['Python', 'scikit-learn', 'sentence-transformers', 'Ollama (Qwen)', 'pandas', 'Streamlit'],
    metrics: [
      { value: '0.90', label: 'growth F1, 340 held-out statements' },
      { value: '2,722', label: 'statements across 1,450 labs' },
      { value: '17%', label: 'of grades broke the documented rule' },
    ],
    highlights: [
      'Frozen evaluation protocol: a 43-statement dev set chooses prompts, regularisation and routing thresholds, then one scoring pass on 340 held-out statements.',
      'Four model families compared: keyword rules (F1 0.80), TF-IDF + logistic regression, MPNet embeddings + logistic regression, and a local Qwen LLM with schema-validated JSON and verbatim evidence quotes (F1 0.90).',
      'Data audit found 17% of A/B/C grades disagreed with the documented fit rule; a controlled re-grade from the recorded evidence obeyed it 100% of the time.',
      'Commercial test against real MQL and SQL outcomes showed no outreach gain, so the recommendation was a verification tool, not lead re-prioritisation.',
      'Paired lab-cluster bootstrap, McNemar and Holm correction over twelve pre-specified comparisons; one earlier claim withdrawn after audit.',
    ],
    steps: [
      { title: 'Audit', text: 'Validate the export: 1,450 labs, 2,722 statements, 254 placeholders, and the grade-rule deviations.' },
      { title: 'Annotate', text: 'One annotator labels 383 statements against a written guide; the labels are audited and versioned.' },
      { title: 'Freeze', text: 'Prompts, hyperparameters and thresholds are chosen on the 43-statement dev set and written to a frozen config.' },
      { title: 'Score once', text: 'Every model is scored once on the 340 held-out statements; cross-fitted rows are labelled as not held-out.' },
      { title: 'Test the business claim', text: 'Would the better classifier have re-ordered outreach towards the labs that became MQLs and SQLs? No measurable difference.' },
    ],
    decisions: [
      { q: 'Why run the LLM locally?', a: 'The partner’s data is confidential. Qwen through Ollama on the laptop meant no statement ever reached an external API.' },
      { q: 'Why report that there was no sales uplift?', a: 'Because the outcome test did not show one. The defensible value is signal quality and auditability; claiming prioritisation gains would not survive a second look.' },
      { q: 'Why keep the rules baseline?', a: 'It is free, transparent and best at placeholders and hiring statements; it also shows what the LLM adds (context-dependent distinctions) and what it does not.' },
    ],
    links: {},
    shots: [{ key: 'evident-f1', alt: 'Bar chart of growth-event F1 on the 340 held-out statements: rules 0.80, TF-IDF 0.74, MPNet 0.75, Qwen few-shot 0.90', caption: 'Held-out growth F1 by model family (figure drawn from the project README)' }],
    evidence: 'Screenshot',
    tech: ['Python', 'Machine learning', 'LLMs & RAG', 'NLP'],
    related: ['argo', 'seil'],
  },
  { slug: 'xrpl-medisettle', title: 'XRPL MediSettle', oneLiner: 'Conditional escrow payments on the XRP Ledger testnet with a read-only dashboard.', summary: '', tier: 'archive', rank: 16, categories: ['finance'], team: 'Solo', period: 'Oct 2026', status: 'Built', stack: ['Python', 'XRPL'], metrics: [], links: {}, evidence: 'Local build', tech: [] },
  { slug: 'briefly', title: 'Briefly', oneLiner: 'Portfolio-aware market briefs and event alerts via Telegram and email.', summary: '', tier: 'archive', rank: 17, categories: ['finance', 'ai'], team: 'Solo', period: 'Apr 2026 –', status: 'In progress', stack: ['Python', 'Telegram', 'Finnhub'], metrics: [], links: { code: 'https://github.com/jacksangster03/Briefly' }, evidence: 'Local build', tech: [] },
  { slug: 'eeg', title: 'EEG motor-imagery decoding', oneLiner: 'CSP + LDA brain-computer-interface pipeline across all 109 PhysioNet subjects.', summary: '', tier: 'archive', rank: 18, categories: ['science'], team: 'Solo', period: 'Jul 2026', status: 'Built', stack: ['Python', 'MNE', 'scikit-learn'], metrics: [{ value: '0.62', label: 'mean AUC' }], links: { code: 'https://github.com/jacksangster03/eeg-motor-imagery-decoding' }, evidence: 'Local build', tech: [] },
  { slug: 'atmospheric', title: 'Atmospheric Intelligence', oneLiner: 'Multi-model forecast ingestion and station verification for Madrid.', summary: '', tier: 'archive', rank: 19, categories: ['science'], team: 'Solo', period: 'Aug 2026 –', status: 'In progress', stack: ['Python', 'FastAPI', 'DuckDB'], metrics: [{ value: '259', label: 'tests' }], links: {}, evidence: 'Local build', tech: [] },
  { slug: 'casmi', title: 'CASMI 2026 structure identification', oneLiner: 'Molecular structure identification from tandem mass spectra: data audit, leakage-safe folds and a reproduced FPNet baseline.', summary: '', tier: 'archive', rank: 20, categories: ['science'], team: 'Solo', period: 'Nov 2026 –', status: 'In progress', stack: ['Python', 'RDKit', 'PyTorch'], metrics: [{ value: '0.51', label: 'reproduced NP-panel MRR' }], links: {}, evidence: 'Local build', tech: [] },
  { slug: 'tox21', title: 'Tox21 toxicity prediction', oneLiner: 'DeepChem multitask network against a per-task random forest on 12 Tox21 assays, scaffold split: mean test ROC-AUC 0.69 vs 0.70, so no multitask gain.', summary: '', tier: 'archive', rank: 21, categories: ['science'], team: 'Solo', period: 'Apr 2026', status: 'Built', stack: ['Python', 'DeepChem', 'PyTorch'], metrics: [{ value: '0.69', label: 'mean test ROC-AUC; per-task random forest 0.70' }], links: { code: 'https://github.com/jacksangster03/tox21-deepchem' }, evidence: 'Local build', tech: [] },
  { slug: 'smiles-iupac', title: 'SMILES ↔ IUPAC', oneLiner: 'Encoder-decoder transformer with a Schwaller SMILES tokeniser and a character-level IUPAC tokeniser on 500k PubChem pairs, proposed to DeepChem for GSoC 2026. Only an early 3-epoch checkpoint exists: 0 of 200 held-out names reproduced, so no accuracy is claimed yet.', summary: '', tier: 'archive', rank: 22, categories: ['science'], team: 'Solo', period: 'Mar – Apr 2026', status: 'Prototype', stack: ['Python', 'PyTorch', 'DeepChem'], metrics: [{ value: '0 / 200', label: 'exact matches from a 3-epoch checkpoint; no validated accuracy yet' }], links: { code: 'https://github.com/jacksangster03/smiles-iupac' }, evidence: 'Local build', tech: [] },
  { slug: 'ethereum-escrow', title: 'Ethereum Escrow', oneLiner: 'Solidity escrow with unit, fuzz and invariant tests in Foundry.', summary: '', tier: 'archive', rank: 23, categories: ['finance'], team: 'Solo', period: 'Oct 2026', status: 'Built', stack: ['Solidity', 'Foundry'], metrics: [], links: {}, evidence: 'Local build', tech: [] },
  { slug: 'matchkey', title: 'MatchKey', oneLiner: 'AI job matching with an HR copilot and a multi-agent MCP backend.', summary: '', tier: 'archive', rank: 24, categories: ['ai'], competition: true, team: 'Team', recognition: 'Finalist · Accenture GenAI Mavericks', period: 'Nov 2025', status: 'Prototype', stack: ['FastAPI', 'PostgreSQL', 'MCP', 'Docker'], metrics: [], links: {}, evidence: 'Local build', tech: [] },
  { slug: 'arcadia', title: 'Arcadia', oneLiner: 'Puzzle-gated secret-society platform built for GDG Tech Roulette.', summary: '', tier: 'archive', rank: 25, categories: ['ai'], competition: true, team: 'Team', recognition: 'Finalist · GDG Tech Roulette (top 9 of 32)', period: 'Apr 2026', status: 'Live', stack: ['Next.js', 'TypeScript'], metrics: [], links: { live: 'https://arcadiatechroulette.vercel.app', code: 'https://github.com/jacksangster03/ArcadiaTechRoulette' }, evidence: 'Live app', tech: [] },
  { slug: 'doeat', title: 'DO EAT! rush-hour simulation', oneLiner: 'Interactive replay of a café rush-hour simulation for an IE group project.', summary: '', tier: 'archive', rank: 26, categories: ['science'], team: 'Team', period: 'Nov 2026', status: 'Live', stack: ['TypeScript'], metrics: [], links: { live: 'https://doeat-cafe-simulation.vercel.app' }, evidence: 'Live app', shots: [{ key: 'doeat', alt: 'DO EAT simulation replay', caption: 'Live app' }], tech: [] },
  { slug: 'close-the-books', title: 'Close the Books', oneLiner: 'Bank reconciliation against open invoices for a synthetic 17-entity group: allocation, categories and exception codes.', summary: '', tier: 'archive', rank: 28, categories: ['finance'], competition: true, team: 'Team of 5', recognition: 'Participant · Talky × Anthropic Claude Code Hackathon', period: 'Nov 2026', status: 'Prototype', stack: ['Python', 'pandas'], metrics: [], links: {}, evidence: 'Local build', tech: [] },
  { slug: 'geomadrid', title: 'GeoMadrid', oneLiner: 'Map quiz on official boundaries for all 179 municipalities of the Community of Madrid.', summary: '', tier: 'archive', rank: 27, categories: ['ai'], team: 'Solo', period: '2026', status: 'Built', stack: ['TypeScript', 'Next.js'], metrics: [], links: { code: 'https://github.com/jacksangster03/geomadrid' }, evidence: 'Local build', tech: [] },
];

export const byRank = [...projects].sort((a, b) => a.rank - b.rank);
export const prominent = byRank.filter((p) => p.tier !== 'archive');
export const showcase = byRank.filter((p) => p.tier === 'showcase');
export const featured = byRank.filter((p) => p.tier === 'featured');
export const range = byRank.filter((p) => p.tier === 'range');
export const getProject = (slug: string) => projects.find((p) => p.slug === slug)!;

export const proof = [
  { text: '1st · IE × Amazon Shipping Industry Challenge (240+ students)', slug: 'argo' },
  { text: '1st · IE AI Module Demo Day (240+ students)', slug: 'repmint' },
  { text: '2nd · AstraZeneca × IE Tech Impact Lab (24 teams)', slug: 'seil' },
  { text: '2nd · IE Cursor AI Hackathon (300+ competitors)', slug: 'sentinel' },
];

export { profile } from './profile';
